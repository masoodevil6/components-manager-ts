import assert from "node:assert/strict";
import {spawnSync} from "node:child_process";
import {gzipSync} from "node:zlib";
import {readFileSync, statSync} from "node:fs";
import {basename, dirname, join, resolve, relative} from "node:path";
import {fileURLToPath} from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const projectRoot = join(root, "inside-project/consumer");
const outputRoot = join(projectRoot, "dist/measure");
const viteBin = join(root, "node_modules/vite/bin/vite.js");
const manifest = JSON.parse(readFileSync(join(projectRoot, "inside-project.json"), "utf8"));
const bundleBudget = JSON.parse(readFileSync(join(projectRoot, "bundle-budget.json"), "utf8"));
const checkBudget = process.argv.includes("--check-budget");
const allPairs = [
    ["Button", "button-root", "button"],
    ["Button via lazy subpath", "button-root", "button-lazy"],
    ["Lazy category facade · shell only", "baseline", "lazy-category-shell"],
    ["Table via lazy category API", "table-root", "lazy-category-table"],
    ["Lazy FileApplication icon", "baseline", "lazy-icons-on-demand"],
    ["Mixed consumer: Button + lazy ElementCreator", "button-root", "consumer-mixed-loading"],
    ["ElementCreator", "element-creator-root", "element-creator-focused"],
    ["ElementCreator lazy", "element-creator-root", "element-creator-lazy"],
    ["ProgressLinear", "progress-linear-root", "progress-linear-focused"],
    ["JsonTree", "json-tree-root", "json-tree-focused"],
    ["Table", "table-root", "table-focused"],
    ["TableResponsible", "table-responsible-root", "table-responsible-focused"],
    ["InputListSelector", "input-list-selector-root", "input-list-selector-focused"],
    ["InputListSelector + Framework icon", "input-list-selector-root", "input-list-selector-focused-icon"],
    ["InputListSelector + icon subpath", "input-list-selector-root", "input-list-selector-focused-icon-entry"],
    ["InputListSelector focused baseline vs icon subpath", "input-list-selector-focused", "input-list-selector-focused-icon-entry"],
    ["CustomForm", "custom-form-root", "custom-form-focused"],
    ["CustomForm RUN", "custom-form-run-root", "custom-form-run-focused"],
];
const pairs = process.argv.includes("--custom-form-loading")
    ? allPairs.filter(([name]) => name === "CustomForm" || name === "CustomForm RUN")
    : process.argv.includes("--element-creator")
        ? allPairs.filter(([name]) => name === "ElementCreator" || name === "ElementCreator lazy" || name === "Mixed consumer: Button + lazy ElementCreator")
    : process.argv.includes("--table-responsible")
        ? allPairs.filter(([name]) => name === "TableResponsible")
    : process.argv.includes("--table-group")
        ? allPairs.filter(([name]) => name === "Table" || name === "TableResponsible")
    : process.argv.includes("--icons")
        ? allPairs.filter(([name]) => name.includes("InputListSelector"))
        : allPairs;
const uiRegistryCategoryKeys = ["basic", "contents", "pages", "tools", "fetch", "charts"];
const scenariosToBuild = [...new Set(pairs.flatMap(([, rootId, focusedId]) => [rootId, focusedId]))]
    .map((id) => manifest.scenarios.find((scenario) => scenario.id === id))
    .filter(Boolean);

function buildScenario(scenario) {
    const outputDir = `dist/measure/${scenario.id}`;
    const result = spawnSync(process.execPath, [viteBin, "build", "--config", "vite.config.ts"], {
        cwd: projectRoot,
        env: {...process.env, CONSUMER_SCENARIO: scenario.id, CONSUMER_OUTPUT_DIR: outputDir},
        encoding: "utf8",
        maxBuffer: 16 * 1024 * 1024,
    });
    if (result.error || result.status !== 0) {
        throw new Error(`Could not build consumer scenario ${scenario.id}.\n${result.error?.message ?? result.stdout}\n${result.stderr ?? ""}`);
    }
}

for (const scenario of scenariosToBuild) buildScenario(scenario);

function getAssetPath(url, htmlFile, outputDir) {
    const projectPrefix = "/internal-projects/consumer/";
    return url.startsWith(projectPrefix)
        ? join(outputDir, url.slice(projectPrefix.length))
        : resolve(dirname(htmlFile), url);
}

function getEntryAsset(scenario) {
    const outputDir = join(outputRoot, scenario.id);
    const htmlFile = join(outputDir, scenario.path);
    const html = readFileSync(htmlFile, "utf8");
    const entryMatch = html.match(/<script\b[^>]*\bsrc="([^"]+)"/i);
    if (!entryMatch) return null;
    return {htmlFile, outputDir, entryFile: getAssetPath(entryMatch[1], htmlFile, outputDir)};
}

function visitStaticDependencies(file, htmlFile, outputDir, visited) {
    file = resolve(file);
    if (visited.has(file)) return;
    if (!statSync(file, {throwIfNoEntry: false})?.isFile()) throw new Error(`Missing built asset ${relative(outputDir, file)}`);
    visited.add(file);
    const code = readFileSync(file, "utf8");
    for (const match of code.matchAll(/\bfrom\s*["']([^"']+\.js(?:\?[^"']*)?)["']/g)) {
        const specifier = match[1].split("?", 1)[0];
        const dependency = specifier.startsWith("/")
            ? getAssetPath(specifier, htmlFile, outputDir)
            : resolve(dirname(file), specifier);
        visitStaticDependencies(dependency, htmlFile, outputDir, visited);
    }
}

function getInitialAssets(scenario) {
    const entry = getEntryAsset(scenario);
    if (!entry) return [];
    const visited = new Set();
    visitStaticDependencies(entry.entryFile, entry.htmlFile, entry.outputDir, visited);
    return [...visited];
}

