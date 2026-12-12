import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {spawnSync} from "node:child_process";
import {existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync} from "node:fs";
import {tmpdir} from "node:os";
import {dirname, join, resolve, sep} from "node:path";
import {fileURLToPath, pathToFileURL} from "node:url";
import {Client} from "@modelcontextprotocol/client";
import {StdioClientTransport} from "@modelcontextprotocol/client/stdio";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const temporaryRoot = mkdtempSync(join(tmpdir(), "component-manager-consumer-"));
const packageOutput = join(temporaryRoot, "package");
const consumerRoot = join(temporaryRoot, "consumer");
const installedPackage = join(consumerRoot, "node_modules", "component-manager");
const packageMetadata = JSON.parse(readFileSync(join(projectRoot, "package.json"), "utf8"));
const packageLock = JSON.parse(readFileSync(join(projectRoot, "package-lock.json"), "utf8"));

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
    assert.equal(packageMetadata.version, packageLock.packages[""]?.version, "package.json and package-lock.json versions must match");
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
    assert.ok(existsSync(join(installedPackage, packedManifest.exports["./bootstrap.css"])), "Bootstrap utility stylesheet export is missing from the tarball");
    assert.ok(existsSync(join(installedPackage, packedManifest.exports["."].types)), "root declaration export is missing from the tarball");
    assert.ok(existsSync(join(installedPackage, packedManifest.exports["./consumer"].types)), "consumer declaration export is missing from the tarball");
    assert.ok(existsSync(join(installedPackage, packedManifest.exports["./consumer"].import)), "consumer JavaScript export is missing from the tarball");
    assert.ok(existsSync(join(installedPackage, packedManifest.exports["./util"].types)), "consumer util declaration export is missing from the tarball");
    assert.ok(existsSync(join(installedPackage, packedManifest.exports["./util"].import)), "consumer util JavaScript export is missing from the tarball");
    for (const removedPath of ["./button", "./progress-linear", "./json-tree", "./components/*"]) {
        assert.ok(!(removedPath in packedManifest.exports), `removed focused export ${removedPath} is still present`);
    }
    assert.ok(existsSync(join(installedPackage, packedManifest.exports["./lazy"].types)), "lazy declaration export is missing from the tarball");
    assert.ok(existsSync(join(installedPackage, packedManifest.exports["./lazy/framework"].types)), "lazy Framework declaration export is missing from the tarball");
    assert.ok(existsSync(join(installedPackage, packedManifest.exports["./lazy/icons"].types)), "lazy icon declaration export is missing from the tarball");
    assert.ok(existsSync(join(installedPackage, packedManifest.exports["./lazy/manifest.json"])), "lazy component manifest is missing from the tarball");
    assert.ok(existsSync(join(installedPackage, packedManifest.exports["./lazy/manifest.schema.json"])), "lazy manifest schema is missing from the tarball");
    assert.ok(existsSync(join(installedPackage, packedManifest.exports["./icons/manifest.json"])), "icon discovery manifest is missing from the tarball");
    assert.ok(existsSync(join(installedPackage, packedManifest.exports["./icons/manifest.schema.json"])), "icon discovery schema is missing from the tarball");
    assert.ok(packedManifest.bin?.["component-manager-mcp"], "MCP CLI command is missing from package metadata");
    const mcpCli = join(installedPackage, packedManifest.bin["component-manager-mcp"]);
    assert.ok(existsSync(mcpCli), "MCP CLI is missing from the tarball");
    for (const guide of ["README.md", "component-discovery.md", "consumer-discovery.md"]) {
        assert.ok(existsSync(join(installedPackage, "dist/package/mcp/assets/docs/mcp", guide)), `Linked MCP contract guide ${guide} is missing from the tarball`);
    }

    const mcpClient = new Client({name: "component-manager-packed-smoke", version: "1.0.0"});
    try {
        await mcpClient.connect(new StdioClientTransport({command: process.execPath, args: [mcpCli]}));
        const {tools} = await mcpClient.listTools();
        const toolNames = new Set(tools.map(({name}) => name));
        for (const name of ["search_consumer_docs", "read_consumer_doc", "search_components", "get_component", "search_icons", "search_sources", "read_source"]) {
            assert.ok(toolNames.has(name), `MCP tool ${name} is missing from the packed server`);
        }

        const docSearch = await mcpClient.callTool({name: "search_consumer_docs", arguments: {query: "componentInputGroup"}});
        const docSearchText = docSearch.content.find(({type}) => type === "text")?.text ?? "[]";
        const matchingDocs = JSON.parse(docSearchText);
        assert.ok(matchingDocs.some(({id}) => id.includes("input-group")), "MCP docs search did not find the InputGroup consumer guide");
        const inputGroupDoc = matchingDocs.find(({id}) => id.includes("input-group"));
        const readDoc = await mcpClient.callTool({name: "read_consumer_doc", arguments: {id: inputGroupDoc.id}});
        assert.match(readDoc.content.find(({type}) => type === "text")?.text ?? "", /componentInputGroup/);

        const fullTextSearch = await mcpClient.callTool({name: "search_consumer_docs", arguments: {
            query: "prop_customFormStepper finalize", kind: "component-guide",
        }});
        const fullTextDocs = JSON.parse(fullTextSearch.content.find(({type}) => type === "text")?.text ?? "[]");
        assert.ok(fullTextDocs.some(({id}) => id === "consumer.components.fetch.form.custom-form"), "MCP must discover APIs documented in guide bodies");
        assert.ok(fullTextDocs.every(({kind}) => kind === "component-guide"), "Full-text search must preserve kind filtering");

        const batchSearch = await mcpClient.callTool({name: "search_consumer_docs", arguments: {query: "Observable.App.batch"}});
        const batchDocs = JSON.parse(batchSearch.content.find(({type}) => type === "text")?.text ?? "[]");
        assert.ok(batchDocs.some(({id}) => id === "consumer.reactivity.readme"), "Packed MCP must discover the batch API guide");
        const performanceGuide = await mcpClient.readResource({uri: "component-manager://consumer-docs/consumer.render-performance"});
        assert.match(performanceGuide.contents[0]?.text ?? "", /InputPrice/);
        assert.match(performanceGuide.contents[0]?.text ?? "", /Observable\.App\.batch/);

        const componentSearch = await mcpClient.callTool({name: "search_components", arguments: {query: "componentInputGroup"}});
        const components = JSON.parse(componentSearch.content.find(({type}) => type === "text")?.text ?? "[]");
        assert.ok(components.length > 0, "MCP component search did not find componentInputGroup");
        const componentDetails = await mcpClient.callTool({name: "get_component", arguments: {component: components[0].slug}});
        const componentDetailsText = componentDetails.content.find(({type}) => type === "text")?.text ?? "{}";
        assert.match(componentDetailsText, /propsSchema/);
        assert.doesNotMatch(componentDetailsText, /sourceFiles/, "MCP component details must not expose source-tree paths");

        for (const component of ["componentTitleBar", "componentSelectionCard", "componentMessagePosition"]) {
            const guideSearch = await mcpClient.callTool({name: "search_consumer_docs", arguments: {
                query: component, kind: "component-guide",
            }});
            const guides = JSON.parse(guideSearch.content.find(({type}) => type === "text")?.text ?? "[]");
            assert.ok(guides.length > 0, `Packed MCP must discover the ${component} guide`);
            const details = await mcpClient.callTool({name: "get_component", arguments: {component}});
            assert.ok(!details.isError, `Packed MCP must resolve ${component}`);
            assert.match(details.content.find(({type}) => type === "text")?.text ?? "", /propsSchema/);
        }
        for (const query of ["prop_stepGroups prop_stepTypes", "WorkflowCondition", "prop_pageSize"]) {
            const result = await mcpClient.callTool({name: "search_consumer_docs", arguments: {query, kind: "component-guide"}});
            const guides = JSON.parse(result.content.find(({type}) => type === "text")?.text ?? "[]");
            const expected = query === "prop_pageSize"
                ? "consumer.components.contents.table.table"
                : "consumer.components.contents.workflow.workflow";
            assert.ok(guides.some(({id}) => id === expected), `Packed MCP must discover ${query} in ${expected}`);
        }

        const iconSearch = await mcpClient.callTool({name: "search_icons", arguments: {query: "fileSearch"}});
        assert.match(iconSearch.content.find(({type}) => type === "text")?.text ?? "[]", /fileSearch/);
        const {resources} = await mcpClient.listResources();
        assert.ok(resources.some(({uri}) => uri === "component-manager://consumer-docs/consumer.index"), "consumer guide resources are not registered");
        const indexResource = await mcpClient.readResource({uri: "component-manager://discovery/consumer-documents"});
        assert.match(indexResource.contents[0]?.text ?? "", /consumer\.index/);
        const apiReference = await mcpClient.readResource({uri: "component-manager://consumer-docs/consumer.api-reference"});
        assert.match(apiReference.contents[0]?.text ?? "", /prop_customFormStepper/);

        const sourceDiscovery = await mcpClient.readResource({uri: "component-manager://discovery/source"});
        const sourceManifest = JSON.parse(sourceDiscovery.contents[0].text);
        assert.equal(sourceManifest.packageVersion, packageMetadata.version);
        for (const items of Object.values(sourceManifest.categories)) {
            for (const item of items) {
                for (const file of item.files) {
                    const bytes = readFileSync(join(installedPackage, "dist/package/mcp/assets", file.path));
                    assert.equal(bytes.byteLength, file.bytes, `Source byte count differs for ${file.uri}`);
                    assert.equal(`sha256:${createHash("sha256").update(bytes).digest("hex")}`, file.hash, `Source hash differs for ${file.uri}`);
                }
            }
        }
        const sourceSearch = await mcpClient.callTool({name: "search_sources", arguments: {query: "componentCustomForm", category: "components"}});
        const sourceResults = JSON.parse(sourceSearch.content.find(({type}) => type === "text")?.text ?? "[]");
        assert.ok(sourceResults.length > 0 && sourceResults.every(({category}) => category === "components"));
        const sourceEntry = sourceResults[0];
        const sourceRead = await mcpClient.callTool({name: "read_source", arguments: {category: sourceEntry.category, item: sourceEntry.item.id, file: sourceEntry.file.id}});
        assert.ok(!sourceRead.isError);
        const sourceData = JSON.parse(sourceRead.content.find(({type}) => type === "text").text);
        assert.equal(sourceData.packageVersion, packageMetadata.version);
        const sourceResource = await mcpClient.readResource({uri: sourceEntry.file.uri});
        assert.equal(sourceResource.contents[0].text, sourceData.content);
        const missingSource = await mcpClient.callTool({name: "read_source", arguments: {category: "components", item: "missing-component", file: "main"}});
        assert.equal(missingSource.isError, true);
    } finally {
        await mcpClient.close();
    }

    mkdirSync(join(consumerRoot, "src"), {recursive: true});
    writeFileSync(join(consumerRoot, "package.json"), JSON.stringify({name: "packed-consumer-smoke", private: true, type: "module"}, null, 2));
    writeFileSync(join(consumerRoot, "index.html"), '<!doctype html><html><head><meta charset="UTF-8"></head><body><main id="app"></main><script type="module" src="/src/main.ts"></script></body></html>');
    writeFileSync(join(consumerRoot, "vite.config.mjs"), 'export default {build: {outDir: "dist", emptyOutDir: true}};');
    writeFileSync(join(consumerRoot, "src/vite-env.d.ts"), 'declare module "*.css";');
    writeFileSync(join(consumerRoot, "src/main.ts"), [
        'import {Framework} from "component-manager";',
        'import {Consumer, RequestMethod, type RequestState} from "component-manager/consumer";',
        'import {Consts, OptionsStd, Styles} from "component-manager/util";',
        'import {loadComponent} from "component-manager/lazy";',
        'import {Framework as LazyFramework} from "component-manager/lazy/framework";',
        'import {Framework as LazyIcons} from "component-manager/lazy/icons";',
        'import "component-manager/bootstrap.css";',
        'import "component-manager/styles.css";',
        'async function mountComponents() {',
        '  const mount = document.querySelector("#app");',
        '  if (!mount || !Framework) throw new Error("The package root export did not load.");',
        '  const app = Consumer.create({id: "packed-consumer-app"});',
        '  const batchValue: number = Framework.Observable.App.batch(() => 42);',
        '  if (batchValue !== 42) throw new Error("Batch return type or value differs.");',
        '  const borderWidth = Styles.Css_BorderWidth(Consts.Sizes.M);',
        '  const spacing = Styles.Css_SizeUnit(12, Consts.Units.PEXEL);',
        '  const styleGroupBorder = OptionsStd.Group.Border.Key;',
        '  if (!borderWidth || !spacing || !styleGroupBorder) throw new Error("The consumer util exports did not resolve.");',
        '  const compactMode = app.config.state({name: "compactMode", default: false});',
        '  compactMode.set(true); app.config.Settings.SizeName.set(app.config.Sizes.L);',
        '  const sampleRequestState: RequestState = {state: null, status: true, messages: [], data: {}, source: null, sourceAddress: null, reference: {source: "packed-consumer-app", method: RequestMethod.INTERNAL, respondedAt: new Date()}};',
        '  const appKeys = app.language.defineKeys("ui", {category: "categories.test"});',
        '  app.controllers.registerCategories({namespace: "test", categories: [{id: "root", titleKey: appKeys.category}]});',
        '  app.pages.registerLayout({id: "empty", render: () => ({component: document.createElement("main")})});',
        '  app.pages.register({id: "home", path: "/consumer-home", layout: "empty", slots: {}});',
        '  app.dispose();',
        '  const rootButton = Framework.UI.Category.UI.Simples.Button({prop_btnTitle: "Framework package entry"});',
        '  const [TableBySlug, TableByCategory, InputListSelector] = await Promise.all([loadComponent("table"), LazyFramework.UI.Category.UI.Contents.Table.load(), loadComponent("input-list-selector")]);',
        '  if (!Object.is(TableBySlug, TableByCategory)) throw new Error("Slug and category loaders returned different Table factories.");',
        '  const lazyTable = TableByCategory({prop_header: [{id: "name", content: "Name"}], prop_order: ["name"], prop_data: [{name: "Lazy category package entry"}]});',
        '  const directTable = await LazyFramework.UI.Category.UI.Contents.Table.load({prop_header: [{id: "name", content: "Name"}], prop_order: ["name"], prop_data: [{name: "Direct lazy load package entry"}]});',
        '  const iconOnlySelector = InputListSelector({prop_icon: null, prop_columns: [{id: "name", title: "Name", selected: true}]});',
        '  iconOnlySelector.set("prop_icon", await LazyIcons.Icons.InputSelectColumn.load());',
        '  const directSubpathSelector = InputListSelector({prop_icon: null, prop_columns: [{id: "name", title: "Name", selected: true}]});',
        '  const {Definition: directSubpathIcon} = await import("component-manager/icons/inputSelectColumn");',
        '  directSubpathSelector.set("prop_icon", directSubpathIcon);',
        '  const fileApplication = await LazyFramework.Icons.FileApplication.load();',
        '  const Button = await loadComponent("button");',
        '  const lazyIconButton = Button({prop_btnTitle: "Lazy icon package entry", prop_btnIcon: fileApplication});',
        '  const languageIcon = await LazyIcons.Icons.ProgrammingLanguage.TypeScript.load();',
        '  if (!languageIcon.render) throw new Error("The lazy programming-language icon did not resolve.");',
        '  mount.append(rootButton.getElement(), lazyTable.getElement(), directTable.getElement(), lazyIconButton.getElement(), iconOnlySelector.getElement(), directSubpathSelector.getElement());',
        '  lazyTable.dispose(); directTable.dispose();',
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
    const bundledJavaScript = jsFiles.map((file) => readFileSync(file, "utf8")).join("\n");
    for (const marker of ["Framework package entry", "Lazy category package entry", "Direct lazy load package entry", "Lazy icon package entry"]) {
        assert.ok(bundledJavaScript.includes(marker), `consumer output does not include the ${marker} scenario`);
    }

    const runtimeSmokeFile = join(consumerRoot, "runtime-smoke.mjs");
    const jsdomEntry = pathToFileURL(join(projectRoot, "node_modules/jsdom/lib/api.js")).href;
    writeFileSync(runtimeSmokeFile, [
        'import assert from "node:assert/strict";',
        `const {JSDOM} = await import(${JSON.stringify(jsdomEntry)});`,
        'const dom = new JSDOM("<!doctype html><html><body><main id=app></main></body></html>", {url: "http://127.0.0.1/", pretendToBeVisual: true});',
        'Object.assign(globalThis, {window: dom.window, document: dom.window.document, HTMLElement: dom.window.HTMLElement, Element: dom.window.Element, Node: dom.window.Node, Event: dom.window.Event, CustomEvent: dom.window.CustomEvent, MutationObserver: dom.window.MutationObserver, customElements: dom.window.customElements, getComputedStyle: dom.window.getComputedStyle.bind(dom.window), requestAnimationFrame: dom.window.requestAnimationFrame.bind(dom.window), cancelAnimationFrame: dom.window.cancelAnimationFrame.bind(dom.window)});',
        'const mount = document.querySelector("#app");',
        'const {Framework: RootFramework} = await import("component-manager");',
        'const {Observable, Reactive} = RootFramework;',
        'const renderScope = new Observable.Scope();',
        'const first = new Observable.App(1), second = new Observable.App(2);',
        'let computations = 0;',
        'const sum = Observable.App.computed((a, b) => { computations++; return a + b; }, [first, second], renderScope);',
        'const label = Reactive.App.span({children: sum}); mount.append(label.getElement());',
        'const textNode = label.getElement().childNodes[1];',
        'Observable.App.batch(() => { first.set(3); second.set(4); assert.equal(sum.get(), 3); });',
        'assert.equal(sum.get(), 7); assert.equal(computations, 2);',
        'assert.equal(label.getElement().childNodes[1], textNode); assert.equal(textNode.nodeValue, "7");',
        'renderScope.dispose(); label.remove();',
        'const {Consumer} = await import("component-manager/consumer");',
        'const {Consts: UtilConsts, Styles: UtilStyles, OptionsStd: UtilOptionsStd} = await import("component-manager/util");',
        'assert.equal(UtilStyles.Css_BorderWidth(UtilConsts.Sizes.M), "var(--borderWidthMedium)");',
        'assert.equal(UtilStyles.Css_SizeUnit(12, UtilConsts.Units.PEXEL), "12px");',
        'assert.equal(typeof UtilOptionsStd.Group.Border.Key, "string");',
        'const app = Consumer.create({id: "packed-runtime-consumer"});',
        'const originalConfigSize = app.config.Settings.SizeName.get();',
        'const packedConfigState = app.config.state({name: "compactMode", default: false});',
        'packedConfigState.set(true); app.config.Settings.SizeName.set(app.config.Sizes.XL);',
        'assert.equal(RootFramework.Config.Settings.SizeName.get(), app.config.Sizes.XL, "Consumer config changes must reach the separately bundled root Framework entry.");',
        'assert.equal(packedConfigState.get(), true);',
        'app.config.Settings.SizeName.set(originalConfigSize);',
        'const sharedLanguageKey = app.language.defineKeys("runtime", {greeting: "greeting"});',
        'app.language.registerLocale(app.language.Locale.EN_US); app.language.registerLocale(app.language.Locale.FA_IR);',
        'app.language.registerPacks([{id: "runtime-en", locale: app.language.Locale.EN_US, entries: [[sharedLanguageKey.greeting, "Hello from consumer"]]}, {id: "runtime-fa", locale: app.language.Locale.FA_IR, entries: [[sharedLanguageKey.greeting, "سلام از مصرف‌کننده"]]}]);',
        'app.language.setLocale(app.language.Locale.FA_IR);',
        'assert.equal(RootFramework.Lang.t(sharedLanguageKey.greeting), "سلام از مصرف‌کننده", "Consumer translations must be visible from the separately bundled root Framework entry.");',
        'RootFramework.Lang.setLocale(RootFramework.Lang.Locale.EN_US);',
        'assert.equal(app.language.t(sharedLanguageKey.greeting), "Hello from consumer", "Root locale changes must be visible from the separately bundled Consumer entry.");',
        'const key = app.language.defineKeys("runtime", {category: "categories.runtime"});',
        'app.controllers.registerCategories({namespace: "runtime", categories: [{id: "root", titleKey: key.category}]});',
        'app.pages.registerLayout({id: "empty", render: () => ({component: document.createElement("main")})});',
        'app.pages.register({id: "home", path: "/runtime-home", layout: "empty", slots: {}});',
        'app.dispose();',
        'const legacyApp = RootFramework.Consumer.create({id: "packed-runtime-legacy"}); legacyApp.dispose();',
        'const [{loadComponent}, {Framework: LazyFramework}] = await Promise.all([import("component-manager/lazy"), import("component-manager/lazy/framework")]);',
        'const eventApp = Consumer.create({id: "packed-runtime-workflow"});',
        'const eventRoot = eventApp.events.step({});',
        'const LazyInput = await loadComponent("input");',
        'const eventInput = eventApp.events.run(() => LazyInput({prop_name: "packed-event-input", prop_workflowChildName: "input"}));',
        'const inputWorkflow = eventInput.getComponentWorkflow();',
        'assert.equal(inputWorkflow.getEventDispatcher(), eventRoot.getEventDispatcher(), "Consumer.events.run must scope workflow steps created by a separately bundled lazy component.");',
        'eventApp.events.attach(eventRoot, "input", inputWorkflow);',
        'const inputChange = eventApp.events.getChild(inputWorkflow, "inputChange");',
        'assert.ok(inputChange, "The lazy Input workflow should expose its inputChange step to the consumer runtime.");',
        'eventApp.events.registerHandler(inputChange, () => ({value: "packed-event-ok"}));',
        'const inputResponse = eventApp.events.request(eventApp.events.requestMap([[inputChange, {}]]), eventRoot).get(inputChange);',
        'assert.deepEqual(inputResponse?.value, {value: "packed-event-ok"}, "Consumer event requests should reach handlers registered on lazy component workflow steps.");',
        'eventInput.dispose(); eventApp.dispose();',
        'const rootButton = RootFramework.UI.Category.UI.Simples.Button({prop_btnTitle: "Packed root runtime"});',
        'const lazyButtonFactory = await loadComponent("button");',
        'const lazyButton = lazyButtonFactory({prop_btnTitle: "Packed lazy runtime"});',
        'mount.append(rootButton.getElement(), lazyButton.getElement());',
        'assert.match(mount.textContent, /Packed root runtime/);',
        'assert.match(mount.textContent, /Packed lazy runtime/);',
        'const [TableBySlug, TableByCategory] = await Promise.all([loadComponent("table"), LazyFramework.UI.Category.UI.Contents.Table.load()]);',
        'assert.equal(TableBySlug, TableByCategory);',
        'const table = TableByCategory({prop_header: [{id: "name", content: "Name"}], prop_order: ["name"], prop_data: [{name: "Packed lazy runtime"}]});',
        'const directTable = await LazyFramework.UI.Category.UI.Contents.Table.load({prop_header: [{id: "name", content: "Name"}], prop_order: ["name"], prop_data: [{name: "Packed direct lazy runtime"}]});',
        'mount.append(table.getElement());',
        'assert.match(mount.textContent, /Packed lazy runtime/);',
        'mount.append(directTable.getElement());',
        'assert.match(mount.textContent, /Packed direct lazy runtime/);',
        'const icon = await LazyFramework.Icons.FileApplication.load();',
        'assert.equal(typeof icon.render, "function");',
        'assert.equal(icon.ariaLabel, "File Application");',
        'const {Framework: LazyIcons} = await import("component-manager/lazy/icons");',
        'const InputListSelector = await loadComponent("input-list-selector");',
        'const selector = InputListSelector({prop_labelTitle: "Choose columns", prop_labelShow: true, prop_icon: null, prop_columns: [{id: "name", title: "Name", selected: true}]});',
        'assert.equal(selector.getElement().querySelector("component-icon svg"), null);',
        'mount.append(selector.getElement());',
        'const inputSelectColumn = await LazyIcons.Icons.InputSelectColumn.load();',
        'selector.set("prop_icon", inputSelectColumn);',
        'for (let attempt = 0; attempt < 200 && !selector.getElement().querySelector("component-icon svg"); attempt++) await new Promise((resolve) => setTimeout(resolve, 5));',
        'const selectorIconSvg = selector.getElement().querySelector("component-icon svg");',
        'assert.ok(selectorIconSvg, "The packed lazy icon-only entry should render InputSelectColumn on the lazily loaded selector.");',
        'assert.equal(selectorIconSvg.getAttribute("viewBox"), "0 0 24 24");',
        'assert.match(selector.getElement().textContent, /name/i);',
        'const directSubpathSelector = InputListSelector({prop_labelTitle: "Choose columns", prop_labelShow: true, prop_icon: null, prop_columns: [{id: "name", title: "Name", selected: true}]});',
        'assert.equal(directSubpathSelector.getElement().querySelector("component-icon svg"), null);',
        'mount.append(directSubpathSelector.getElement());',
        'const {Definition: directSubpathIcon} = await import("component-manager/icons/inputSelectColumn");',
        'directSubpathSelector.set("prop_icon", directSubpathIcon);',
        'for (let attempt = 0; attempt < 200 && !directSubpathSelector.getElement().querySelector("component-icon svg"); attempt++) await new Promise((resolve) => setTimeout(resolve, 5));',
        'const directSubpathSvg = directSubpathSelector.getElement().querySelector("component-icon svg");',
        'assert.ok(directSubpathSvg, "The public direct icon subpath should render InputSelectColumn after dynamic import.");',
        'assert.equal(directSubpathSvg.getAttribute("viewBox"), "0 0 24 24");',
        'assert.match(directSubpathSelector.getElement().textContent, /name/i);',
        'rootButton.dispose(); lazyButton.dispose(); table.dispose(); directTable.dispose(); selector.dispose();',
        'directSubpathSelector.dispose();',
        'dom.window.close();',
        'console.log("[package-smoke] packed root, lazy category/slug components, and lazy icon loading render and dispose passed");',
    ].join("\n"));
    run(process.execPath, [runtimeSmokeFile], consumerRoot, "packed consumer runtime smoke");

    console.log(`[package-smoke] ${packageMetadata.name}@${packageMetadata.version} packed (${packResult.size} bytes); root, consumer, lazy component/icon APIs, MCP stdio tools/resources, build output, and runtime passed`);
} finally {
    const temporaryPrefix = resolve(tmpdir()) + sep;
    const absoluteTemporaryRoot = resolve(temporaryRoot);
    if (absoluteTemporaryRoot.startsWith(temporaryPrefix)) {
        rmSync(absoluteTemporaryRoot, {recursive: true, force: true});
    }
}
