import assert from "node:assert/strict";
import {existsSync, readFileSync, readdirSync} from "node:fs";
import {dirname, join, resolve} from "node:path";
import {fileURLToPath} from "node:url";
import ts from "typescript";
import {iconEntries} from "./icon-entries.mjs";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const packageRoot = join(projectRoot, "dist/package");
const iconsOutputRoot = join(packageRoot, "icons");
const packageJson = JSON.parse(readFileSync(join(projectRoot, "package.json"), "utf8"));
const packageLock = JSON.parse(readFileSync(join(projectRoot, "package-lock.json"), "utf8"));
const iconExport = packageJson.exports["./icons/*"];
const iconManifestExport = packageJson.exports["./icons/manifest.json"];
const iconManifestSchemaExport = packageJson.exports["./icons/manifest.schema.json"];
const lazyIconExport = packageJson.exports["./lazy/icons"];
const stylesheetExport = packageJson.exports["./styles.css"];

function listFiles(directory) {
    return readdirSync(directory, {withFileTypes: true}).flatMap((entry) => {
        const path = join(directory, entry.name);
        return entry.isDirectory() ? listFiles(path) : [path];
    });
}

function packageName(specifier) {
    const parts = specifier.split("/");
    return specifier.startsWith("@") ? parts.slice(0, 2).join("/") : parts[0];
}

assert.equal(packageJson.version, packageLock.packages[""]?.version, "package.json and package-lock.json versions must match");
assert.equal(packageJson.exports["."].import, packageJson.module, "root ESM export and module field must agree");
assert.equal(packageJson.exports["."].types, packageJson.types, "root types export and types field must agree");
assert.equal(stylesheetExport, "./dist/package/component-manager.css", "consumer CSS must have a stable public subpath");
assert.ok(existsSync(join(projectRoot, stylesheetExport)), "The public stylesheet has not been built");
for (const target of [packageJson.exports["."].import, packageJson.exports["."].types]) {
    assert.ok(existsSync(join(projectRoot, target)), `Missing root package entry: ${target}`);
}

const runtimeDependencies = new Set([
    ...Object.keys(packageJson.dependencies ?? {}),
    ...Object.keys(packageJson.peerDependencies ?? {}),
]);
const externalSpecifiers = new Set();
for (const file of listFiles(packageRoot).filter((path) => path.endsWith(".mjs") || path.endsWith(".d.ts"))) {
    const source = readFileSync(file, "utf8");
    const importSpecifiers = [
        ...[...source.matchAll(/^\s*(?:import|export)\s+(?:[^\n]*?\s+from\s+)?["']([^"']+)["'];?/gm)].map((match) => match[1]),
        ...[...source.matchAll(/\bimport\s*\(\s*["']([^"']+)["']\s*\)/g)].map((match) => match[1]),
    ];
    for (const specifier of importSpecifiers) {
        if (specifier.startsWith(".") || specifier.startsWith("/") || specifier.startsWith("node:")) continue;
        if (specifier === packageJson.name || specifier.startsWith(`${packageJson.name}/`)) continue;
        externalSpecifiers.add(specifier);
        const dependency = packageName(specifier);
        assert.ok(runtimeDependencies.has(dependency), `Published output imports "${specifier}" but it is not a runtime or peer dependency.`);
    }
}

assert.equal(iconExport?.import, "./dist/package/icons/*.mjs", "icon subpaths must resolve to their built JavaScript entry");
assert.equal(iconExport?.types, "./dist/package/icons/*.d.ts", "icon subpaths must resolve to their matching declaration entry");
assert.equal(iconManifestExport, "./dist/package/icons/manifest.json", "icon manifest must have a stable public export");
assert.equal(iconManifestSchemaExport, "./dist/package/icons/manifest.schema.json", "icon manifest schema must have a stable public export");
assert.equal(lazyIconExport?.import, "./dist/package/icons/lazy.mjs", "lazy icon API must resolve to its isolated runtime entry");
assert.equal(lazyIconExport?.types, "./dist/package/icons/lazy.d.ts", "lazy icon API must expose its declaration entry");
assert.ok(existsSync(join(projectRoot, lazyIconExport.import)), "The lazy icon JavaScript entry has not been built");
assert.ok(existsSync(join(projectRoot, lazyIconExport.types)), "The lazy icon declaration entry has not been built");
assert.ok(existsSync(join(projectRoot, iconManifestExport)), "The icon discovery manifest has not been built");
assert.ok(existsSync(join(projectRoot, iconManifestSchemaExport)), "The icon manifest schema has not been built");

const iconManifest = JSON.parse(readFileSync(join(projectRoot, iconManifestExport), "utf8"));
assert.equal(iconManifest.entryPoint, "component-manager/lazy/icons");
assert.equal(iconManifest.publicSubpathCount, Object.keys(iconEntries).length);
assert.equal(iconManifest.icons.length, Object.keys(iconEntries).length);
assert.deepEqual(new Set(iconManifest.icons.map(({slug}) => slug)), new Set(Object.keys(iconEntries)));
const fileSearchManifest = iconManifest.icons.find(({slug}) => slug === "fileSearch");
assert.ok(fileSearchManifest?.frameworkPaths.includes("Framework.Icons.FileSearch"), "fileSearch must expose a direct lazy framework path");
assert.deepEqual(fileSearchManifest?.frameworkPaths, ["Framework.Icons.FileSearch"], "fileSearch must expose one canonical framework path");
const webCode503Manifest = iconManifest.icons.find(({slug}) => slug === "webCode503");
assert.deepEqual(webCode503Manifest?.frameworkPaths, ["Framework.Icons.WebCode503"], "icons without a source barrel export must still have a direct framework path");
const iconManifestSchema = JSON.parse(readFileSync(join(projectRoot, iconManifestSchemaExport), "utf8"));
assert.equal(iconManifestSchema.$defs.iconSubpath.properties.slug.type, "string");
assert.equal(iconManifestSchema.properties.entryPoint.const, "component-manager/lazy/icons");

