import assert from "node:assert/strict";
import {readFileSync, readdirSync, writeFileSync} from "node:fs";
import {dirname, join, resolve} from "node:path";
import {fileURLToPath} from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const readJson = (path) => JSON.parse(readFileSync(join(root, path), "utf8"));
const components = readJson("src/consumer/ui/manifest.json").components;
const icons = readJson("src/consumer/icons/manifest.json").icons;
function listGuides(directory) {
    return readdirSync(join(root, directory), {withFileTypes: true}).flatMap((entry) => {
        const path = `${directory}/${entry.name}`;
        return entry.isDirectory() ? listGuides(path) : entry.name.endsWith(".md") && entry.name !== "template.md" ? [path] : [];
    });
}
const guideByName = new Map(listGuides("docs/consumers/components").flatMap((path) => {
    const heading = readFileSync(join(root, path), "utf8").split(/\r?\n/)[0];
    const name = heading.match(/\(`?(component\w+)`?\)/)?.[1];
    return name ? [[name, path]] : [];
}));
const code = (value) => `\`${String(value).replaceAll("|", "\\|").replaceAll("`", "&#96;").replaceAll(/\r?\n/g, " ")}\``;
const lines = [
    "# مرجع کامل API کامپوننت‌ها و آیکون‌ها",
    "",
    "این مرجع از manifestهای عمومی تولید می‌شود و تمام کامپوننت‌ها، مسیرهای بارگذاری، propها، callbackها، رویدادها، مثال‌ها و آیکون‌های قابل کشف را فهرست می‌کند. برای رفتار، helper methodها و نمونه‌های اجرایی، راهنمای هر کامپوننت را بخوانید. نوع‌های TypeScript درج‌شده از metadata هستند؛ declarationهای بسته قرارداد نهایی نوع‌ها را مشخص می‌کنند.",
    "",
    "مقدار پیش‌فرض فقط وقتی نمایش داده می‌شود که manifest آن را ثبت کرده باشد؛ «ثبت نشده» به معنی undefined یا نبودن مقدار در runtime نیست. این فایل را با `npm run generate:consumer-api` بازسازی کنید.",
    "",
    `تعداد کامپوننت‌ها: **${components.length}**؛ تعداد آیکون‌ها: **${icons.length}**.`,
    "",
    "## فهرست کامپوننت‌ها",
    "",
    "| کامپوننت | slug | راهنمای استفاده |",
    "| --- | --- | --- |",
];
for (const component of components) {
    const name = component.definition?.name ?? component.registryName;
    const guide = guideByName.get(name);
    assert.ok(guide, `Missing consumer guide for ${name}`);
    lines.push(`| [${name}](#${component.slug}) | ${code(component.slug)} | [راهنما](./${guide.replace("docs/consumers/", "")}) |`);
}
for (const component of components) {
    const name = component.definition?.name ?? component.registryName;
    lines.push("", `<a id="${component.slug}"></a>`, "", `## ${name}`, "",
        `شناسه: ${code(component.definition?.id ?? component.slug)}؛ ورودی: ${code(component.entryPoint)}؛ slug: ${code(component.slug)}.`, "",
        "مسیرهای تایپ‌شده (با `.load()`):", "",
        ...(component.categoryPaths ?? []).map((path) => `- ${code(path)}`), "",
        "| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |", "| --- | --- | --- |");
    for (const [name, schema] of Object.entries(component.propsSchema?.properties ?? {})) {
        lines.push(`| ${code(name)} | ${code(schema["x-typescript-type"] ?? schema.type ?? "unknown")} | ${Object.hasOwn(schema, "default") ? code(JSON.stringify(schema.default)) : "ثبت نشده"} |`);
    }
    for (const [label, values] of [["Callback methods", component.methods], ["Events", component.events], ["Examples", component.examples]]) {
        lines.push("", `${label}: ${values?.length ? values.map((value) => code(typeof value === "string" ? value : JSON.stringify(value))).join("، ") : "در manifest ثبت نشده"}.`);
    }
}
lines.push("", "## فهرست کامل آیکون‌ها", "",
    "آیکون را از مسیر مستقیم ستون دوم import کنید یا از مسیرهای Framework با `.load()` بگیرید. برای نمونه‌های استفاده و دسته‌بندی به [راهنمای آیکون‌ها](./icons/README.md) مراجعه کنید.", "",
    "| slug | ورودی مستقیم | مسیرهای Framework |", "| --- | --- | --- |");
for (const icon of icons) lines.push(`| ${code(icon.slug)} | ${code(icon.exportPath)} | ${(icon.frameworkPaths ?? []).map(code).join("<br>")} |`);
const expected = `${lines.join("\n")}\n`;
const target = join(root, "docs/consumers/api-reference.md");
if (process.argv.includes("--write")) writeFileSync(target, expected);
else assert.equal(readFileSync(target, "utf8"), expected, "Consumer API reference is stale; run npm run generate:consumer-api.");
console.log(`[consumer-api] ${process.argv.includes("--write") ? "wrote" : "PASS:"} ${components.length} components and ${icons.length} icons; every component has a consumer guide.`);
