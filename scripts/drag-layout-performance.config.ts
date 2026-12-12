import {defineConfig} from "vite";
import {resolve} from "node:path";
import {readFileSync} from "node:fs";
import base from "../vite.config";

const baseline = process.env.R09_BASELINE === "1";
export default defineConfig({
    root: resolve(__dirname, "../tests/browser/drag-layout"),
    resolve: base.resolve,
    plugins: baseline ? [{
        name: "r09-baseline",
        load(id) {
            if (id.replaceAll("\\", "/").endsWith("/componentDraggableOrdersY/ComponentDraggableOrdersY.ts")) {
                const source = readFileSync(id, "utf8");
                const start = source.indexOf("    private pr_animateReorderPreview(");
                const end = source.indexOf("    private pr_handleUp(", start);
                if (start < 0 || end < 0) throw new Error("R09 FLIP method boundaries not found");
                const legacy = readFileSync(resolve(__dirname, "../tests/browser/drag-layout/baseline-flip.txt"), "utf8");
                return source.slice(0, start) + legacy + "\n" + source.slice(end);
            }
        },
    }] : [],
    build: {outDir: resolve(__dirname, baseline ? "../.tmp/drag-layout-baseline" : "../.tmp/drag-layout"), emptyOutDir: true},
    preview: {host: "127.0.0.1", port: baseline ? 4193 : 4194, strictPort: true},
});
