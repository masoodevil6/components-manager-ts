import assert from "node:assert/strict";
import {spawnSync} from "node:child_process";
import {existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync} from "node:fs";
import {tmpdir} from "node:os";
import {dirname, join, resolve, sep} from "node:path";
import {fileURLToPath} from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const temporaryRoot = mkdtempSync(join(tmpdir(), "component-manager-0.0.1-consumer-"));
const packageOutput = join(temporaryRoot, "package");
const consumerRoot = join(temporaryRoot, "consumer");
const installedPackage = join(consumerRoot, "node_modules", "component-manager");
const packageMetadata = JSON.parse(readFileSync(join(projectRoot, "package.json"), "utf8"));

function run(command, args, cwd, label) {
    const result = spawnSync(command, args, {cwd, encoding: "utf8", maxBuffer: 32 * 1024 * 1024});
    if (result.error || result.status !== 0) {
        throw new Error(`${label} failed.\n${result.error?.message ?? ""}\n${result.stdout ?? ""}\n${result.stderr ?? ""}`);
    }
    return result.stdout ?? "";
}

function findFiles(directory, extension, output = []) {
    for (const entry of readdirSync(directory, {withFileTypes: true})) {
        const path = join(directory, entry.name);
        if (entry.isDirectory()) findFiles(path, extension, output);
        else if (entry.name.endsWith(extension)) output.push(path);
    }
    return output;
}

