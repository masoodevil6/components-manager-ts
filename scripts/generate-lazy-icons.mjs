import {existsSync, mkdirSync, readFileSync, writeFileSync} from "node:fs";
import {dirname, join, relative, resolve} from "node:path";
import {fileURLToPath} from "node:url";
import ts from "typescript";
import {iconEntries} from "./icon-entries.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const iconRoot = join(root, "src/framework/module_ui/module_icons/src");
const sourceIndex = join(iconRoot, "index.ts");
const outputDir = join(root, "src/consumer/icons");
const loaderFile = join(outputDir, "index.ts");
const frameworkFile = join(outputDir, "framework.ts");
const manifestFile = join(outputDir, "manifest.json");
const iconDefinitions = new Map();
const publicSourcePaths = [];

function parseSource(file) {
    return ts.createSourceFile(file, readFileSync(file, "utf8"), ts.ScriptTarget.Latest, true);
}

function moduleFile(fromFile, specifier) {
    const base = resolve(dirname(fromFile), specifier);
    const candidates = /\.tsx?$/.test(base) ? [base] : [`${base}.ts`, join(base, "index.ts")];
    return candidates.find(existsSync);
}

function relativeImport(fromFile, targetFile) {
    const specifier = relative(dirname(fromFile), targetFile).replaceAll("\\", "/").replace(/\.tsx?$/, "");
    return specifier.startsWith(".") ? specifier : `./${specifier}`;
}

function addDefinition(key, slug, exportName, name, path) {
    const existing = iconDefinitions.get(key);
    if (existing) {
        if (existing.slug === slug && existing.exportName === exportName) return existing;
        throw new Error(`Duplicate lazy icon key: ${key}`);
    }
    iconDefinitions.set(key, {key, slug, exportName, name, path});
}

function resolveIconExports(file, slug, prefix) {
    const source = parseSource(file);
    const exports = [];
    for (const statement of source.statements) {
        if (!ts.isExportDeclaration(statement) || !statement.exportClause) continue;
        if (!ts.isNamedExports(statement.exportClause)) continue;
        for (const item of statement.exportClause.elements) {
            exports.push({exportName: item.propertyName?.text ?? item.name.text, name: item.name.text});
        }
    }
    if (exports.length === 0) throw new Error(`No public icon exports found in ${file}`);

    if (exports.length === 1 && exports[0].exportName === "Definition") {
        const name = prefix.at(-1);
        const path = [...prefix];
        addDefinition(slug, slug, "Definition", name, path);
        return {kind: "leaf", key: slug, slug, name, path};
    }

    const children = {};
    for (const item of exports) {
        const key = `${slug}:${item.exportName}`;
        const path = [...prefix, item.name];
        addDefinition(key, slug, item.exportName, item.name, path);
        children[item.name] = {kind: "leaf", key, slug, name: item.name, path};
    }
    return {kind: "group", children};
}

