import {copyFileSync, cpSync, existsSync, mkdirSync, readFileSync, writeFileSync} from "node:fs";
import {dirname, join, resolve} from "node:path";
import {build} from "esbuild";
import {fileURLToPath} from "node:url";
import {buildMcpSourceSnapshot} from "./mcp-source-snapshot.mjs";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const packageRoot = join(projectRoot, "dist/package");
const mcpRoot = join(packageRoot, "mcp");
const assetsRoot = join(mcpRoot, "assets");
const packageJson = JSON.parse(readFileSync(join(projectRoot, "package.json"), "utf8"));

if (!existsSync(join(projectRoot, "src/consumer/ui/manifest.json"))) {
    throw new Error("Build the lazy component manifest before packaging MCP assets.");
}
if (!existsSync(join(projectRoot, "src/consumer/icons/manifest.json"))) {
    throw new Error("Build the lazy icon manifest before packaging MCP assets.");
}

mkdirSync(mcpRoot, {recursive: true});
mkdirSync(assetsRoot, {recursive: true});

cpSync(join(projectRoot, "docs/consumers"), join(assetsRoot, "docs/consumers"), {recursive: true, force: true});
mkdirSync(join(assetsRoot, "docs/mcp"), {recursive: true});
for (const file of ["README.md", "component-discovery.md", "consumer-discovery.md", "consumer-documents.json", "consumer-documents.schema.json", "component-manifest.schema.json", "icon-manifest.schema.json", "source-manifest.schema.json"]) {
    copyFileSync(join(projectRoot, "docs/mcp", file), join(assetsRoot, "docs/mcp", file));
}

const consumerManifest = JSON.parse(readFileSync(join(projectRoot, "docs/mcp/consumer-documents.json"), "utf8"));
for (const source of consumerManifest.discoverySources) {
    const sourcePath = join(projectRoot, source.manifestPath);
    const targetPath = join(assetsRoot, source.manifestPath);
    mkdirSync(dirname(targetPath), {recursive: true});
    const manifest = JSON.parse(readFileSync(sourcePath, "utf8"));
    if (source.id === "components") {
        for (const component of manifest.components ?? []) delete component.sourceFiles;
    }
    writeFileSync(targetPath, `${JSON.stringify(manifest, null, 2)}\n`);
}

const sourceManifest = buildMcpSourceSnapshot({
    projectRoot,
    assetsRoot,
    packageVersion: packageJson.version,
});

const noticeEntries = [
    ["@modelcontextprotocol/server", "Apache-2.0"],
    ["@modelcontextprotocol/core", "Apache-2.0"],
    ["zod", "MIT"],
];
const notices = noticeEntries.map(([name, license]) => {
    const packageDirectory = join(projectRoot, "node_modules", name);
    const dependency = JSON.parse(readFileSync(join(packageDirectory, "package.json"), "utf8"));
    const licensePath = join(packageDirectory, "LICENSE");
    if (!existsSync(licensePath)) throw new Error(`Missing license file for bundled dependency ${name}.`);
    return `## ${name}@${dependency.version} (${license})\n\n${readFileSync(licensePath, "utf8").trim()}`;
}).join("\n\n");
writeFileSync(join(mcpRoot, "THIRD_PARTY_NOTICES.md"), `# Third-party notices\n\nThe MCP command bundles these dependencies:\n\n${notices}\n`);

await build({
    entryPoints: [join(projectRoot, "src/consumer/mcp/cli.mjs")],
    outfile: join(mcpRoot, "cli.mjs"),
    bundle: true,
    platform: "node",
    target: "node20",
    format: "esm",
    banner: {js: "#!/usr/bin/env node"},
    define: {"__COMPONENT_MANAGER_VERSION__": JSON.stringify(packageJson.version)},
    logLevel: "warning",
});

const sourceItems = Object.values(sourceManifest.categories).reduce((total, items) => total + items.length, 0);
const sourceFiles = Object.values(sourceManifest.categories).flat().reduce((total, item) => total + item.files.length, 0);
console.log(`[mcp-package] bundled read-only stdio server, ${consumerManifest.documents.length} consumer guides, ${sourceItems} source items, and ${sourceFiles} source files into dist/package/mcp.`);
