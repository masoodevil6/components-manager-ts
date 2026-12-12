import {defineConfig} from "vite";
import {resolve} from "node:path";
import base from "../vite.config";
import {execFileSync} from "node:child_process";
import {readFileSync} from "node:fs";

const baseline = process.env.R06_BASELINE === "1";

export default defineConfig({
    root: resolve(__dirname, "../tests/browser/interaction-state"),
    resolve: base.resolve,
    plugins: baseline ? [{
        name: "r06-baseline-renderer",
        load(id) {
            if (id.replace(/\\/g, "/").endsWith("/module_reactive/class/ClReactiveElement.ts")) {
                const original = execFileSync("git", ["show", "6ac1dfd6ad377f3bcd15d49499e6cc6fd7749ac8:src/framework/module_core/module_reactive/class/ClReactiveElement.ts"], {encoding: "utf8"});
                const current = readFileSync(id, "utf8");
                // Revert only interaction state allocation in memory; retain R04 and other workspace changes.
                const fields = /    (?:private _hoverState\?|hover:)[\s\S]*?(?=    constructor\()/;
                const listeners = /        (?:this\.hover = new CoreObservable|this\._trackInteraction\("hover")[\s\S]*?(?=        \/\/ Phase 7)/;
                const originalFields = original.match(fields)?.[0];
                const originalListeners = original.match(listeners)?.[0];
                if (!originalFields || !originalListeners || !fields.test(current) || !listeners.test(current)) {
                    throw new Error("R06 baseline renderer markers no longer match");
                }
                return current.replace(fields, () => originalFields).replace(listeners, () => originalListeners);
            }
        },
    }] : [],
    build: {outDir: resolve(__dirname, baseline ? "../.tmp/interaction-state-performance-baseline" : "../.tmp/interaction-state-performance"), emptyOutDir: true},
    preview: {host: "127.0.0.1", port: baseline ? 4190 : 4189, strictPort: true},
});
