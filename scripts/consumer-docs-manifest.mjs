import assert from "node:assert/strict";
import {existsSync, readFileSync, readdirSync, writeFileSync} from "node:fs";
import {dirname, join, relative, resolve, sep} from "node:path";
import {fileURLToPath} from "node:url";
import Ajv from "ajv";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const consumerDocsRoot = join(projectRoot, "docs/consumers");
const manifestPath = join(projectRoot, "docs/mcp/consumer-documents.json");
const schemaPath = join(projectRoot, "docs/mcp/consumer-documents.schema.json");
const ignoredDocuments = new Set([
    "components/template.md",
    "icons/template.md",
    "icons/roadmap.md",
]);

const toPosix = (value) => value.split(sep).join("/");

function listMarkdownFiles(directory) {
    return readdirSync(directory, {withFileTypes: true}).flatMap((entry) => {
        const fullPath = join(directory, entry.name);
        return entry.isDirectory() ? listMarkdownFiles(fullPath) : entry.isFile() && entry.name.endsWith(".md") ? [fullPath] : [];
    });
}

function getTitle(markdown, filePath) {
    const title = markdown.match(/^#\s+(.+?)\s*$/m)?.[1]?.trim();
    return title || relative(consumerDocsRoot, filePath);
}

function getSummary(markdown) {
    const withoutFrontMatter = markdown.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, "");
    const blocks = withoutFrontMatter.split(/\r?\n\s*\r?\n/);
    for (const block of blocks) {
        const trimmed = block.trim();
        if (!trimmed || /^#/.test(trimmed) || /^```/.test(trimmed) || /^\|/.test(trimmed) || /^[-*+]\s/.test(trimmed)) continue;
        const summary = trimmed
            .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
            .replace(/`([^`]+)`/g, "$1")
            .replace(/[*_~>#]/g, "")
            .replace(/\s+/g, " ")
            .trim();
        if (summary) return summary.slice(0, 320);
    }
    return "Consumer documentation for the component-manager framework.";
}

function getKind(path) {
    if (path === "README.md") return "index";
    if (path === "install.md") return "install";
    if (path.startsWith("components/")) return path === "components/README.md" ? "component-catalog" : "component-guide";
    if (path.startsWith("icons/")) return path === "icons/README.md" ? "icon-catalog" : "icon-guide";
    return "guide";
}

function getKeywords(path, title) {
    const segments = `${path.replace(/\.md$/, "")} ${title}`
        .toLowerCase()
        .split(/[\\/\s._-]+/)
        .map((part) => part.trim())
        .filter((part) => part.length > 1 && part !== "readme");
    return [...new Set(segments)].sort();
}

function createDocument(filePath) {
    const relativePath = toPosix(relative(consumerDocsRoot, filePath));
    const title = getTitle(readFileSync(filePath, "utf8"), filePath);
    const idPath = relativePath === "README.md"
        ? "index"
        : relativePath.replace(/\.md$/, "").replaceAll("/", ".").toLowerCase().replace(/[^a-z0-9.-]+/g, "-");
    const id = `consumer.${idPath}`;
    return {
        id,
        uri: `component-manager://consumer-docs/${id}`,
        kind: getKind(relativePath),
        title,
        summary: getSummary(readFileSync(filePath, "utf8")),
        path: `docs/consumers/${relativePath}`,
        keywords: getKeywords(relativePath, title),
        entryPoint: relativePath === "README.md",
    };
}

function createManifest() {
    const documents = listMarkdownFiles(consumerDocsRoot)
        .filter((filePath) => !ignoredDocuments.has(toPosix(relative(consumerDocsRoot, filePath))))
        .map(createDocument)
        .sort((left, right) => Number(right.entryPoint) - Number(left.entryPoint) || left.path.localeCompare(right.path, "en"));

    return {
        version: 1,
        apiVersion: 1,
        entryPoint: "docs/consumers/README.md",
        documents,
        discoverySources: [
            {
                id: "components",
                manifestPath: "src/consumer/ui/manifest.json",
                schemaPath: "docs/mcp/component-manifest.schema.json",
                documentationIndexPath: "docs/consumers/components/README.md",
                packageManifestSubpath: "component-manager/lazy/manifest.json",
            },
            {
                id: "icons",
                manifestPath: "src/consumer/icons/manifest.json",
                schemaPath: "docs/mcp/icon-manifest.schema.json",
                documentationIndexPath: "docs/consumers/icons/README.md",
                packageManifestSubpath: "component-manager/icons/manifest.json",
            },
        ],
    };
}

const expectedManifest = createManifest();
const schema = JSON.parse(readFileSync(schemaPath, "utf8"));
assert.equal(schema.properties.version.const, expectedManifest.version, "consumer-doc schema and manifest versions must match");
assert.equal(schema.properties.apiVersion.const, expectedManifest.apiVersion, "consumer-doc schema and manifest API versions must match");
const validateManifest = new Ajv({allErrors: true, strict: false}).compile(schema);
assert.ok(validateManifest(expectedManifest), `Consumer docs manifest does not match its schema: ${JSON.stringify(validateManifest.errors)}`);
assert.ok(existsSync(join(projectRoot, expectedManifest.entryPoint)), "consumer documentation entry point is missing");

const ids = new Set();
const uris = new Set();
for (const document of expectedManifest.documents) {
    assert.ok(!ids.has(document.id), `duplicate consumer document id: ${document.id}`);
    assert.ok(!uris.has(document.uri), `duplicate consumer document URI: ${document.uri}`);
    ids.add(document.id);
    uris.add(document.uri);
    assert.ok(existsSync(join(projectRoot, document.path)), `consumer document is missing: ${document.path}`);
}
for (const source of expectedManifest.discoverySources) {
    for (const field of ["manifestPath", "schemaPath", "documentationIndexPath"]) {
        assert.ok(existsSync(join(projectRoot, source[field])), `MCP ${source.id} discovery source is missing: ${source[field]}`);
    }
}

if (process.argv.includes("--write")) {
    writeFileSync(manifestPath, `${JSON.stringify(expectedManifest, null, 2)}\n`);
    console.log(`[consumer-docs] wrote ${expectedManifest.documents.length} MCP resource entries.`);
} else {
    const actualManifest = JSON.parse(readFileSync(manifestPath, "utf8"));
    assert.deepEqual(actualManifest, expectedManifest, "Consumer docs changed; regenerate docs/mcp/consumer-documents.json.");
    console.log(`[consumer-docs] PASS: ${expectedManifest.documents.length} consumer documents indexed; schema inputs and resource paths exist.`);
}
