import dts from "rollup-plugin-dts";

export default {
    input: "src/consumer/util/index.ts",
    output: {
        file: "dist/package/util.d.ts",
        format: "es",
    },
    plugins: [dts({tsconfig: "./tsconfig.json"})],
};
