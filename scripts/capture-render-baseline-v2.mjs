import {execFileSync} from "node:child_process";
import {createHash} from "node:crypto";
import {cpSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync} from "node:fs";
import {resolve, relative, join} from "node:path";
import {cpus, platform, release} from "node:os";

const root = resolve(import.meta.dirname, "..");
const name = process.argv[2];
if (!name || !/^[a-zA-Z0-9_-]+$/.test(name)) throw new Error("Usage: node scripts/capture-render-baseline-v2.mjs <unique-run-name>");
const destination = join(root, ".tmp", "render-baseline-v2-runs", name);
if (existsSync(destination)) throw new Error("Snapshot already exists; choose another run name");
mkdirSync(destination, {recursive: true});
const git = (...args) => execFileSync("git", args, {cwd: root, maxBuffer: 32 * 1024 * 1024});
writeFileSync(join(destination, "workspace.patch"), git("diff", "--binary", "HEAD"));
writeFileSync(join(destination, "status.txt"), git("status", "--short", "--untracked-files=all"));
const entries = ["src", "scripts", "tests/browser", "package.json", "package-lock.json", ...readdirSync(root).filter(file => /^(vite|vitest|tsconfig).*\.(ts|json|mjs)$/.test(file))];
const files = [];
function capture(path) {
    const absolute = join(root, path);
    for (const entry of readdirSync(absolute, {withFileTypes: true})) {
        const child = join(path, entry.name);
        if (entry.isDirectory()) capture(child);
        else if (entry.isFile()) files.push(child);
    }
}
for (const entry of entries) {
    cpSync(join(root, entry), join(destination, "snapshot", entry), {recursive: true});
    if (["src", "scripts", "tests/browser"].includes(entry)) capture(entry);
    else files.push(entry);
}
const manifest = {
    createdAt: new Date().toISOString(), commit: git("rev-parse", "HEAD").toString().trim(),
    node: process.version, os: `${platform()} ${release()}`, cpu: cpus()[0]?.model, logicalProcessors: cpus().length,
    scope: "All src, scripts, browser harnesses, package/lock and root Vite/Vitest/TypeScript configs; node_modules and .tmp excluded. Restore into an isolated directory, then npm ci. workspace.patch/status preserve other tracked/untracked inventory, not contents of unrelated untracked files.",
    files: files.sort().map(file => ({path: file.replaceAll("\\", "/"), sha256: createHash("sha256").update(readFileSync(join(destination, "snapshot", file))).digest("hex")})),
};
writeFileSync(join(destination, "manifest.json"), JSON.stringify(manifest, null, 2));
console.log(JSON.stringify({destination: relative(root, destination), commit: manifest.commit, files: files.length, cpu: manifest.cpu}));
