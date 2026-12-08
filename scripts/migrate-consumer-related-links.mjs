import {existsSync, readFileSync, readdirSync, writeFileSync} from "node:fs";
import {dirname, join, relative, resolve, sep} from "node:path";
import {fileURLToPath} from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const consumerDocsRoot = join(projectRoot, "docs/consumers");
const componentDocsRoot = join(consumerDocsRoot, "components");
const sourceManifestPath = join(projectRoot, "dist/package/mcp/assets/source-manifest.json");
const mdCode = String.fromCharCode(96);
const relatedHeading = "## \u0644\u06cc\u0646\u06a9\u200c\u0647\u0627\u06cc \u0645\u0631\u062a\u0628\u0637";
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

function componentNameFromDocument(markdown) {
    const heading = markdown.match(/^#\s+.+?\s+\((?:\x60)?([A-Za-z0-9._-]+)(?:\x60)?\)\s*$/m);
    return heading?.[1] ?? null;
}

function sourceItemFor(sourceManifest, componentName) {
    return (sourceManifest.categories?.components ?? []).find((item) =>
        [item.id, item.name, item.slug].filter(Boolean).includes(componentName)
    );
}

function documentId(relativePath) {
    const idPath = relativePath === "README.md"
        ? "index"
        : relativePath.replace(/\.md$/, "").replaceAll("/", ".").toLowerCase().replace(/[^a-z0-9.-]+/g, "-");
    return "consumer." + idPath;
}

function relativeMarkdownPath(fromFile, targetFile) {
    const path = toPosix(relative(dirname(fromFile), targetFile));
    return path.startsWith(".") ? path : "./" + path;
}

function relatedLinksBlock(filePath, relativePath, sourceItem) {
    const documentUri = "component-manager://consumer-docs/" + documentId(relativePath);
    const frameworkGuide = relativeMarkdownPath(filePath, join(consumerDocsRoot, "README.md")) + "#lazy-loading";
    const componentIndex = relativeMarkdownPath(filePath, join(componentDocsRoot, "README.md"));
    const discoveryGuide = relativeMarkdownPath(filePath, join(projectRoot, "docs/mcp/component-discovery.md"));
    const sourceRows = (sourceItem.files ?? [])
        .map((file) => "| " + mdCode + file.id + mdCode + " | " + mdCode + file.uri + mdCode + " |")
        .join("\n");

    return [
        relatedHeading,
        "",
        "این بخش مسیرهای قابل استفاده برای مطالعهٔ مستندات و دریافت metadata یا source نسخهٔ منتشرشده را نگه می‌دارد.",
        "",
        "### مستندات مصرف‌کننده",
        "",
        "- [راهنمای lazy framework](" + frameworkGuide + ") — بارگذاری component و metadata مسیر.",
        "- [فهرست کامپوننت‌ها](" + componentIndex + ") — پیدا کردن راهنماهای مرتبط.",
        "- [راهنمای component discovery برای MCP](" + discoveryGuide + ") — قرارداد manifest و discovery.",
        "",
        "### منابع MCP",
        "",
        "- سند همین component: " + mdCode + documentUri + mdCode,
        "- manifest کامپوننت‌ها: " + mdCode + "component-manager://discovery/components" + mdCode,
        "- manifest سورس نسخه: " + mdCode + "component-manager://discovery/source" + mdCode,
        "",
        "### Snapshot سورس نسخه",
        "",
        "سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.",
        "",
        "| فایل | URI سورس |",
        "|---|---|",
        sourceRows,
        "",
    ].join("\n");
}

function replaceRelatedSection(markdown, block) {
    const sectionPattern = /^##\s+(?:\u0645\u0646\u0627\u0628\u0639\s+\u0645\u0635\u0631\u0641\u200c\u06a9\u0646\u0646\u062f\u0647|\u0644\u06cc\u0646\u06a9\u200c\u0647\u0627\u06cc\s+\u0645\u0631\u062a\u0628\u0637)\s*$/mi;
    const match = sectionPattern.exec(markdown);
    if (!match) return markdown.trimEnd() + "\n\n" + block;

    const afterHeadingStart = match.index + match[0].length;
    const afterHeading = markdown.slice(afterHeadingStart);
    const nextHeadingOffset = afterHeading.search(/^##\s+/m);
    const end = nextHeadingOffset === -1 ? markdown.length : afterHeadingStart + nextHeadingOffset;
    const before = markdown.slice(0, match.index).trimEnd();
    const after = markdown.slice(end).replace(/^\r?\n+/, "").trim();
    const content = [before, after].filter(Boolean).join("\n\n");
    return (content ? content + "\n\n" : "") + block;
}

if (!existsSync(sourceManifestPath)) {
    throw new Error("Built MCP source manifest is missing. Run npm run build before migration.");
}

const sourceManifest = JSON.parse(readFileSync(sourceManifestPath, "utf8"));
let migrated = 0;
for (const filePath of listMarkdownFiles(componentDocsRoot)) {
    const relativePath = toPosix(relative(consumerDocsRoot, filePath));
    if (relativePath.endsWith("/template.md") || relativePath.endsWith("/README.md") || ignoredComponentGuides.has(relativePath)) continue;

    const markdown = readFileSync(filePath, "utf8");
    const componentName = componentNameFromDocument(markdown);
    if (!componentName) continue;
    const sourceItem = sourceItemFor(sourceManifest, componentName);
    if (!sourceItem) throw new Error("No source-manifest item matches " + componentName + " (" + relativePath + ").");

    const nextMarkdown = replaceRelatedSection(
        markdown,
        relatedLinksBlock(filePath, relativePath, sourceItem),
    );
    if (nextMarkdown !== markdown) {
        writeFileSync(filePath, nextMarkdown.endsWith("\n") ? nextMarkdown : nextMarkdown + "\n");
        migrated += 1;
    }
}

console.log("[consumer-related-links] migrated " + migrated + " component guides.");