try {
    assert.equal(packageMetadata.version, "0.0.1", "packed consumer smoke should validate the prepared 0.0.1 package");
    assert.ok(process.env.npm_execpath, "Run this check with npm so npm_execpath is available.");
    mkdirSync(packageOutput, {recursive: true});
    mkdirSync(installedPackage, {recursive: true});

    const packOutput = run(process.execPath, [
        process.env.npm_execpath,
        "pack",
        "--ignore-scripts",
        "--json",
        "--pack-destination",
        packageOutput,
    ], projectRoot, "npm pack");
    const [packResult] = JSON.parse(packOutput);
    assert.ok(packResult?.filename, "npm pack did not report a tarball filename");
    const archive = join(packageOutput, packResult.filename);

    run("tar", ["-xzf", archive, "--strip-components=1", "-C", installedPackage], projectRoot, "extract packed package");
    const packedManifest = JSON.parse(readFileSync(join(installedPackage, "package.json"), "utf8"));
    assert.equal(packedManifest.name, packageMetadata.name);
    assert.equal(packedManifest.version, packageMetadata.version);
    assert.equal(Object.keys(packedManifest.dependencies ?? {}).length, 0, "the bundled consumer package should not install unused runtime dependencies");
    assert.ok(existsSync(join(installedPackage, packedManifest.exports["./styles.css"])), "stylesheet export is missing from the tarball");
    assert.ok(existsSync(join(installedPackage, packedManifest.exports["."].types)), "root declaration export is missing from the tarball");
    assert.ok(existsSync(join(installedPackage, packedManifest.exports["./button"].types)), "focused declaration export is missing from the tarball");
    assert.ok(existsSync(join(installedPackage, packedManifest.exports["./lazy"].types)), "lazy declaration export is missing from the tarball");
    assert.ok(existsSync(join(installedPackage, packedManifest.exports["./lazy/framework"].types)), "lazy Framework declaration export is missing from the tarball");
    assert.ok(existsSync(join(installedPackage, packedManifest.exports["./lazy/icons"].types)), "lazy icon declaration export is missing from the tarball");
    assert.ok(existsSync(join(installedPackage, packedManifest.exports["./lazy/manifest.json"])), "lazy component manifest is missing from the tarball");
    assert.ok(existsSync(join(installedPackage, packedManifest.exports["./lazy/manifest.schema.json"])), "lazy manifest schema is missing from the tarball");
    assert.ok(existsSync(join(installedPackage, packedManifest.exports["./icons/manifest.json"])), "icon discovery manifest is missing from the tarball");
    assert.ok(existsSync(join(installedPackage, packedManifest.exports["./icons/manifest.schema.json"])), "icon discovery schema is missing from the tarball");

    mkdirSync(join(consumerRoot, "src"), {recursive: true});
    writeFileSync(join(consumerRoot, "package.json"), JSON.stringify({name: "packed-consumer-smoke", private: true, type: "module"}, null, 2));
    writeFileSync(join(consumerRoot, "index.html"), '<!doctype html><html><head><meta charset="UTF-8"></head><body><main id="app"></main><script type="module" src="/src/main.ts"></script></body></html>');
    writeFileSync(join(consumerRoot, "vite.config.mjs"), 'export default {build: {outDir: "dist", emptyOutDir: true}};');
    writeFileSync(join(consumerRoot, "src/vite-env.d.ts"), 'declare module "*.css";');
    writeFileSync(join(consumerRoot, "src/main.ts"), [
        'import {Framework} from "component-manager";',
        'import {loadComponent} from "component-manager/lazy";',
        'import {Framework as LazyFramework} from "component-manager/lazy/framework";',
        'import {Framework as LazyIcons} from "component-manager/lazy/icons";',
        'import {Button} from "component-manager/button";',
        'import "component-manager/styles.css";',
        'async function mountComponents() {',
        '  const legacyLoader: typeof loadComponent = loadComponent;',
        '  void legacyLoader;',
        '  const mount = document.querySelector("#app");',
        '  if (!mount || !Framework) throw new Error("The package root export did not load.");',
        '  const focusedButton = Button({prop_btnTitle: "Focused package entry"});',
        '  const rootButton = Framework.UI.Category.UI.Simples.Button({prop_btnTitle: "Framework package entry"});',
        '  const LazyTable = await LazyFramework.UI.Category.UI.Contents.Table.load();',
        '  const lazyTable = LazyTable({prop_data: [{name: "Lazy category package entry"}]});',
        '  const fileApplication = await LazyIcons.Icons.Src.FileApplication.load();',
        '  const lazyIconButton = Button({prop_btnTitle: "Lazy icon package entry", prop_btnIcon: fileApplication});',
        '  const languageIcon = await LazyIcons.Icons.Src.ProgrammingLanguage.TypeScript.load();',
        '  if (!languageIcon.render) throw new Error("The lazy programming-language icon did not resolve.");',
        '  mount.append(focusedButton.getElement(), rootButton.getElement(), lazyTable.getElement(), lazyIconButton.getElement());',
        '}',
        'void mountComponents();',
    ].join("\n"));

    const tscBin = join(projectRoot, "node_modules/typescript/bin/tsc");
    run(process.execPath, [tscBin, "--noEmit", "--skipLibCheck", "--moduleResolution", "Bundler", "--module", "ESNext", "--target", "ES2020", "--lib", "ES2022,DOM", "src/main.ts", "src/vite-env.d.ts"], consumerRoot, "packed consumer TypeScript check");

    const viteBin = join(projectRoot, "node_modules/vite/bin/vite.js");
    run(process.execPath, [viteBin, "build", consumerRoot, "--config", join(consumerRoot, "vite.config.mjs")], projectRoot, "packed consumer Vite build");

    const outputDirectory = join(consumerRoot, "dist");
    const jsFiles = findFiles(outputDirectory, ".js");
    const cssFiles = findFiles(outputDirectory, ".css");
    assert.ok(jsFiles.length > 0, "consumer build emitted no JavaScript");
    assert.ok(cssFiles.length > 0, "consumer build emitted no stylesheet from component-manager/styles.css");
    assert.ok(jsFiles.some((file) => {
        const output = readFileSync(file, "utf8");
        return output.includes("Focused package entry") && output.includes("Framework package entry") && output.includes("Lazy category package entry") && output.includes("Lazy icon package entry");
    }), "consumer output does not include the root, focused, and lazy category/icon imports");

    console.log(`[package-smoke] ${packageMetadata.name}@${packageMetadata.version} packed (${packResult.size} bytes); root/focused/lazy component/icon types, runtime metadata, manifests, JavaScript, and CSS exports passed`);
} finally {
    const temporaryPrefix = resolve(tmpdir()) + sep;
    const absoluteTemporaryRoot = resolve(temporaryRoot);
    if (absoluteTemporaryRoot.startsWith(temporaryPrefix)) {
        rmSync(absoluteTemporaryRoot, {recursive: true, force: true});
    }
}