function getDeferredAssets(scenario, importMatcher = "", matchImportedContent = false) {
    const entry = getEntryAsset(scenario);
    if (!entry) return [];
    const initialFiles = new Set(getInitialAssets(scenario).map((file) => resolve(file)));
    const deferredFiles = new Set();
    const visitDeferred = (file) => {
        file = resolve(file);
        if (initialFiles.has(file) || deferredFiles.has(file)) return;
        if (!statSync(file, {throwIfNoEntry: false})?.isFile()) throw new Error(`Missing deferred asset ${relative(entry.outputDir, file)} for ${scenario.id}`);
        deferredFiles.add(file);
        const code = readFileSync(file, "utf8");
        for (const match of code.matchAll(/\bfrom\s*["']([^"']+\.js(?:\?[^"']*)?)["']/g)) {
            const specifier = match[1].split("?", 1)[0];
            const dependency = specifier.startsWith("/")
                ? getAssetPath(specifier, entry.htmlFile, entry.outputDir)
                : resolve(dirname(file), specifier);
            visitDeferred(dependency);
        }
    };

    for (const file of initialFiles) {
        const code = readFileSync(file, "utf8");
        for (const match of code.matchAll(/\bimport\s*\(\s*["']([^"']+\.js(?:\?[^"']*)?)["']\s*\)/g)) {
            const specifier = match[1].split("?", 1)[0];
            const dependency = specifier.startsWith("/")
                ? getAssetPath(specifier, entry.htmlFile, entry.outputDir)
                : resolve(dirname(file), specifier);
            if (
                importMatcher &&
                !specifier.toLowerCase().includes(importMatcher.toLowerCase()) &&
                !(matchImportedContent && statSync(dependency, {throwIfNoEntry: false})?.isFile() &&
                    readFileSync(dependency, "utf8").toLowerCase().includes(importMatcher.toLowerCase()))
            ) continue;
            visitDeferred(dependency);
        }
    }
    return [...deferredFiles];
}

function getDeferredAssetsFromFiles(scenario, sourceFiles, importMatcher, alreadyRequestedFiles = [], matchImportedContent = false) {
    const entry = getEntryAsset(scenario);
    if (!entry) return [];
    const alreadyRequested = new Set([
        ...getInitialAssets(scenario),
        ...alreadyRequestedFiles,
    ].map((file) => resolve(file)));
    const importMatch = sourceFiles
        .map((file) => ({file, code: readFileSync(file, "utf8")}))
        .flatMap(({file, code}) => [...code.matchAll(/\bimport\s*\(\s*["']([^"']+\.js(?:\?[^"']*)?)["']\s*\)/g)]
            .map((match) => ({file, specifier: match[1]})))
        .find(({file, specifier}) => {
            if (specifier.toLowerCase().includes(importMatcher.toLowerCase())) return true;
            if (!matchImportedContent) return false;
            const dependency = specifier.startsWith("/")
                ? getAssetPath(specifier, entry.htmlFile, entry.outputDir)
                : resolve(dirname(file), specifier);
            return statSync(dependency, {throwIfNoEntry: false})?.isFile() &&
                readFileSync(dependency, "utf8").toLowerCase().includes(importMatcher.toLowerCase());
        });
    assert.ok(importMatch, `Could not find a deferred import matching ${importMatcher} in ${scenario.id}.`);
    const dependency = importMatch.specifier.startsWith("/")
        ? getAssetPath(importMatch.specifier, entry.htmlFile, entry.outputDir)
        : resolve(dirname(importMatch.file), importMatch.specifier);
    const graph = new Set();
    visitStaticDependencies(dependency, entry.htmlFile, entry.outputDir, graph);
    return [...graph].filter((file) => !alreadyRequested.has(resolve(file)));
}

function getViteMappedImportAssets(scenario, loaderFile, selectors) {
    const entry = getEntryAsset(scenario);
    if (!entry) return [];
    const code = readFileSync(loaderFile, "utf8");
    const mapStart = code.indexOf("m.f=[");
    assert.ok(mapStart >= 0, `Could not find Vite's dependency map in ${basename(loaderFile)}.`);
    const mapEnd = code.indexOf("]", mapStart);
    assert.ok(mapEnd >= 0, `Could not read Vite's dependency map in ${basename(loaderFile)}.`);
    const dependencyMap = JSON.parse(code.slice(mapStart + 4, mapEnd + 1));
    const selectedIndexes = [];

    for (const selector of selectors) {
        const escaped = selector.key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        const patterns = selector.type === "branch"
            ? [new RegExp(`${escaped}:\\(\\)=>[^\\n]*?__vite__mapDeps\\(\\[([^\\]]*)\\]\\)`)]
            : [
                new RegExp(`\\["${escaped}",\\(\\)=>[^\\n]*?__vite__mapDeps\\(\\[([^\\]]*)\\]\\)`, "g"),
                new RegExp(`\\b${escaped}:\\(\\)=>[^\\n]*?__vite__mapDeps\\(\\[([^\\]]*)\\]\\)`, "g"),
            ];
        const matches = patterns.flatMap((pattern) => selector.type === "branch"
            ? [code.match(pattern)].filter(Boolean)
            : [...code.matchAll(pattern)]);
        assert.ok(matches.length > 0, `Could not find the ${selector.type} import map for ${selector.key} in ${basename(loaderFile)}.`);
        for (const match of matches) {
            selectedIndexes.push(...match[1].split(",").filter(Boolean).map(Number));
        }
    }

    return [...new Set(selectedIndexes)]
        .map((index) => dependencyMap[index])
        .filter((asset) => asset?.endsWith(".js"))
        .map((asset) => resolve(entry.outputDir, asset));
}

function getDeferredAssetsFromRuntimeChunk(scenario, sourceFiles, importedChunkMarker, alreadyRequestedFiles = []) {
    const entry = getEntryAsset(scenario);
    if (!entry) return [];
    const alreadyRequested = new Set([
        ...getInitialAssets(scenario),
        ...alreadyRequestedFiles,
    ].map((file) => resolve(file)));
    const escapedMarker = importedChunkMarker.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const directChunkPattern = new RegExp(`from\\s*["'][^"']*${escapedMarker}-[^"']*\\.js["']`);
    const importMatch = sourceFiles
        .map((file) => ({file, code: readFileSync(file, "utf8")}))
        .flatMap(({file, code}) => [...code.matchAll(/\bimport\s*\(\s*["']([^"']+\.js(?:\?[^"']*)?)["']\s*\)/g)]
            .map((match) => ({file, specifier: match[1]})))
        .find(({file, specifier}) => {
            const dependency = specifier.startsWith("/")
                ? getAssetPath(specifier, entry.htmlFile, entry.outputDir)
                : resolve(dirname(file), specifier);
            return basename(dependency).startsWith("runtime-") &&
                statSync(dependency, {throwIfNoEntry: false})?.isFile() &&
                directChunkPattern.test(readFileSync(dependency, "utf8"));
        });
    assert.ok(importMatch, `Could not find a direct runtime entry importing ${importedChunkMarker} in ${scenario.id}.`);
    const dependency = importMatch.specifier.startsWith("/")
        ? getAssetPath(importMatch.specifier, entry.htmlFile, entry.outputDir)
        : resolve(dirname(importMatch.file), importMatch.specifier);
    const graph = new Set();
    visitStaticDependencies(dependency, entry.htmlFile, entry.outputDir, graph);
    return [...graph].filter((file) => !alreadyRequested.has(resolve(file)));
}

function getDynamicImportSpecifier(scenario, marker) {
    const initialText = getInitialAssets(scenario).map((file) => readFileSync(file, "utf8")).join("\n");
    const importMatch = [...initialText.matchAll(/\bimport\s*\(\s*["']([^"']+\.js(?:\?[^"']*)?)["']\s*\)/g)]
        .find((match) => match[1].includes(marker));
    assert.ok(importMatch, `Could not find a dynamic import matching ${marker} in ${scenario.id}.`);
    return importMatch[1];
}

function getCategoryLoaderImportSpecifier(scenario, categoryKey) {
    const initialText = getInitialAssets(scenario).map((file) => readFileSync(file, "utf8")).join("\n");
    const escapedCategoryKey = categoryKey.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const pattern = new RegExp(`${escapedCategoryKey}:\\(\\)=>\\w+\\(\\(\\)=>import\\(["']([^"']+\\.js)["']\\)`);
    const importMatch = initialText.match(pattern);
    assert.ok(importMatch, `Could not find the deferred UI category loader for ${categoryKey} in ${scenario.id}.`);
    return importMatch[1];
}

function getFieldLoaderImportSpecifier(scenario, runtimeKey) {
    const initialText = getInitialAssets(scenario).map((file) => readFileSync(file, "utf8")).join("\n");
    const keyIndex = initialText.indexOf(`key:"${runtimeKey}",load:`);
    assert.notEqual(keyIndex, -1, `Could not find the ${runtimeKey} field runtime loader in ${scenario.id}.`);
    const loaderText = initialText.slice(keyIndex, keyIndex + 1200);
    const importMatch = loaderText.match(/\bimport\s*\(\s*["']([^"']+\.js(?:\?[^"']*)?)["']\s*\)/);
    assert.ok(importMatch, `Could not find the dynamic import for ${runtimeKey} in ${scenario.id}.`);
    return importMatch[1];
}

function getLazyComponentAssets(scenario, slug) {
    const entry = getEntryAsset(scenario);
    if (!entry) return [];
    const initialFiles = new Set(getInitialAssets(scenario).map((file) => resolve(file)));
    const deferredFiles = new Set();
    const visitDeferred = (file) => {
        file = resolve(file);
        if (initialFiles.has(file) || deferredFiles.has(file)) return;
        if (!statSync(file, {throwIfNoEntry: false})?.isFile()) throw new Error(`Missing deferred asset ${relative(entry.outputDir, file)} for ${scenario.id}`);
        deferredFiles.add(file);
        const code = readFileSync(file, "utf8");
        for (const match of code.matchAll(/\bfrom\s*["']([^"']+\.js(?:\?[^"']*)?)["']/g)) {
            const specifier = match[1].split("?", 1)[0];
            const dependency = specifier.startsWith("/")
                ? getAssetPath(specifier, entry.htmlFile, entry.outputDir)
                : resolve(dirname(file), specifier);
            visitDeferred(dependency);
        }
    };

    const escapedSlug = slug.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const lazyImportPattern = new RegExp(`(?:["']${escapedSlug}["']|${escapedSlug}):\\(\\)=>\\w+\\(\\(\\)=>import\\(["']([^"']+\\.js)["']\\),__vite__mapDeps\\(\\[([^\\]]+)\\]\\)\\)`);
    for (const file of initialFiles) {
        const code = readFileSync(file, "utf8");
        const lazyImport = code.match(lazyImportPattern);
        if (!lazyImport) continue;

        const dependencyTable = code.match(/m\.f=\[(.*?)\]\)\)\)=>i\.map/s);
        if (!dependencyTable) throw new Error(`Could not read Vite's lazy dependency table for ${scenario.id}`);
        const dependencyPaths = [...dependencyTable[1].matchAll(/["']([^"']+)["']/g)].map((match) => match[1]);
        const dependencyIndexes = lazyImport[2].split(",").map((index) => Number(index));
        const assets = [lazyImport[1], ...dependencyIndexes.map((index) => dependencyPaths[index])];
        for (const asset of assets) {
            if (!asset || !asset.endsWith(".js")) continue;
            const dependency = asset.startsWith("assets/")
                ? resolve(entry.outputDir, asset)
                : asset.startsWith("/")
                    ? getAssetPath(asset, entry.htmlFile, entry.outputDir)
                    : resolve(dirname(file), asset);
            visitDeferred(dependency);
        }
        return [...deferredFiles];
    }

    throw new Error(`Could not find lazy import for component "${slug}" in ${scenario.id}`);
}

function measure(scenario) {
    const files = getInitialAssets(scenario);
    const rawBytes = files.reduce((total, file) => total + statSync(file).size, 0);
    const gzipBytes = files.reduce((total, file) => total + gzipSync(readFileSync(file)).length, 0);
    return {files, rawBytes, gzipBytes};
}

const results = new Map(scenariosToBuild.map((scenario) => [scenario.id, measure(scenario)]));
const measuredGzipKiB = new Map([...results].map(([id, result]) => [`initial:${id}`, result.gzipBytes / 1024]));
const format = (bytes) => `${(bytes / 1024).toFixed(1)} KiB`;
console.log("Consumer production initial JavaScript graph (each page built in isolation; HTML/CSS excluded)");
for (const [name, rootId, focusedId] of pairs) {
    const baseline = results.get(rootId);
    const focused = results.get(focusedId);
    if (!baseline || !focused) throw new Error(`Missing comparison pages for ${name}: ${rootId}, ${focusedId}`);
    const rawReduction = (1 - focused.rawBytes / baseline.rawBytes) * 100;
    const gzipReduction = (1 - focused.gzipBytes / baseline.gzipBytes) * 100;
    console.log(`${name.padEnd(20)} Framework ${format(baseline.rawBytes)} / ${format(baseline.gzipBytes)} gzip  ->  focused ${format(focused.rawBytes)} / ${format(focused.gzipBytes)} gzip  (${rawReduction.toFixed(1)}% raw, ${gzipReduction.toFixed(1)}% gzip less)`);
    if (name === "ElementCreator") {
        const elementCreatorScenario = manifest.scenarios.find((scenario) => scenario.id === focusedId);
        const initialFiles = getInitialAssets(elementCreatorScenario);
        assert.ok(
            !initialFiles.some((file) => basename(file).startsWith("ComponentInput-")),
            "ElementCreator must keep its default ComponentInput implementation out of the initial JS graph.",
        );
        const deferredInputFiles = getDeferredAssets(elementCreatorScenario, "componentInput", true);
        assert.ok(deferredInputFiles.length > 0, "ElementCreator default ComponentInput must be available in a deferred graph.");
        const deferredFiles = getDeferredAssets(elementCreatorScenario);
        const deferredRawBytes = deferredFiles.reduce((total, file) => total + statSync(file).size, 0);
        const deferredGzipBytes = deferredFiles.reduce((total, file) => total + gzipSync(readFileSync(file)).length, 0);
        measuredGzipKiB.set("deferred:element-creator-focused:settings", deferredGzipBytes / 1024);
        console.log(`  ElementCreator settings deferred chunks: ${deferredFiles.length} files, ${format(deferredRawBytes)} raw / ${format(deferredGzipBytes)} gzip`);
        const readActionRuntime = (marker, expectedModule) => {
            const importSpecifier = getDynamicImportSpecifier(elementCreatorScenario, marker);
            const files = getDeferredAssets(elementCreatorScenario, basename(importSpecifier), false);
            assert.ok(
                files.some((file) => readFileSync(file, "utf8").includes(expectedModule)),
                `ElementCreator must defer ${expectedModule} through ${marker}.`,
            );
            return files;
        };
        const baseSettingsFiles = readActionRuntime("SettingsComponents", "ComponentTabs");
        const settingsWindowFiles = readActionRuntime("SettingsWindowRuntime", "ComponentWindow");
        const measureRegistryGraph = (files) => {
            const rawBytes = files.reduce((total, file) => total + statSync(file).size, 0);
            const gzipBytes = files.reduce((total, file) => total + gzipSync(readFileSync(file)).length, 0);
            return {rawBytes, gzipBytes};
        };
        const categoryRequestFiles = new Map(uiRegistryCategoryKeys.map((categoryKey) => {
            const categorySpecifier = getCategoryLoaderImportSpecifier(elementCreatorScenario, categoryKey);
            return [categoryKey, {
                specifier: categorySpecifier,
                files: getDeferredAssetsFromFiles(elementCreatorScenario, initialFiles, basename(categorySpecifier)),
                afterSettingsFiles: getDeferredAssetsFromFiles(
                    elementCreatorScenario,
                    initialFiles,
                    basename(categorySpecifier),
                    baseSettingsFiles,
                ),
            }];
        }));
        const registryFiles = [...new Set([...categoryRequestFiles.values()].flatMap(({files}) => files))];
        const registryAfterSettingsFiles = [...new Set([...categoryRequestFiles.values()].flatMap(({afterSettingsFiles}) => afterSettingsFiles))];
        assert.ok(registryFiles.length > 0, "ElementCreator must keep its component registry in deferred category request graphs.");
        for (const [categoryKey, {specifier, files}] of categoryRequestFiles) {
            assert.ok(
                files.some((file) => basename(file) === basename(specifier)),
                `ElementCreator's deferred registry must include the ${categoryKey} category entry chunk.`,
            );
        }
        const registryGraph = measureRegistryGraph(registryFiles);
        const registryAfterSettingsGraph = measureRegistryGraph(registryAfterSettingsFiles);
        measuredGzipKiB.set("deferred:element-creator-focused:component-registry", registryGraph.gzipBytes / 1024);
        measuredGzipKiB.set("deferred:element-creator-focused:component-registry-after-settings", registryAfterSettingsGraph.gzipBytes / 1024);
        console.log(`  All UI category request graphs: ${registryFiles.length} files, ${format(registryGraph.rawBytes)} raw / ${format(registryGraph.gzipBytes)} gzip`);
        console.log(`  Additional UI category graphs after settings modal is loaded: ${registryAfterSettingsFiles.length} files, ${format(registryAfterSettingsGraph.rawBytes)} raw / ${format(registryAfterSettingsGraph.gzipBytes)} gzip`);
        for (const categoryKey of ["charts", "contents", "tools", "fetch"]) {
            const {specifier: categorySpecifier, files: categoryFiles, afterSettingsFiles: categoryAfterSettingsFiles} = categoryRequestFiles.get(categoryKey);
            assert.ok(
                categoryFiles.some((file) => basename(file) === basename(categorySpecifier)),
                `Selecting the ${categoryKey} category must keep its module in a deferred request graph.`,
            );
            const categoryGraph = measureRegistryGraph(categoryFiles);
            const categoryAfterSettingsGraph = measureRegistryGraph(categoryAfterSettingsFiles);
            measuredGzipKiB.set(`deferred:element-creator-focused:category-${categoryKey}`, categoryGraph.gzipBytes / 1024);
            measuredGzipKiB.set(`deferred:element-creator-focused:category-${categoryKey}-after-settings`, categoryAfterSettingsGraph.gzipBytes / 1024);
            console.log(`  ${categoryKey} category loader entry graph: ${categoryFiles.length} files, ${format(categoryGraph.rawBytes)} raw / ${format(categoryGraph.gzipBytes)} gzip; after settings modal: ${format(categoryAfterSettingsGraph.gzipBytes)} gzip`);
        }
        const previousCategoryFiles = new Set([...initialFiles, ...baseSettingsFiles].map((file) => resolve(file)));
        const logCategoryInteractionGraph = (label, categoryFiles, mappedFiles) => {
            const files = [...new Set([...categoryFiles, ...mappedFiles])]
                .filter((file) => !previousCategoryFiles.has(resolve(file)));
            const graph = measureRegistryGraph(files);
            console.log(`  ${label} requested graph after settings: ${files.length} files, ${format(graph.rawBytes)} raw / ${format(graph.gzipBytes)} gzip`);
            return graph;
        };
        const contentsLoaderFile = categoryRequestFiles.get("contents").files.find((file) =>
            readFileSync(file, "utf8").includes("Unknown contents category"),
        );
        assert.ok(contentsLoaderFile, "Could not locate the deferred contents RegistryLoader chunk.");
        const contentsDirectComponentSelectors = [
            "Border", "ErrorIsEmpty", "RecyclerView", "Tabs", "ListSelectedScroller",
            "Sidebar", "MouseScroller", "Workflow", "TimerDown",
        ].map((key) => ({type: "direct", key}));
        logCategoryInteractionGraph(
            "contents root + direct components",
            categoryRequestFiles.get("contents").afterSettingsFiles,
            getViteMappedImportAssets(elementCreatorScenario, contentsLoaderFile, contentsDirectComponentSelectors),
        );
        const categoryBranches = {
            contents: ["cards", "collapse", "windows", "table", "messages", "breadcrumb"],
            tools: ["code", "dataType", "draggable", "effects"],
            fetch: ["form", "loading"],
        };
        for (const [categoryKey, branches] of Object.entries(categoryBranches)) {
            const category = categoryRequestFiles.get(categoryKey);
            const loaderFile = category.files.find((file) =>
                readFileSync(file, "utf8").includes(`Unknown ${categoryKey} category`),
            );
            assert.ok(loaderFile, `Could not locate the deferred ${categoryKey} RegistryLoader chunk.`);
            for (const branch of branches) {
                logCategoryInteractionGraph(
                    `${categoryKey}/${branch}`,
                    category.afterSettingsFiles,
                    getViteMappedImportAssets(elementCreatorScenario, loaderFile, [{type: "branch", key: branch}]),
                );
            }
        }
        const fetchCategory = categoryRequestFiles.get("fetch");
        const fetchLoaderFile = fetchCategory.files.find((file) =>
            readFileSync(file, "utf8").includes("Unknown fetch category"),
        );
        assert.ok(fetchLoaderFile, "Could not locate the deferred fetch RegistryLoader chunk.");
        logCategoryInteractionGraph("fetch/inputs metadata", fetchCategory.afterSettingsFiles, []);
        logCategoryInteractionGraph("fetch/inputs/v1 metadata", fetchCategory.afterSettingsFiles, []);
        for (const branch of ["simple"]) {
            logCategoryInteractionGraph(
                `fetch/inputs/${branch}`,
                fetchCategory.afterSettingsFiles,
                getViteMappedImportAssets(elementCreatorScenario, fetchLoaderFile, [{type: "branch", key: branch}]),
            );
        }
        const v1InputComponentIds = [
            "component_validate", "component_input_check_box", "component_input_agreement_check_box",
            "component_input_radio_box", "component_input_select_option", "component_input_otp",
            "component_input_list_selector", "component_input", "component_input_group",
            "component_input_description", "component_input_json", "component_input_price",
            "component_input_password", "component_input_email", "component_input_size",
            "component_input_phone", "component_input_color", "component_input_file", "component_input_acl",
        ];
        let largestV1InputComponentGraph = {gzipBytes: 0};
        for (const componentId of v1InputComponentIds) {
            const graph = logCategoryInteractionGraph(
                `fetch/inputs/v1/${componentId}`,
                fetchCategory.afterSettingsFiles,
                getViteMappedImportAssets(elementCreatorScenario, fetchLoaderFile, [{type: "direct", key: componentId}]),
            );
            if (graph.gzipBytes > largestV1InputComponentGraph.gzipBytes) largestV1InputComponentGraph = graph;
        }
        const v1MetadataGraph = measureRegistryGraph(fetchCategory.afterSettingsFiles);
        measuredGzipKiB.set("deferred:element-creator-focused:category-fetch-inputs-v1-after-settings", v1MetadataGraph.gzipBytes / 1024);
        measuredGzipKiB.set("deferred:element-creator-focused:category-fetch-inputs-v1-max-component-after-settings", largestV1InputComponentGraph.gzipBytes / 1024);
        const jsonComponentFiles = [
            ...fetchCategory.afterSettingsFiles,
            ...getViteMappedImportAssets(elementCreatorScenario, fetchLoaderFile, [{type: "direct", key: "component_input_json"}]),
        ].filter((file) => !previousCategoryFiles.has(resolve(file)));
        const jsonComponentGraph = measureRegistryGraph([...new Set(jsonComponentFiles)]);
        measuredGzipKiB.set("deferred:element-creator-focused:category-fetch-input-json-after-settings", jsonComponentGraph.gzipBytes / 1024);
        const pageSettingFiles = readActionRuntime("PageSettingRuntime", "ComponentPageSetting");
        const cssSettingsFiles = readActionRuntime("CssSettingsRuntime", "ComponentStyles");
        const deleteConfirmFiles = readActionRuntime("DeleteConfirmRuntime", "ComponentWindowConfirm");
        const settingsPropertyFiles = readActionRuntime("SettingsPropertyComponents", "ComponentInput");
        const initialNames = getInitialAssets(elementCreatorScenario).map((file) => basename(file));
        for (const moduleName of ["ComponentPageSetting", "ComponentStyles", "ComponentWindowConfirm"]) {
            assert.ok(
                !initialNames.some((file) => file.startsWith(`${moduleName}-`)),
                `ElementCreator initial JS graph must not load ${moduleName}.`,
            );
        }
        const settingsModalFiles = [...new Set([...baseSettingsFiles, ...settingsWindowFiles])];
        const settingsPageFiles = [...new Set([...baseSettingsFiles, ...pageSettingFiles])];
        assert.ok(
            settingsModalFiles.some((file) => basename(file).startsWith("ComponentWindow-")),
            "ElementCreator popup settings must include the deferred ComponentWindow runtime.",
        );
        assert.ok(
            !settingsPageFiles.some((file) => basename(file).startsWith("ComponentWindow-")),
            "ElementCreator page settings must keep the popup ComponentWindow runtime out of their request graph.",
        );
        assert.ok(
            !settingsPropertyFiles.some((file) => basename(file).startsWith("ComponentCodeMirror-")),
            "ElementCreator property controls must keep the optional CodeMirror editor out of the base Props request.",
        );
        assert.ok(
            !settingsPageFiles.some((file) => basename(file).startsWith("ComponentCodeMirror-")),
            "ElementCreator page settings must keep property editor controls out until the Props tab is selected.",
        );
        const cssActionFiles = [...new Set([...pageSettingFiles, ...cssSettingsFiles])];
        const deferredActionGraphs = [
            ["settings-modal", settingsModalFiles],
            ["settings-window", settingsWindowFiles],
            ["settings-properties", settingsPropertyFiles],
            ["settings-page", settingsPageFiles],
            ["css-settings", cssActionFiles],
            ["delete-confirm", deleteConfirmFiles],
        ];
        for (const [action, files] of deferredActionGraphs) {
            const rawBytes = files.reduce((total, file) => total + statSync(file).size, 0);
            const gzipBytes = files.reduce((total, file) => total + gzipSync(readFileSync(file)).length, 0);
            measuredGzipKiB.set(`deferred:element-creator-focused:${action}`, gzipBytes / 1024);
            console.log(`  ElementCreator ${action} request graph: ${files.length} files, ${format(rawBytes)} raw / ${format(gzipBytes)} gzip`);
        }
        const colorFiles = getDeferredAssetsFromFiles(
            elementCreatorScenario,
            settingsPropertyFiles,
            "componentInputColor",
            settingsPropertyFiles,
            true,
        );
        const checkboxFiles = getDeferredAssetsFromRuntimeChunk(
            elementCreatorScenario,
            initialFiles,
            "ComponentInputCheckBox",
            [...settingsPropertyFiles, ...colorFiles],
        );
        const colorRawBytes = colorFiles.reduce((total, file) => total + statSync(file).size, 0);
        const colorGzipBytes = colorFiles.reduce((total, file) => total + gzipSync(readFileSync(file)).length, 0);
        measuredGzipKiB.set("deferred:element-creator-focused:settings-color", colorGzipBytes / 1024);
        console.log(`  ElementCreator settings-color request graph: ${colorFiles.length} files, ${format(colorRawBytes)} raw / ${format(colorGzipBytes)} gzip`);
        const checkboxRawBytes = checkboxFiles.reduce((total, file) => total + statSync(file).size, 0);
        const checkboxGzipBytes = checkboxFiles.reduce((total, file) => total + gzipSync(readFileSync(file)).length, 0);
        measuredGzipKiB.set("deferred:element-creator-focused:settings-checkbox", checkboxGzipBytes / 1024);
        console.log(`  ElementCreator settings-checkbox request graph after base and Color: ${checkboxFiles.length} files, ${format(checkboxRawBytes)} raw / ${format(checkboxGzipBytes)} gzip`);
        const editRuntimeImport = getDynamicImportSpecifier(elementCreatorScenario, "EditRuntime");
        const editRuntimeFiles = getDeferredAssets(elementCreatorScenario, basename(editRuntimeImport), false);
        const optionsFiles = getDeferredAssetsFromFiles(elementCreatorScenario, editRuntimeFiles, "OptionsRuntime", editRuntimeFiles);
        assert.ok(
            optionsFiles.some((file) => readFileSync(file, "utf8").includes("ComponentMenuMore")),
            "ElementCreator must load the floating action menu through its deferred options runtime.",
        );
        assert.ok(
            !initialFiles.some((file) => readFileSync(file, "utf8").includes("MenuMoreOrientation")),
            "ElementCreator must keep the floating action menu implementation out of its initial JS graph.",
        );
        const optionsRawBytes = optionsFiles.reduce((total, file) => total + statSync(file).size, 0);
        const optionsGzipBytes = optionsFiles.reduce((total, file) => total + gzipSync(readFileSync(file)).length, 0);
        measuredGzipKiB.set("deferred:element-creator-focused:options-menu", optionsGzipBytes / 1024);
        console.log(`  ElementCreator hover/focus menu chunks: ${optionsFiles.length} files, ${format(optionsRawBytes)} raw / ${format(optionsGzipBytes)} gzip`);
    }
    if (name === "Button via lazy subpath") {
        const lazyScenario = manifest.scenarios.find((scenario) => scenario.id === focusedId);
        const deferredFiles = getLazyComponentAssets(lazyScenario, "button");
        const deferredRawBytes = deferredFiles.reduce((total, file) => total + statSync(file).size, 0);
        const deferredGzipBytes = deferredFiles.reduce((total, file) => total + gzipSync(readFileSync(file)).length, 0);
        measuredGzipKiB.set("deferred:button-lazy:button", deferredGzipBytes / 1024);
        console.log(`  Lazy-subpath Button chunk graph: ${deferredFiles.length} files, ${format(deferredRawBytes)} raw / ${format(deferredGzipBytes)} gzip`);
    }
    if (name === "ElementCreator lazy") {
        const lazyScenario = manifest.scenarios.find((scenario) => scenario.id === focusedId);
        const deferredFiles = getDeferredAssets(lazyScenario, "element-creator");
        const deferredRawBytes = deferredFiles.reduce((total, file) => total + statSync(file).size, 0);
        const deferredGzipBytes = deferredFiles.reduce((total, file) => total + gzipSync(readFileSync(file)).length, 0);
        measuredGzipKiB.set("deferred:element-creator-lazy:on-demand", deferredGzipBytes / 1024);
        console.log(`  ElementCreator on-demand chunks: ${deferredFiles.length} files, ${format(deferredRawBytes)} raw / ${format(deferredGzipBytes)} gzip`);
    }
    if (name === "Mixed consumer: Button + lazy ElementCreator") {
        const mixedScenario = manifest.scenarios.find((scenario) => scenario.id === focusedId);
        const initialFiles = getInitialAssets(mixedScenario);
        const deferredFiles = getLazyComponentAssets(mixedScenario, "element-creator");
        const hasElementCreatorImplementation = (file) =>
            readFileSync(file, "utf8").includes("ElementCreator settings components have not been loaded.");
        assert.ok(
            deferredFiles.some(hasElementCreatorImplementation),
            "The mixed consumer must put the ElementCreator implementation in an on-demand chunk.",
        );
        assert.ok(
            !initialFiles.some(hasElementCreatorImplementation),
            "The mixed consumer must keep the ElementCreator implementation out of its initial JS graph.",
        );
        const deferredRawBytes = deferredFiles.reduce((total, file) => total + statSync(file).size, 0);
        const deferredGzipBytes = deferredFiles.reduce((total, file) => total + gzipSync(readFileSync(file)).length, 0);
        measuredGzipKiB.set("deferred:consumer-mixed-loading:element-creator", deferredGzipBytes / 1024);
        console.log(`${name}: ElementCreator stays outside initial JS and loads via its tab.`);
        console.log(`  ElementCreator requested chunk graph: ${deferredFiles.length} files, ${format(deferredRawBytes)} raw / ${format(deferredGzipBytes)} gzip`);
    }
    if (name === "TableResponsible") {
        const tableScenario = manifest.scenarios.find((scenario) => scenario.id === focusedId);
        const initialFiles = getInitialAssets(tableScenario);
        const initialNames = initialFiles.map((file) => basename(file));
        assert.ok(
            !initialNames.some((file) => file.startsWith("CardsRuntime-")),
            "TableResponsible table mode must keep card runtime out of the initial JS graph.",
        );
        assert.ok(
            !initialFiles.some((file) => readFileSync(file, "utf8").includes("componentInputListSelector")),
            "TableResponsible with the column selector disabled must keep selector code out of the initial JS graph.",
        );
        const cardFiles = getDeferredAssets(tableScenario, "CardsRuntime");
        assert.ok(
            cardFiles.some((file) => basename(file).startsWith("CardsRuntime-")),
            "Switching TableResponsible to cards must load its deferred card runtime.",
        );
        const cardRawBytes = cardFiles.reduce((total, file) => total + statSync(file).size, 0);
        const cardGzipBytes = cardFiles.reduce((total, file) => total + gzipSync(readFileSync(file)).length, 0);
        measuredGzipKiB.set("deferred:table-responsible-focused:cards", cardGzipBytes / 1024);
        console.log(`  Cards on-demand graph: ${cardFiles.length} files, ${format(cardRawBytes)} raw / ${format(cardGzipBytes)} gzip`);
        console.log("  TableResponsible build-graph check passed: card support stays out of table mode and loads on demand.");
    }
    if (name === "Table") {
        const tableScenario = manifest.scenarios.find((scenario) => scenario.id === focusedId);
        const initialFiles = getInitialAssets(tableScenario);
        const initialNames = initialFiles.map((file) => basename(file));
        assert.ok(
            !initialFiles.some((file) => readFileSync(file, "utf8").includes("componentInputListSelector")),
            "Table must keep column selector support out of its initial JS graph.",
        );
        const selectorFiles = getDeferredAssets(tableScenario, "ComponentInputListSelector", true);
        assert.ok(
            selectorFiles.some((file) => readFileSync(file, "utf8").includes("componentInputListSelector")),
            "Enabling the Table column selector must load its deferred runtime.",
        );
        const selectorRawBytes = selectorFiles.reduce((total, file) => total + statSync(file).size, 0);
        const selectorGzipBytes = selectorFiles.reduce((total, file) => total + gzipSync(readFileSync(file)).length, 0);
        measuredGzipKiB.set("deferred:table-focused:column-selector", selectorGzipBytes / 1024);
        console.log(`  Column selector on-demand graph: ${selectorFiles.length} files, ${format(selectorRawBytes)} raw / ${format(selectorGzipBytes)} gzip`);
        console.log("  Table build-graph check passed: column selector stays out of initial JS and is available when enabled.");
    }
    if (name === "Table via lazy category API") {
        const tableScenario = manifest.scenarios.find((scenario) => scenario.id === focusedId);
        const initialFiles = getInitialAssets(tableScenario);
        assert.ok(
            !initialFiles.some((file) => basename(file).startsWith("ComponentTable-")),
            "The lazy category facade must keep the Table implementation out of the initial JS graph.",
        );
        const deferredFiles = getDeferredAssets(tableScenario, "table", false);
        assert.ok(deferredFiles.length > 0, "Calling the lazy category Table loader must reach a deferred Table graph.");
        const deferredRawBytes = deferredFiles.reduce((total, file) => total + statSync(file).size, 0);
        const deferredGzipBytes = deferredFiles.reduce((total, file) => total + gzipSync(readFileSync(file)).length, 0);
        measuredGzipKiB.set("deferred:lazy-category-table:table", deferredGzipBytes / 1024);
        console.log(`  Lazy category Table deferred graph: ${deferredFiles.length} files, ${format(deferredRawBytes)} raw / ${format(deferredGzipBytes)} gzip`);
        console.log("  Lazy category build-graph check passed: the facade has no static category/component imports and Table is deferred.");
    }
    if (name === "Lazy FileApplication icon") {
        const iconScenario = manifest.scenarios.find((scenario) => scenario.id === focusedId);
        const initialFiles = getInitialAssets(iconScenario);
        assert.ok(
            !initialFiles.some((file) => basename(file).startsWith("fileApplication-")),
            "FileApplication icon implementation must stay out of the initial consumer graph.",
        );
        const deferredFiles = getDeferredAssets(iconScenario, "fileApplication", false);
        assert.ok(deferredFiles.length > 0, "Loading FileApplication from the lazy icon facade must reach a deferred graph.");
        assert.ok(
            deferredFiles.some((file) => basename(file).startsWith("fileApplication-")),
            "The FileApplication request must include its own icon definition chunk.",
        );
        assert.ok(
            !deferredFiles.some((file) => basename(file).startsWith("fileReload-")),
            "The FileApplication request must not include the unrelated FileReload icon definition.",
        );
        const deferredRawBytes = deferredFiles.reduce((total, file) => total + statSync(file).size, 0);
        const deferredGzipBytes = deferredFiles.reduce((total, file) => total + gzipSync(readFileSync(file)).length, 0);
        measuredGzipKiB.set("deferred:lazy-icons-on-demand:file-application", deferredGzipBytes / 1024);
        console.log("  FileApplication icon request graph: " + deferredFiles.length + " files, " + format(deferredRawBytes) + " raw / " + format(deferredGzipBytes) + " gzip");
        console.log("  Lazy icon consumer build-graph check passed: its definition is deferred and unrelated FileReload stays unloaded.");
    }
    if (name === "JsonTree") {
        const treeScenario = manifest.scenarios.find((scenario) => scenario.id === focusedId);
        const initialFiles = getInitialAssets(treeScenario);
        const initialText = initialFiles.map((file) => readFileSync(file, "utf8")).join("\n");
        assert.ok(
            !/\bInputSimpleTypes\s*:/.test(initialText),
            "JsonTree must keep the optional search control out of its initial JS graph.",
        );
        assert.ok(
            !/\bMenuMoreOrientation\s*:/.test(initialText),
            "JsonTree must keep the optional toolbar menu out of its initial JS graph.",
        );
        const searchFiles = getDeferredAssets(treeScenario, "InputSimpleTypes", true);
        const menuFiles = getDeferredAssets(treeScenario, "MenuMoreOrientation", true);
        assert.ok(searchFiles.length > 0, "JsonTree toolbar loading must include the deferred search control.");
        assert.ok(menuFiles.length > 0, "JsonTree toolbar loading must include the deferred menu control.");
        assert.ok(
            searchFiles.some((file) => /\bInputSimpleTypes\b/.test(readFileSync(file, "utf8"))),
            "JsonTree's deferred search graph must contain the InputSimple implementation.",
        );
        assert.ok(
            menuFiles.some((file) => /\bMenuMoreOrientation\b/.test(readFileSync(file, "utf8"))),
            "JsonTree's deferred menu graph must contain the MenuMore implementation.",
        );
        const toolbarFiles = [...new Set([...searchFiles, ...menuFiles])];
        const toolbarRawBytes = toolbarFiles.reduce((total, file) => total + statSync(file).size, 0);
        const toolbarGzipBytes = toolbarFiles.reduce((total, file) => total + gzipSync(readFileSync(file)).length, 0);
        measuredGzipKiB.set("deferred:json-tree-focused:toolbar", toolbarGzipBytes / 1024);
        console.log(`  JsonTree toolbar on-demand graph: ${toolbarFiles.length} files, ${format(toolbarRawBytes)} raw / ${format(toolbarGzipBytes)} gzip`);
        console.log("  JsonTree build-graph check passed: optional toolbar controls stay out of initial JS and load on demand.");
    }
    if (name === "InputListSelector") {
        const selectorScenario = manifest.scenarios.find((scenario) => scenario.id === focusedId);
        const initialNames = getInitialAssets(selectorScenario).map((file) => basename(file));
        assert.ok(
            !initialNames.some((file) => file.startsWith("OptionsRuntime-")),
            "InputListSelector must keep its checkbox option runtime outside the initial JS graph.",
        );
        const optionFiles = getDeferredAssets(selectorScenario, "OptionsRuntime");
        assert.ok(
            optionFiles.some((file) => basename(file).startsWith("OptionsRuntime-")),
            "Opening InputListSelector must load its deferred checkbox option runtime.",
        );
        const optionRawBytes = optionFiles.reduce((total, file) => total + statSync(file).size, 0);
        const optionGzipBytes = optionFiles.reduce((total, file) => total + gzipSync(readFileSync(file)).length, 0);
        measuredGzipKiB.set("deferred:input-list-selector-focused:options", optionGzipBytes / 1024);
        console.log(`  Checkbox options on-demand graph: ${optionFiles.length} files, ${format(optionRawBytes)} raw / ${format(optionGzipBytes)} gzip`);
        const labelFiles = getDeferredAssets(selectorScenario, "componentLabel", true);
        assert.ok(labelFiles.length > 0, "InputListSelector label support must have a deferred runtime graph.");
        const labelRawBytes = labelFiles.reduce((total, file) => total + statSync(file).size, 0);
        const labelGzipBytes = labelFiles.reduce((total, file) => total + gzipSync(readFileSync(file)).length, 0);
        measuredGzipKiB.set("deferred:input-list-selector-focused:label", labelGzipBytes / 1024);
        console.log(`  Label on-demand graph: ${labelFiles.length} files, ${format(labelRawBytes)} raw / ${format(labelGzipBytes)} gzip`);
        console.log("  InputListSelector build-graph check passed: checkbox options stay out of initial JS and load on demand.");
    }
    if (name === "CustomForm") {
        const editScenario = manifest.scenarios.find((scenario) => scenario.id === focusedId);
        const allReachableFiles = getDeferredAssets(editScenario);
        const allReachableRawBytes = allReachableFiles.reduce((total, file) => total + statSync(file).size, 0);
        const allReachableGzipBytes = allReachableFiles.reduce((total, file) => total + gzipSync(readFileSync(file)).length, 0);
        console.log(`  CustomForm all-mode reachable chunks: ${allReachableFiles.length} files, ${format(allReachableRawBytes)} raw / ${format(allReachableGzipBytes)} gzip (capability inventory across interactions, not one request).`);
        const editorImport = getDynamicImportSpecifier(editScenario, "EditRuntime");
        const editorFiles = getDeferredAssets(editScenario, basename(editorImport), false);
        const layoutCreatorEditFiles = getDeferredAssetsFromFiles(
            editScenario,
            editorFiles,
            "ElementCreator settings components have not been loaded.",
            editorFiles,
            true,
        );
        const editorRequestFiles = [...new Set([...editorFiles, ...layoutCreatorEditFiles])];
        const editorRawBytes = editorRequestFiles.reduce((total, file) => total + statSync(file).size, 0);
        const editorGzipBytes = editorRequestFiles.reduce((total, file) => total + gzipSync(readFileSync(file)).length, 0);
        measuredGzipKiB.set("deferred:custom-form-focused:layout-creator", editorGzipBytes / 1024);
        assert.ok(
            layoutCreatorEditFiles.length > 0,
            "CustomForm EDIT must include the deferred ElementCreator edit runtime when measuring its active editor graph.",
        );
        const editInitialFiles = new Set(getInitialAssets(editScenario).map((file) => resolve(file)));
        const editInitialNames = [...editInitialFiles].map((file) => basename(file));
        for (const moduleName of ["ComponentForm", "ComponentCollapseLine", "ComponentInput", "ComponentInputSelectOption", "ComponentSelectCustomSimple", "ComponentButton", "ComponentLabel"]) {
            assert.ok(
                !editInitialNames.some((file) => file.startsWith(`${moduleName}-`)),
                `CustomForm EDIT must not include optional ${moduleName} code in its initial JS graph.`,
            );
        }
        const implementationFile = editorFiles.find((file) => readFileSync(file, "utf8").includes("ComponentLayoutCreator"));
        assert.ok(implementationFile, "CustomForm EDIT must keep the LayoutCreator implementation in an async chunk.");
        assert.ok(!editInitialFiles.has(resolve(implementationFile)), "CustomForm EDIT must not include LayoutCreator implementation in its initial JS graph.");
        console.log(`  CustomForm EDIT requested graph including LayoutCreator edit controls: ${editorRequestFiles.length} files, ${format(editorRawBytes)} raw / ${format(editorGzipBytes)} gzip`);
        console.log("  CustomForm EDIT build-graph check passed: LayoutCreator implementation stays outside the initial JS graph.");
    }
    if (name === "CustomForm RUN") {
        const runScenario = manifest.scenarios.find((scenario) => scenario.id === focusedId);
        const initialFiles = getInitialAssets(runScenario);
        const initialNames = initialFiles.map((file) => basename(file));
        for (const moduleName of ["ComponentLayoutCreator", "ComponentForm", "ComponentCollapseLine", "ComponentInput", "ComponentInputSelectOption", "ComponentSelectCustomSimple", "ComponentButton", "ComponentLabel", "ComponentInputDescription", "ComponentInputCheckBox", "ComponentInputRadioBox", "ComponentInputListSelector"]) {
            assert.ok(
                !initialNames.some((file) => file.startsWith(`${moduleName}-`)),
                `CustomForm RUN must not include optional ${moduleName} code in its initial JS graph.`,
            );
        }
        const runEntry = readFileSync(join(projectRoot, "src/custom-form-run-focused.ts"), "utf8");
        const configuredTypes = [...runEntry.matchAll(/\btype:\s*["'](INPUT|TEXTAREA|CHECKBOX|RADIO|SELECT)["']/g)]
            .map((match) => match[1]);
        assert.ok(configuredTypes.length > 0, "CustomForm RUN consumer fixture must declare at least one field type.");
        const runImport = getDynamicImportSpecifier(runScenario, "RunRuntime");
        const deferredFiles = new Set(getDeferredAssets(runScenario, basename(runImport), false));
        const optionalFieldModules = {
            TEXTAREA: "ComponentInputDescription",
            CHECKBOX: "ComponentInputCheckBox",
            RADIO: "ComponentInputRadioBox",
            SELECT: "ComponentInputListSelector",
        };
        for (const fieldType of new Set(configuredTypes)) {
            const runtimeKey = optionalFieldModules[fieldType];
            if (!runtimeKey) continue;
            const importSpecifier = getFieldLoaderImportSpecifier(runScenario, runtimeKey);
            const requestedFiles = getDeferredAssets(runScenario, basename(importSpecifier), false);
            assert.ok(requestedFiles.length > 0, `CustomForm RUN must have a deferred graph for configured ${fieldType} fields.`);
            requestedFiles.forEach((file) => deferredFiles.add(file));
        }
        const fieldFiles = [...deferredFiles];
        assert.ok(fieldFiles.length > 0, "CustomForm RUN must have a deferred base runtime graph.");
        const fieldRawBytes = fieldFiles.reduce((total, file) => total + statSync(file).size, 0);
        const fieldGzipBytes = fieldFiles.reduce((total, file) => total + gzipSync(readFileSync(file)).length, 0);
        measuredGzipKiB.set("deferred:custom-form-run-focused:field-controls", fieldGzipBytes / 1024);
        console.log(`  RUN requested graph for configured [${[...new Set(configuredTypes)].join(", ")}]: ${fieldFiles.length} files, ${format(fieldRawBytes)} raw / ${format(fieldGzipBytes)} gzip.`);
        console.log("  CustomForm RUN build-graph check passed: only the base runtime and configured field controls are included in the requested graph; LayoutCreator stays out of initial JS.");
    }
}

if (checkBudget) {
    const entries = [
        ...Object.entries(bundleBudget.initialGzipKiB).map(([id, limit]) => [`initial:${id}`, limit]),
        ...Object.entries(bundleBudget.deferredGzipKiB).map(([id, limit]) => [`deferred:${id}`, limit]),
    ];
    const failures = [];
    for (const [key, limit] of entries) {
        const measured = measuredGzipKiB.get(key);
        if (measured === undefined) {
            failures.push(`${key}: no measurement was produced`);
        } else if (measured > limit) {
            failures.push(`${key}: ${measured.toFixed(1)} KiB exceeds ${limit.toFixed(1)} KiB`);
        } else {
            console.log(`[bundle-budget] PASS ${key}: ${measured.toFixed(1)} / ${limit.toFixed(1)} KiB gzip`);
        }
    }
    if (failures.length) {
        console.error(`[bundle-budget] FAIL\n${failures.map((failure) => `  ${failure}`).join("\n")}`);
        process.exitCode = 1;
    } else {
        console.log(`[bundle-budget] all ${entries.length} gzip ceilings passed`);
    }
}
