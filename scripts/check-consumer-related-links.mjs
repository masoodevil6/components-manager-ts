import {existsSync, readFileSync, readdirSync} from "node:fs";
import {dirname, join, relative, resolve, sep} from "node:path";
import {fileURLToPath} from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const componentDocsRoot = join(projectRoot, "docs/consumers/components");
const consumerManifestPath = join(projectRoot, "docs/mcp/consumer-documents.json");
const sourceManifestPath = join(projectRoot, "dist/package/mcp/assets/source-manifest.json");
const packageJsonPath = join(projectRoot, "package.json");
const ignoredComponentGuides = new Set([
    "components/fetch/inputs/v1/input.md",
]);

const toPosix = (value) => value.split(sep).join("/");

function listMarkdownFiles(directory) {
    return readdirSync(directory, {withFileTypes: true}).flatMap((entry) => {
        const fullPath = join(directory, entry.name);
        if (entry.isDirectory()) return listMarkdownFiles(fullPath);
        return entry.isFile() && entry.name.endsWith(".md") ? [fullPath] : [];
    });
}

function readJson(filePath, description) {
    if (!existsSync(filePath)) throw new Error(`Missing ${description}: ${filePath}`);
    return JSON.parse(readFileSync(filePath, "utf8"));
}

function componentNameFromDocument(markdown) {
    const heading = markdown.match(/^#\s+.+?\s+\((?:`)?([A-Za-z0-9._-]+)(?:`)?\)\s*$/m);
    return heading?.[1] ?? null;
}

function sectionBody(markdown) {
    const matches = [...markdown.matchAll(/^##\s+\u0644\u06cc\u0646\u06a9\u200c\u0647\u0627\u06cc\s+\u0645\u0631\u062a\u0628\u0637\s*$/gmi)];
    if (matches.length !== 1) return null;
    const start = matches[0].index + matches[0][0].length;
    const afterHeading = markdown.slice(start).replace(/^\r?\n/, "");
    const nextHeading = afterHeading.search(/^##\s+/m);
    return nextHeading === -1 ? afterHeading : afterHeading.slice(0, nextHeading);
}

function sourceItemFor(sourceManifest, componentName) {
    return (sourceManifest.categories?.components ?? []).find((item) =>
        [item.id, item.name, item.slug].filter(Boolean).includes(componentName)
    );
}

const packageJson = readJson(packageJsonPath, "package.json");
const consumerManifest = readJson(consumerManifestPath, "consumer documentation manifest");
const sourceManifest = readJson(sourceManifestPath, "built MCP source manifest");
const errors = [];
const componentDocs = listMarkdownFiles(componentDocsRoot)
    .map((filePath) => ({
        filePath,
        relativePath: toPosix(relative(join(projectRoot, "docs/consumers"), filePath)),
    }))
    .filter(({relativePath}) => !relativePath.endsWith("/template.md"))
    .filter(({relativePath}) => !ignoredComponentGuides.has(relativePath))
    .filter(({relativePath}) => !relativePath.endsWith("/README.md"));

if (sourceManifest.packageVersion !== packageJson.version) {
    errors.push(`MCP source snapshot version ${sourceManifest.packageVersion} does not match package version ${packageJson.version}.`);
}

const seenComponents = new Set();
let checkedSourceFiles = 0;
for (const {filePath, relativePath} of componentDocs) {
    const markdown = readFileSync(filePath, "utf8");
    const componentName = componentNameFromDocument(markdown);
    if (!componentName) {
        errors.push(`${relativePath}: component name is missing from the level-one heading.`);
        continue;
    }
    if (seenComponents.has(componentName)) {
        errors.push(`${relativePath}: duplicate component guide for ${componentName}.`);
    }
    seenComponents.add(componentName);

    const documentPath = `docs/consumers/${relativePath}`;
    const document = consumerManifest.documents?.find((entry) => entry.path === documentPath);
    if (!document) {
        errors.push(`${relativePath}: no consumer document manifest entry for ${documentPath}.`);
        continue;
    }

    const relatedHeadingCount = (markdown.match(/^##\s+\u0644\u06cc\u0646\u06a9\u200c\u0647\u0627\u06cc\s+\u0645\u0631\u062a\u0628\u0637\s*$/gmi) ?? []).length;
    if (relatedHeadingCount !== 1) {
        errors.push(`${relativePath}: expected exactly one related-links section.`);
        continue;
    }
    const related = sectionBody(markdown);
    if (related === null) {
        errors.push(`${relativePath}: could not read the related-links section.`);
        continue;
    }

    if (!related.includes(document.uri)) {
        errors.push(`${relativePath}: missing consumer document URI ${document.uri}.`);
    }
    for (const requiredUri of [
        "component-manager://discovery/components",
        "component-manager://discovery/source",
    ]) {
        if (!related.includes(requiredUri)) {
            errors.push(`${relativePath}: missing MCP discovery URI ${requiredUri}.`);
        }
    }
    if (!/component-discovery\.md/.test(related)) {
        errors.push(`${relativePath}: missing human-readable component discovery link.`);
    }

    const sourceItem = sourceItemFor(sourceManifest, componentName);
    if (!sourceItem) {
        errors.push(`${relativePath}: no source-manifest item matches ${componentName}.`);
        continue;
    }
    for (const file of sourceItem.files ?? []) {
        checkedSourceFiles += 1;
        if (!related.includes(file.uri)) {
            errors.push(`${relativePath}: missing source URI ${file.uri}.`);
        }
    }

    for (const match of related.matchAll(/\]\(([^)]+)\)/g)) {
        const target = match[1];
        if (target.includes("src/") || target.includes("../src/")) {
            errors.push(`${relativePath}: related-links section points directly to an internal source path: ${target}.`);
        }
    }
}

const sourceComponentIds = new Set((sourceManifest.categories?.components ?? []).map((item) => item.id));
const missingGuides = [...sourceComponentIds].filter((componentId) => !seenComponents.has(componentId));
if (missingGuides.length > 0) {
    errors.push(`Missing related-links guides for source components: ${missingGuides.join(", ")}.`);
}

if (errors.length > 0) {
    console.error("[consumer-related-links] FAIL: " + errors.length + " issue(s).");
    for (const error of errors) console.error("- " + error);
    process.exitCode = 1;
} else {
    console.log("[consumer-related-links] PASS: " + componentDocs.length + " component guides and " + checkedSourceFiles + " version-matched source URIs validated.");
}
