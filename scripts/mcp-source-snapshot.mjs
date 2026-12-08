import {createHash} from "node:crypto";
import {existsSync, mkdirSync, readFileSync, rmSync, writeFileSync} from "node:fs";
import {dirname, extname, join, relative, resolve, sep} from "node:path";
import {iconEntries} from "./icon-entries.mjs";

const SOURCE_MANIFEST_VERSION = 1;
const SOURCE_MANIFEST_API_VERSION = 1;

function toPosix(value) {
    return value.split(sep).join("/");
}

function assertInside(root, target, description) {
    const resolvedRoot = resolve(root);
    const resolvedTarget = resolve(target);
    const relativePath = relative(resolvedRoot, resolvedTarget);
    if (relativePath === ".." || relativePath.startsWith(`..${sep}`) || resolve(resolvedRoot, relativePath) !== resolvedTarget) {
        throw new Error(`MCP source path escapes the project root (${description}): ${target}`);
    }
    return resolvedTarget;
}

function safeSegment(value, description) {
    const segment = String(value ?? "");
    if (!/^[A-Za-z0-9._-]+$/.test(segment)) {
        throw new Error(`MCP source ${description} must be a safe path segment: ${segment}`);
    }
    return segment;
}

function encodeSegment(value) {
    return encodeURIComponent(String(value));
}

function sourceHash(content) {
    return `sha256:${createHash("sha256").update(content).digest("hex")}`;
}

function fileIdFor(sourceKey) {
    return sourceKey === "component" ? "main" : sourceKey;
}

function itemIdForComponent(component) {
    return component.definition?.name || component.slug || component.registryName;
}

function itemDirectoryFor(component) {
    return String(component.slug || component.definition?.name || component.registryName).replaceAll(/[\\/]+/g, "-");
}

function createSourceFile({projectRoot, assetsRoot, category, itemId, itemDirectory, fileId, sourcePath}) {
    if (typeof sourcePath !== "string" || sourcePath.length === 0) throw new Error(`MCP source path is invalid for ${category}/${itemId}/${fileId}.`);
    const sourceFile = assertInside(projectRoot, resolve(projectRoot, sourcePath), sourcePath);
    if (!existsSync(sourceFile)) throw new Error(`MCP source file is missing: ${sourcePath}`);

    const safeCategory = safeSegment(category, "category");
    const safeItemId = safeSegment(itemId, "item id");
    const safeItemDirectory = safeSegment(itemDirectory, "item directory");
    const safeFileId = safeSegment(fileId, "file id");
    const extension = extname(sourceFile) || ".txt";
    const assetPath = toPosix(join("source", safeCategory, safeItemDirectory, `${safeFileId}${extension}`));
    const targetFile = join(assetsRoot, assetPath);
    mkdirSync(dirname(targetFile), {recursive: true});

    const content = readFileSync(sourceFile);
    writeFileSync(targetFile, content);
    return {
        id: safeFileId,
        sourcePath: toPosix(relative(projectRoot, sourceFile)),
        path: assetPath,
        uri: `component-manager://source/${encodeSegment(safeCategory)}/${encodeSegment(safeItemId)}/${encodeSegment(safeFileId)}`,
        hash: sourceHash(content),
        bytes: content.byteLength,
    };
}

function validateSourceCategories(categories) {
    const keys = new Set();
    const aliases = new Map();
    const paths = new Set();
    const uris = new Set();
    for (const [category, items] of Object.entries(categories)) {
        safeSegment(category, "category");
        for (const item of items) {
            const itemKey = `${category}\u0000${item.id}`;
            if (keys.has(itemKey)) throw new Error(`Duplicate MCP source item: ${category}/${item.id}`);
            keys.add(itemKey);
            for (const alias of new Set([item.id, item.name, item.slug].filter(Boolean))) {
                const aliasKey = `${category}\u0000${alias}`;
                if (aliases.has(aliasKey) && aliases.get(aliasKey) !== item.id) {
                    throw new Error(`Ambiguous MCP source item alias: ${category}/${alias}`);
                }
                aliases.set(aliasKey, item.id);
            }
            for (const file of item.files) {
                const fileKey = `${itemKey}\u0000${file.id}`;
                if (keys.has(fileKey)) throw new Error(`Duplicate MCP source file: ${category}/${item.id}/${file.id}`);
                keys.add(fileKey);
                if (paths.has(file.path)) throw new Error(`Duplicate MCP source asset path: ${file.path}`);
                paths.add(file.path);
                if (uris.has(file.uri)) throw new Error(`Duplicate MCP source URI: ${file.uri}`);
                uris.add(file.uri);
            }
        }
    }
}

function createComponentSources({projectRoot, assetsRoot, component}) {
    const itemId = itemIdForComponent(component);
    const itemDirectory = itemDirectoryFor(component);
    const entries = Object.entries(component.sourceFiles ?? {});
    if (entries.length === 0) throw new Error(`Component ${itemId} has no generated source file metadata.`);

    const files = entries.map(([sourceKey, sourcePath]) => createSourceFile({
        projectRoot,
        assetsRoot,
        category: "components",
        itemId,
        itemDirectory,
        fileId: fileIdFor(sourceKey),
        sourcePath,
    }));
    return {
        id: itemId,
        name: itemId,
        slug: component.slug,
        definition: component.definition,
        files,
    };
}

function createIconSources({projectRoot, assetsRoot, slug, sourcePath}) {
    const itemId = slug.split("/").at(-1) || slug;
    const itemDirectory = slug.replaceAll("/", "-");
    const files = [createSourceFile({
        projectRoot,
        assetsRoot,
        category: "icons",
        itemId,
        itemDirectory,
        fileId: "main",
        sourcePath: relative(projectRoot, sourcePath),
    })];
    return {id: itemId, name: itemId, slug, files};
}

export function buildMcpSourceSnapshot({projectRoot, assetsRoot, packageVersion, sourceRevision = process.env.COMPONENT_MANAGER_SOURCE_REVISION ?? null}) {
    const componentManifestPath = join(projectRoot, "src/consumer/ui/manifest.json");
    if (!existsSync(componentManifestPath)) throw new Error("Build the lazy component manifest before creating MCP source assets.");

    const componentManifest = JSON.parse(readFileSync(componentManifestPath, "utf8"));
    rmSync(join(assetsRoot, "source"), {recursive: true, force: true});
    const categories = {
        components: (componentManifest.components ?? []).map((component) => createComponentSources({projectRoot, assetsRoot, component})),
        icons: Object.entries(iconEntries).map(([slug, sourcePath]) => createIconSources({projectRoot, assetsRoot, slug, sourcePath})),
    };
    validateSourceCategories(categories);
    const manifest = {
        version: SOURCE_MANIFEST_VERSION,
        apiVersion: SOURCE_MANIFEST_API_VERSION,
        packageVersion,
        sourceRevision,
        categories,
    };
    writeFileSync(join(assetsRoot, "source-manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`);
    return manifest;
}
