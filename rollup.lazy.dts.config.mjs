import dts from "rollup-plugin-dts";
export default {
    input: "src/consumer/ui/index.ts",
    external: id => id.endsWith(".css"),
    output: {
        file: "dist/package/lazy/index.d.ts",
        format: "es",
    },
    plugins: [dts({tsconfig: "./tsconfig.json"})],
};
