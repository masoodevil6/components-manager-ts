import {existsSync, mkdirSync, readFileSync, writeFileSync} from "node:fs";
import {dirname, join, relative, resolve} from "node:path";
import {fileURLToPath} from "node:url";
import {iconEntries} from "./icon-entries.mjs";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const outputRoot = join(projectRoot, "dist/package/icons");
const sharedTypes = join(outputRoot, "index.d.ts");

if (!existsSync(sharedTypes)) {
    throw new Error(`Shared icon declarations are missing: ${sharedTypes}`);
}

function getSharedTypesSpecifier(outputFile) {
    const specifier = relative(dirname(outputFile), sharedTypes)
        .replaceAll("\\", "/")
        .replace(/\.d\.ts$/, "");
    return specifier.startsWith(".") ? specifier : `./${specifier}`;
}

for (const [slug, sourceFile] of Object.entries(iconEntries)) {
    const outputFile = join(outputRoot, `${slug}.d.ts`);
    mkdirSync(dirname(outputFile), {recursive: true});
    const sharedTypesSpecifier = getSharedTypesSpecifier(outputFile);

    if (slug === "programmingLanguage") {
        const source = readFileSync(sourceFile, "utf8");
        const names = [...source.matchAll(/^export\s+const\s+(\w+)\s*:/gm)]
            .map((match) => match[1]);
        if (names.length === 0) {
            throw new Error(`No named programming-language icons found in ${sourceFile}`);
        }
        const aliases = names.map((name) => `Definition as ${name}`).join(", ");
        writeFileSync(outputFile, `export {${aliases}} from "${sharedTypesSpecifier}";\n`);
        continue;
    }

    writeFileSync(outputFile, `export {Definition} from "${sharedTypesSpecifier}";\n`);
}

console.log(`[icon-types] generated ${Object.keys(iconEntries).length} subpath declarations using shared icon types`);