const standardSlugs = Object.keys(iconEntries).filter((slug) => slug !== "programmingLanguage");
const typeImports = standardSlugs.map((slug, index) => `import {Definition as Icon${index}} from "component-manager/icons/${slug}";`);
const typeNames = standardSlugs.map((_, index) => `Icon${index}`);
const programmingLanguageSource = readFileSync(iconEntries.programmingLanguage, "utf8");
const programmingLanguageNames = [...programmingLanguageSource.matchAll(/^export\s+const\s+(\w+)\s*:/gm)]
    .map((match) => match[1]);
typeImports.push(`import {${programmingLanguageNames.join(", ")}} from "component-manager/icons/programmingLanguage";`);
typeNames.push(...programmingLanguageNames);
typeImports.push('import {Framework as LazyIcons} from "component-manager/lazy/icons";');

for (const [slug, sourceFile] of Object.entries(iconEntries)) {
    const runtimeFile = join(iconsOutputRoot, `${slug}.mjs`);
    const declarationFile = join(iconsOutputRoot, `${slug}.d.ts`);
    assert.ok(existsSync(runtimeFile), `Missing JavaScript entry for icon subpath "${slug}"`);
    assert.ok(existsSync(declarationFile), `Missing TypeScript declaration for icon subpath "${slug}"`);

    const module = await import(`component-manager/icons/${slug}`);
    if (slug === "programmingLanguage") {
        const expectedNames = [...readFileSync(sourceFile, "utf8").matchAll(/^export\s+const\s+(\w+)\s*:/gm)]
            .map((match) => match[1]);
        for (const name of expectedNames) assert.ok(name in module, `Missing ${name} export from "${slug}"`);
    } else {
        assert.ok("Definition" in module, `Missing Definition export from "${slug}"`);
    }
}

const virtualFile = join(projectRoot, ".icon-package-types-check.ts");
const sourceText = `${typeImports.join("\n")}\nconst icons: typeof Icon0[] = [${typeNames.join(", ")}];\nconst lazyFileIcon: Promise<typeof Icon0> = LazyIcons.Icons.FileApplication.load();\nconst lazyLanguageIcon: Promise<typeof Icon0> = LazyIcons.Icons.ProgrammingLanguage.Html.load();\nconst lazySubpathIcon: Promise<typeof Icon0> = LazyIcons.Icons.WebCode503.load();\n// @ts-expect-error The Src namespace is not part of the public lazy icon API.\nLazyIcons.Icons.Src;\n// @ts-expect-error BySlug is not a second public path to an icon.\nLazyIcons.Icons.BySlug;\nvoid [icons, lazyFileIcon, lazyLanguageIcon, lazySubpathIcon];\n`;
const options = {
    noEmit: true,
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    lib: ["lib.es2022.d.ts", "lib.dom.d.ts"],
};
const host = ts.createCompilerHost(options);
const normalizedVirtualFile = resolve(virtualFile);
const originalFileExists = host.fileExists.bind(host);
const originalReadFile = host.readFile.bind(host);
const originalGetSourceFile = host.getSourceFile.bind(host);
host.fileExists = (fileName) => resolve(fileName) === normalizedVirtualFile || originalFileExists(fileName);
host.readFile = (fileName) => resolve(fileName) === normalizedVirtualFile ? sourceText : originalReadFile(fileName);
host.getSourceFile = (fileName, languageVersion, onError, shouldCreateNewSourceFile) =>
    resolve(fileName) === normalizedVirtualFile
        ? ts.createSourceFile(fileName, sourceText, languageVersion, true)
        : originalGetSourceFile(fileName, languageVersion, onError, shouldCreateNewSourceFile);

const program = ts.createProgram([virtualFile], options, host);
const diagnostics = ts.getPreEmitDiagnostics(program);
if (diagnostics.length > 0) {
    throw new Error(ts.formatDiagnosticsWithColorAndContext(diagnostics, {
        getCurrentDirectory: () => projectRoot,
        getCanonicalFileName: (fileName) => fileName,
        getNewLine: () => "\n",
    }));
}

const lazyIconApi = await import("component-manager/lazy/icons");
const firstIconLoad = lazyIconApi.Framework.Icons.FileApplication.load();
assert.equal("Src" in lazyIconApi.Framework.Icons, false, "the Src namespace must be absent from the public API");
assert.equal("BySlug" in lazyIconApi.Framework.Icons, false, "the BySlug alias namespace must be absent from the public API");
assert.equal(lazyIconApi.Framework.Icons.WebCode503.info.slug, "webCode503", "icons omitted from the source barrel must be exposed as direct leaves");
assert.equal(typeof (await lazyIconApi.Framework.Icons.FileSearch.load()).render, "function", "FileSearch must load through its single direct path");
const fileApplication = await firstIconLoad;
assert.equal(typeof fileApplication.render, "function", "lazy icon loader must resolve a usable icon definition");

console.log(`[icon-package] verified ${Object.keys(iconEntries).length} icon subpaths, lazy icon facade/types/manifest, and ${externalSpecifiers.size} declared external runtime/type dependencies`);