const rootSource = parseSource(sourceIndex);
const srcTree = {};
for (const statement of rootSource.statements) {
    if (!ts.isExportDeclaration(statement) || !statement.moduleSpecifier || !ts.isStringLiteral(statement.moduleSpecifier)) continue;
    const specifier = statement.moduleSpecifier.text;

    if (statement.exportClause && ts.isNamespaceExport(statement.exportClause)) {
        const name = statement.exportClause.name.text;
        const slug = specifier.replace(/^\.\//, "");
        const iconSource = iconEntries[slug];
        if (!iconSource) throw new Error(`Icon namespace ${name} points to unregistered icon subpath "${slug}"`);
        const moduleIndex = moduleFile(sourceIndex, specifier);
        if (!moduleIndex) throw new Error(`Could not resolve icon namespace source ${specifier}`);
        const node = resolveIconExports(moduleIndex, slug, ["Src", name]);
        srcTree[name] = node;
        publicSourcePaths.push({slug, name, path: ["Src", name]});
        continue;
    }

    if (!statement.exportClause || !ts.isNamedExports(statement.exportClause)) continue;
    const sourceFile = moduleFile(sourceIndex, specifier);
    if (!sourceFile) throw new Error(`Could not resolve icon alias source ${specifier}`);
    const sourceSlug = relative(iconRoot, dirname(sourceFile)).replaceAll("\\", "/");
    if (!iconEntries[sourceSlug]) continue;
    for (const item of statement.exportClause.elements) {
        const exportName = item.propertyName?.text ?? item.name.text;
        const name = item.name.text;
        const key = `${sourceSlug}:${exportName}`;
        const path = ["Src", name];
        addDefinition(key, sourceSlug, exportName, name, path);
        srcTree[name] = {kind: "leaf", key, slug: sourceSlug, name, path};
        publicSourcePaths.push({slug: sourceSlug, name, path});
    }
}

function rebaseIconTree(node, path) {
    if (node.kind === "leaf") return {...node, path};
    return {
        kind: "group",
        children: Object.fromEntries(Object.entries(node.children).map(([name, child]) =>
            [name, rebaseIconTree(child, [...path, name])],
        )),
    };
}

function toDirectIconName(slug) {
    return slug.split(/[-_/]+/).filter(Boolean)
        .map((part) => part[0].toUpperCase() + part.slice(1))
        .join("");
}

const directTree = Object.fromEntries(Object.entries(srcTree).map(([name, node]) =>
    [name, rebaseIconTree(node, [name])],
));

const manifestEntries = [];
for (const [slug, sourceFile] of Object.entries(iconEntries)) {
    const directory = dirname(sourceFile);
    const indexFile = join(directory, "index.ts");
    const source = parseSource(indexFile);
    const exportNames = [];
    for (const statement of source.statements) {
        if (!ts.isExportDeclaration(statement) || !statement.exportClause || !ts.isNamedExports(statement.exportClause)) continue;
        for (const item of statement.exportClause.elements) exportNames.push(item.propertyName?.text ?? item.name.text);
    }
    if (exportNames.length === 0) throw new Error(`No public exports found for icon subpath "${slug}"`);

    if (slug === "programmingLanguage") {
        for (const exportName of exportNames) {
            const key = `${slug}:${exportName}`;
            if (!iconDefinitions.has(key)) {
                const path = ["ProgrammingLanguage", exportName];
                addDefinition(key, slug, exportName, exportName, path);
                directTree.ProgrammingLanguage ??= {kind: "group", children: {}};
                directTree.ProgrammingLanguage.children[exportName] = {kind: "leaf", key, slug, name: exportName, path};
            }
        }
    } else {
        if (exportNames.length !== 1 || exportNames[0] !== "Definition") {
            throw new Error(`Icon subpath "${slug}" must export a single Definition; found ${exportNames.join(", ")}`);
        }
    }
    const sourcePaths = publicSourcePaths.filter((entry) => entry.slug === slug);
    if (sourcePaths.length === 0) {
        const name = toDirectIconName(slug);
        if (directTree[name]) throw new Error(`Icon subpath "${slug}" cannot use direct facade name "${name}" because that name is already registered`);
        const key = slug;
        const path = [name];
        if (!iconDefinitions.has(key)) addDefinition(key, slug, "Definition", name, path);
        directTree[name] = {kind: "leaf", key, slug, name, path};
        sourcePaths.push({slug, name, path});
    }
    const frameworkPaths = sourcePaths.flatMap((entry) => entry.name === "ProgrammingLanguage"
        ? exportNames.map((name) => `Framework.Icons.ProgrammingLanguage.${name}`)
        : [`Framework.Icons.${entry.name}`]);
    manifestEntries.push({
        slug,
        exportPath: `component-manager/icons/${slug}`,
        exports: exportNames,
        frameworkPaths,
    });
}

for (const [slug, sourceFile] of Object.entries(iconEntries)) {
    if (!existsSync(join(dirname(sourceFile), "index.ts"))) throw new Error(`Missing icon entry module for "${slug}"`);
}

const lazyDefinitions = [...iconDefinitions.values()];
const loaderRows = lazyDefinitions.map(({key, slug, exportName}) => {
    const sourceFile = iconEntries[slug];
    const moduleSpecifier = relativeImport(loaderFile, sourceFile);
    return `    ${JSON.stringify(key)}: () => import(${JSON.stringify(moduleSpecifier)}).then((module) => module[${JSON.stringify(exportName)}]),`;
});
const loaderSource = [
    "/** Generated lazy icon loader table; edit the icon exports to change the public set. */",
    `import {createLazyIconLoader} from ${JSON.stringify(relativeImport(loaderFile, join(root, "src/framework/module_ui/module_icons/lazy/createLazyIconLoader.ts")))};`,
    "",
    "const iconLoaders = {",
    ...loaderRows,
    "} as const;",
    "",
    "export type LazyIconKey = keyof typeof iconLoaders;",
    "export const loadLazyIcon = createLazyIconLoader(iconLoaders);",
    "",
].join("\n");

function serializeTree(tree, path) {
    const rows = Object.entries(tree).map(([name, node]) => {
        if (node.kind === "leaf") {
            return `    ${JSON.stringify(name)}: createLazyIcon(${JSON.stringify(node.key)}, ${JSON.stringify(node.slug)}, ${JSON.stringify(node.name)}, ${JSON.stringify(node.path)}),`;
        }
        return `    ${JSON.stringify(name)}: Object.freeze(${serializeTree(node.children, [...path, name])}),`;
    });
    return `\n{\n${rows.join("\n")}\n}`;
}

const frameworkSource = [
    "/** Generated on-demand icon facade; edit public icon exports to change the available set. */",
    `import {loadLazyIcon} from ${JSON.stringify(relativeImport(frameworkFile, loaderFile))};`,
    `import type {LazyIconKey} from ${JSON.stringify(relativeImport(frameworkFile, loaderFile))};`,
    "",
    "export type LazyIconInfo = Readonly<{id: string; name: string; slug: string; exportPath: string; categoryPath: readonly string[]}>;",
    "export type LazyIconDefinition = Readonly<{title: any; description?: any; ariaLabel?: string; viewBoxX: number; viewBoxY: number; render: (context: any) => any[]}>;",
    "export type LazyIcon = Readonly<{info: LazyIconInfo; load: () => Promise<LazyIconDefinition>}>;",
    "",
    "const loadedDefinitions = new Map<LazyIconKey, Promise<LazyIconDefinition>>();",
    "function loadDefinition(key: LazyIconKey, name: string): Promise<LazyIconDefinition> {",
    "    const cached = loadedDefinitions.get(key);",
    "    if (cached) return cached;",
    "    const pending = loadLazyIcon(key).then((definition) => Object.freeze({...definition, ariaLabel: definition.ariaLabel || name}));",
    "    loadedDefinitions.set(key, pending);",
    "    void pending.catch(() => { if (loadedDefinitions.get(key) === pending) loadedDefinitions.delete(key); });",
    "    return pending;",
    "}",
    "",
    "function toAccessibleLabel(name: string): string {",
    "    return name.replace(/([a-z0-9])([A-Z])/g, \"$1 $2\").replace(/([A-Za-z])(\\d)/g, \"$1 $2\").replace(/[_-]+/g, \" \").trim();",
    "}",
    "",
    "function createLazyIcon(key: LazyIconKey, slug: string, name: string, categoryPath: readonly string[]): LazyIcon {",
    "    const info = Object.freeze({id: key, name, slug, exportPath: `component-manager/icons/${slug}`, categoryPath: Object.freeze([...categoryPath])});",
    "    return Object.freeze({info, load: () => loadDefinition(key, toAccessibleLabel(name))});",
    "}",
    "",
    `const directIcons = Object.freeze(${serializeTree(directTree, [])});`,
    "",
    "export const Framework = Object.freeze({Icons: directIcons});",
    `export const lazyIconManifest = Object.freeze(${JSON.stringify({version: 1, apiVersion: 1, entryPoint: "component-manager/lazy/icons", publicSubpathCount: manifestEntries.length, iconDefinitionCount: lazyDefinitions.length, icons: manifestEntries})});`,
    "export type LazyIconFramework = typeof Framework;",
    "",
].join("\n");

const manifest = {
    version: 1,
    apiVersion: 1,
    entryPoint: "component-manager/lazy/icons",
    publicSubpathCount: manifestEntries.length,
    iconDefinitionCount: lazyDefinitions.length,
    icons: manifestEntries,
};

mkdirSync(outputDir, {recursive: true});
writeFileSync(loaderFile, loaderSource);
writeFileSync(frameworkFile, frameworkSource);
writeFileSync(manifestFile, `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`[lazy-icons] generated ${manifestEntries.length} public icon subpaths and ${lazyDefinitions.length} typed definitions from module export sources`);
