import {describe, expect, it} from "vitest";
import "./setup";
import {Definition, loadDefinition} from "@/ui_categories/lists/ui/contents/RegistryLoader";
import {Definition as ToolsDefinition, loadAllDefinition as loadAllToolsDefinition, loadDefinition as loadToolsDefinition} from "@/ui_categories/lists/ui/tools/RegistryLoader";

describe("contents category registry loader", () => {
    it("keeps the root category metadata light", () => {
        expect(Definition.id).toBe("contents");
        expect(Definition.components).toEqual([]);
        expect(Definition.children?.map(({id}) => id)).toEqual([
            "cards",
            "selectionCards",
            "collapse",
            "windows",
            "table",
            "messages",
            "breadcrumb",
            "titles",
            "pageInit",
            "qrCode",
        ]);
    });

    it("loads direct contents components at the root without loading child components", async () => {
        const definition = await loadDefinition("contents");
        expect(definition.components?.map((component: any) => component.info.id)).toEqual([
            "component_border",
            "component_error_is_empty",
            "component_recycler_view",
            "component_tabs",
            "component_list_selected_scroller",
            "component_sidebar",
            "component_mouse_scroller",
            "component_workflow",
            "component_timer_down",
        ]);
        expect(definition.children?.map(({id, components}) => [id, components])).toEqual([
            ["cards", []],
            ["selectionCards", []],
            ["collapse", []],
            ["windows", []],
            ["table", []],
            ["messages", []],
            ["breadcrumb", []],
            ["titles", []],
            ["pageInit", []],
            ["qrCode", []],
        ]);
    });

    it("loads only the selected contents branch", async () => {
        const definition = await loadDefinition("contents/cards");
        expect(definition.id).toBe("contents");
        expect(definition.components).toEqual([]);
        expect(definition.children?.map(({id}) => id)).toEqual(["cards"]);
        expect(definition.children?.[0]?.components?.map((component: any) => component.info.id)).toEqual([
            "component_card_row_info",
            "component_card_view_clicable",
            "component_card_view_info",
        ]);
    });

    it("loads selection cards as a separate contents branch", async () => {
        const definition = await loadDefinition("contents/selectionCards");
        expect(definition.components).toEqual([]);
        expect(definition.children?.map(({id}) => id)).toEqual(["selectionCards"]);
        expect(definition.children?.[0]?.components?.map((component: any) => component.info.id)).toEqual([
            "component_selection_card",
        ]);
    });

    it("keeps tools branches deferred until their category is selected", async () => {
        expect(ToolsDefinition.id).toBe("tools");
        expect(ToolsDefinition.components).toEqual([]);
        expect(ToolsDefinition.children?.map(({id}) => id)).toEqual(["code", "dataType", "draggable", "effects"]);
        expect((await loadToolsDefinition("tools")).children?.map(({components}) => components)).toEqual([
            [],
            [],
            [],
            [],
        ]);

        const definition = await loadToolsDefinition("tools/code");
        expect(definition.id).toBe("tools");
        expect(definition.components).toEqual([]);
        expect(definition.children?.map(({id}) => id)).toEqual(["code"]);
        expect(definition.children?.[0]?.components?.map((component: any) => component.info.id)).toEqual([
            "component_code_mirror",
            "component_console",
        ]);

        const fullDefinition = await loadAllToolsDefinition();
        expect(fullDefinition.children?.flatMap(({components}) => (components ?? []).map((component: any) => component.info.id))).toEqual([
            "component_code_mirror",
            "component_console",
            "component_json_tree",
            "component_draggable_orders_y",
            "component_effective",
            "component_effect_change",
        ]);
        const uiCategories = await import("@/ui_categories");
        expect((uiCategories as any).UI.Tools.Definition.children?.flatMap(({components}: any) => (components ?? []).map((component: any) => component.info.id))).toEqual([
            "component_code_mirror",
            "component_console",
            "component_json_tree",
            "component_draggable_orders_y",
            "component_effective",
            "component_effect_change",
        ]);
    });
});
