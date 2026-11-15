import {spawn, spawnSync} from "node:child_process";
import {createRequire} from "node:module";
import {dirname, join, resolve} from "node:path";
import {fileURLToPath} from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const consumerRoot = join(root, "inside-project/consumer");
const require = createRequire(import.meta.url);
const vite = join(dirname(require.resolve("vite/package.json")), "bin", "vite.js");
const env = {...process.env, CONSUMER_PRODUCTION_PREVIEW: "1", CONSUMER_NO_CACHE: "1"};

const build = spawnSync(process.execPath, [vite, "build"], {cwd: consumerRoot, env, stdio: "inherit"});
if (build.error) throw build.error;
if (build.status !== 0) process.exit(build.status ?? 1);

console.log("[consumer-production] Serving the production build at /internal-projects/consumer-production/ on port 5182 with no-store responses.");
const server = spawn(process.execPath, [vite, "preview"], {cwd: consumerRoot, env, stdio: "inherit"});
let stopping = false;
const stop = (code = 0) => {
    if (stopping) return;
    stopping = true;
    if (server.pid && server.exitCode === null) {
        if (process.platform === "win32") spawnSync("taskkill", ["/pid", String(server.pid), "/t", "/f"], {stdio: "ignore"});
        else server.kill("SIGTERM");
    }
    process.exitCode = code;
};

server.on("error", (error) => {
    console.error("[consumer-production] Could not start Vite preview:", error.message);
    stop(1);
});
server.on("exit", (code, signal) => {
    if (!stopping) {
        console.error(`[consumer-production] Preview server stopped (${signal ?? code}).`);
        process.exitCode = code || 1;
    }
});
process.on("SIGINT", () => stop(0));
process.on("SIGTERM", () => stop(0));
