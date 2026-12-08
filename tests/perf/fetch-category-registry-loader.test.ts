import {describe, expect, it} from "vitest";
import "./setup";
import {Definition, loadAllDefinition, loadDefinition} from "@/ui_categories/lists/ui/fetch/RegistryLoader";

const getRegistryShape = (definition: any): any => ({
    id: definition.id,
    components: (definition.components ?? []).map((component: any) => component.info.id),
    children: (definition.children ?? []).map(getRegistryShape),
});

describe("fetch category registry loader", () => {
    it("keeps only child metadata in the fetch root", () => {
        expect(Definition.id).toBe("fetch");
        expect(Definition.components).toEqual([]);
        expect(Definition.children?.map(({id, components}) => [id, components])).toEqual([
            ["form", []],
            ["loading", []],
            ["inputs", []],
            ["steppers", []],
        ]);
    });

    it("loads only the selected fetch branch", async () => {
        const definition = await loadDefinition("fetch/loading");
        expect(definition.id).toBe("fetch");
        expect(definition.components).toEqual([]);
        expect(definition.children?.map(({id}) => id)).toEqual(["loading"]);
        expect(definition.children?.[0]?.components?.length).toBeGreaterThan(0);
    });

    it("keeps nested input metadata light and loads one selected input branch", async () => {
        const inputMetadata = await loadDefinition("fetch/inputs");
        expect(inputMetadata.children?.[0]?.id).toBe("inputs");
        expect(inputMetadata.children?.[0]?.components).toEqual([]);
        expect(inputMetadata.children?.[0]?.children?.map(({id, components}) => [id, components])).toEqual([
            ["v1", []],
            ["simple", []],
        ]);

        const definition = await loadDefinition("fetch/inputs/simple");
        expect(definition.children?.map(({id, children}) => [id, children?.map(({id: childId}) => childId)])).toEqual([
            ["inputs", ["simple"]],
        ]);
        expect(definition.children?.[0]?.children?.[0]?.components?.map((component: any) => component.info.id)).toEqual([
            "component_input_simple",
            "component_input_description_simple",
            "component_select_custom_simple",
            "component_button",
            "component_label",
        ]);
    });

    it("exposes v1 input metadata with one loader per component", async () => {
        const [loaded, uiCategories] = await Promise.all([
            loadDefinition("fetch/inputs/v1"),
            import("@/ui_categories"),
        ]);
        const loadedV1 = loaded.children?.[0]?.children?.[0];
        const publicInputs = (uiCategories as any).UI.Fetch.Definition.children
            .find(({id}: any) => id === "inputs");
        const publicV1 = publicInputs.children.find(({id}: any) => id === "v1");

        expect(getRegistryShape(loadedV1)).toEqual(getRegistryShape(publicV1));
        expect(loadedV1.components.map(({info}: any) => info))
            .toEqual(publicV1.components.map(({info}: any) => info));
        expect(loadedV1.components).toHaveLength(23);
        expect(loadedV1.components.every((component: any) => typeof component.loadComponent === "function")).toBe(true);

        const selected = loadedV1.components.find((component: any) => component.info.id === "component_input_json");
        const loadedComponent = await selected.loadComponent();
        expect((loadedComponent as any).info.id).toBe("component_input_json");
        expect(selected).not.toBe(loadedComponent);
        const icon = loadedV1.components.find((component: any) => component.info.id === "component_input_icon");
        expect((await icon.loadComponent()).info.id).toBe("component_input_icon");
    });

    it("preserves the complete public fetch registry for All", async () => {
        const [loaded, uiCategories] = await Promise.all([
            loadAllDefinition(),
            import("@/ui_categories"),
        ]);
        expect(getRegistryShape(loaded)).toEqual(getRegistryShape((uiCategories as any).UI.Fetch.Definition));
    });
});
