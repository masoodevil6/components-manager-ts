import {dirname, join, resolve} from "node:path";
import {fileURLToPath} from "node:url";
import {mkdirSync, readFileSync} from "node:fs";
import {buildMcpSourceSnapshot} from "./mcp-source-snapshot.mjs";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const packageRoot = join(projectRoot, "dist/package");
const assetsRoot = join(packageRoot, "mcp/assets");
const packageJson = JSON.parse(readFileSync(join(projectRoot, "package.json"), "utf8"));
mkdirSync(assetsRoot, {recursive: true});

const manifest = buildMcpSourceSnapshot({
    projectRoot,
    assetsRoot,
    packageVersion: packageJson.version,
});

const sourceItems = Object.values(manifest.categories).reduce((total, items) => total + items.length, 0);
const sourceFiles = Object.values(manifest.categories).flat().reduce((total, item) => total + item.files.length, 0);
console.log(`[mcp-source] generated ${sourceItems} source items and ${sourceFiles} files for ${Object.keys(manifest.categories).length} categories.`);
