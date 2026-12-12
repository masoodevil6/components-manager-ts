import {defineConfig} from "vite";
import {resolve} from "node:path";
import base from "../vite.config";

export default defineConfig({
    root: resolve(__dirname, "../tests/browser/keyed-render"),
    resolve: base.resolve,
    build: {outDir: resolve(__dirname, "../.tmp/keyed-render-performance"), emptyOutDir: true},
    preview: {host: "127.0.0.1", port: 4192, strictPort: true},
});
