import {defineConfig} from "vite";
import {resolve} from "node:path";
import base from "../vite.config";

export default defineConfig({
    root: resolve(__dirname, "../tests/browser/render-baseline-v2"),
    resolve: base.resolve,
    build: {outDir: resolve(__dirname, "../.tmp/render-baseline-v2"), emptyOutDir: true},
    preview: {host: "127.0.0.1", port: 4195, strictPort: true},
});
