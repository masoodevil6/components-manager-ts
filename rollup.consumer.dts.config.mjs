import dts from "rollup-plugin-dts";

export default {
    input: "src/consumer/index.ts",
    external: id => id.endsWith(".css"),
    output: {
        file: "dist/package/consumer.d.ts",
        format: "es",
    },
    plugins: [dts({tsconfig: "./tsconfig.json"})],
};
