import dts from "rollup-plugin-dts";

export default {
    input: "src/framework/module_ui/module_icons/src/inputSelectColumn/index.ts",
    external: id => id.endsWith(".css"),
    output: {
        file: "dist/package/icons/index.d.ts",
        format: "es",
    },
    plugins: [dts({tsconfig: "./tsconfig.json"})],
};
