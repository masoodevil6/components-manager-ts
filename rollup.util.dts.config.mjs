import dts from "rollup-plugin-dts";

export default {
    input: "src/consumer/util/index.ts",
    external: id => id.endsWith(".css"),
    output: {
        file: "dist/package/util.d.ts",
        format: "es",
    },
    plugins: [dts({tsconfig: "./tsconfig.json"})],
};
