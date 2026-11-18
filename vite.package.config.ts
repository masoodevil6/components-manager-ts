import {defineConfig, mergeConfig} from "vite";
import {readFileSync} from "node:fs";
import {resolve} from "node:path";
import baseConfig from "./vite.config";

export default mergeConfig(baseConfig, defineConfig({
    build: {
        outDir: "dist/package",
        emptyOutDir: true,
        lib: {
            entry: {
                index: "src/index.ts",
                consumer: "src/consumer/index.ts",
            util: "src/consumer/util/index.ts",
            },
            formats: ["es"],
            fileName: (_format, entryName) => `${entryName}.mjs`,
        },
    },
    plugins: [{
        name: "component-manager-bootstrap-styles",
        generateBundle() {
            this.emitFile({
                type: "asset",
                fileName: "bootstrap.css",
                source: readFileSync(resolve("src/files/styles/bootstrap.css")),
            });
        },
    }],
}));
