import dts from "rollup-plugin-dts";

export default {
    input: "src/generated/lazy-icons/framework.ts",
    external: id => id.endsWith(".css") || id.startsWith("component-manager/icons/"),
    output: {
        file: "dist/package/icons/lazy.d.ts",
        format: "es",
    },
    plugins: [dts({tsconfig: "./tsconfig.json"})],
};
