import dts from "rollup-plugin-dts";
export default {
    input: "src/consumer/framework.ts",
    // Preserve the generated facade's lazy-core import in its published declaration.
    external: (id, importer) => {
        const normalizedImporter = importer?.replaceAll("\\", "/");
        return (id === "./index" && normalizedImporter?.endsWith("/src/consumer/ui/framework.ts")) || id.endsWith(".css");
    },
    output: {
        file: "dist/package/lazy/framework.d.ts",
        format: "es",
    },
    plugins: [dts({tsconfig: "./tsconfig.json"})],
};
