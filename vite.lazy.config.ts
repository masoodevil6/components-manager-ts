import {defineConfig, mergeConfig} from "vite";
import {readFileSync} from "node:fs";
import {resolve} from "node:path";
import baseConfig from "./vite.config";

const generatedManifest = JSON.parse(readFileSync(resolve("src/generated/focused/manifest.json"), "utf8"));

export default mergeConfig(baseConfig, defineConfig({
    build: {
        outDir: "dist/package/lazy",
        emptyOutDir: true,
        copyPublicDir: false,
        lib: {
            entry: {
                index: generatedManifest.lazyEntry,
                framework: generatedManifest.lazyFrameworkEntry,
            },
            formats: ["es"],
            fileName: (_format, entryName) => `${entryName}.mjs`,
        },
        rollupOptions: {
            output: {
                chunkFileNames: "chunks/[name]-[hash].mjs",
                experimentalMinChunkSize: 2_000,
            },
        },
    },
    plugins: [{
        name: "component-manager-lazy-metadata",
        generateBundle() {
            this.emitFile({
                type: "asset",
                fileName: "manifest.json",
                source: readFileSync(resolve("src/generated/lazy/manifest.json"), "utf8"),
            });
            this.emitFile({
                type: "asset",
                fileName: "manifest.schema.json",
                source: readFileSync(resolve("docs/mcp/component-manifest.schema.json"), "utf8"),
            });
        },
    }],
}));
