import {defineConfig} from "vite";
import {resolve} from "node:path";
import base from "../vite.config";

// A focused production build; never overwrites package or application outputs.
export default defineConfig({
    root: resolve(__dirname, "../tests/browser/table-render"),
    resolve: base.resolve,
    build: {outDir: resolve(__dirname, "../.tmp/table-render-performance"), emptyOutDir: true},
    preview: {host: "127.0.0.1", port: 4187, strictPort: true},
});
