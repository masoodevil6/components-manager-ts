import {defineConfig, mergeConfig} from "vite";
import {readFileSync} from "node:fs";
import {resolve} from "node:path";
import {gzipSync} from "node:zlib";
import {transform} from "esbuild";
import {iconEntries} from "./scripts/icon-entries.mjs";
import baseConfig from "./vite.config";

export default mergeConfig(baseConfig, defineConfig({
    build: {
        outDir: "dist/package/icons",
        emptyOutDir: true,
        copyPublicDir: false,
        lib: {
            entry: {
                ...iconEntries,
                lazy: resolve("src/consumer/icons/framework.ts"),
            },
            formats: ["es"],
            fileName: (_format, entryName) => `${entryName}.mjs`,
        },
        rollupOptions: {output: {chunkFileNames: "chunks/[name]-[hash].mjs"}},
    },
    plugins: [{
        name: "component-manager-icon-whitespace",
        async renderChunk(code) {
            // Vite library mode retains whitespace; compact it without changing names or expressions.
            const result = await transform(code, {minifyWhitespace: true, format: "esm", target: "es2020"});
            return {code: result.code, map: null};
        },
    }, {
        name: "component-manager-lazy-icon-manifest",
        generateBundle(_options, bundle) {
            const facade = bundle["lazy.mjs"];
            if (!facade || facade.type !== "chunk") this.error("Lazy icon API entry lazy.mjs was not emitted.");

            const staticClosure = (fileName: string, visited = new Set<string>()): Set<string> => {
                if (visited.has(fileName)) return visited;
                visited.add(fileName);
                const chunk = bundle[fileName];
                if (chunk?.type !== "chunk") return visited;
                for (const dependency of chunk.imports) staticClosure(dependency, visited);
                return visited;
            };
            const gzipBytes = (files: Set<string>) => [...files].reduce((total, fileName) => {
                const chunk = bundle[fileName];
                return total + (chunk?.type === "chunk" ? gzipSync(Buffer.from(chunk.code)).length : 0);
            }, 0);
            const initialChunks = staticClosure(facade.fileName);
            const initialGzipBytes = gzipBytes(initialChunks);
            if (initialGzipBytes > 16 * 1024) {
                this.error(`Lazy icon facade initial graph is ${(initialGzipBytes / 1024).toFixed(1)} KiB gzip; maximum is 16 KiB.`);
            }
            if (facade.modules && Object.keys(facade.modules).some((id) => id.includes("/module_icons/src/"))) {
                this.error("Lazy icon facade statically includes icon source modules.");
            }
            if (facade.modules && Object.keys(facade.modules).some((id) =>
                id.endsWith("/src/index.ts") || id.endsWith("/module_ui/index.ts") || id.endsWith("/framework/index.ts"))) {
                this.error("Lazy icon facade statically includes a Framework root barrel.");
            }
            if (facade.dynamicImports.length === 0) this.error("Lazy icon facade emitted no deferred icon imports.");

            let maxRequestedGzipBytes = 0;
            let maxRequestedEntry = "";
            for (const dynamicEntry of facade.dynamicImports) {
                const requestedChunks = staticClosure(dynamicEntry, new Set(initialChunks));
                const totalGzipBytes = gzipBytes(requestedChunks);
                const requestedSlug = dynamicEntry.replace(/\.mjs$/, "");
                const iconDefinitionModules = [...requestedChunks]
                    .flatMap((fileName) => {
                        const chunk = bundle[fileName];
                        return chunk?.type === "chunk" ? Object.keys(chunk.modules) : [];
                    })
                    .filter((id) => id.includes("/module_icons/src/") && id.endsWith("/Definition.ts"));
                const unrelatedDefinitions = iconDefinitionModules.filter((id) => !id.includes(`/module_icons/src/${requestedSlug}/`));
                if (unrelatedDefinitions.length > 0) {
                    this.error(`Lazy icon request ${dynamicEntry} includes unrelated icon definition module(s): ${unrelatedDefinitions.join(", ")}`);
                }
                if (totalGzipBytes > maxRequestedGzipBytes) {
                    maxRequestedGzipBytes = totalGzipBytes;
                    maxRequestedEntry = dynamicEntry;
                }
            }
            if (maxRequestedGzipBytes > 21 * 1024) this.error(`Largest lazy icon request ${maxRequestedEntry} totals ${(maxRequestedGzipBytes / 1024).toFixed(1)} KiB gzip with its facade; maximum is 21 KiB.`);

            this.emitFile({
                type: "asset",
                fileName: "manifest.json",
                source: readFileSync(resolve("src/consumer/icons/manifest.json"), "utf8"),
            });
            this.emitFile({
                type: "asset",
                fileName: "manifest.schema.json",
                source: readFileSync(resolve("docs/mcp/icon-manifest.schema.json"), "utf8"),
            });
            this.info(`[lazy-icons] facade initial graph ${(initialGzipBytes / 1024).toFixed(1)} KiB gzip; largest icon request ${maxRequestedEntry} totals ${(maxRequestedGzipBytes / 1024).toFixed(1)} KiB gzip`);
        },
    }],
}));
