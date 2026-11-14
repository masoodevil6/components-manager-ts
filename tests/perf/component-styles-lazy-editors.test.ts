import {describe, expect, it} from "vitest";
import "./setup";
import * as ComponentStyles from "@/ui_components/lists/componentStyles/runtime";
import * as UtilOptionsStd from "@/util_options_std";

describe("ComponentStyles lazy editors", () => {
    it("maps each standard style family to its corresponding editor group", () => {
        const component = new ComponentStyles.Component({
            prop_styleGroups: [
                "border-top-width",
                "margin-top",
                "padding-top",
                "border-top-left-radius",
                "background-color",
                "height",
                "font-size",
            ],
            prop_value: {},
        } as any);

        try {
            const groups = [...(component as any)._STYLE_GROUP_COLLAPSES.keys()].sort();
            expect(groups).toEqual(["border", "borderRadius", "colors", "elementSize", "margin", "padding", "text"]);
        } finally {
            component.dispose();
        }
    });

    it("loads style editor controls only when a style group is opened", async () => {
        const component = new ComponentStyles.Component({
            prop_styleGroups: [UtilOptionsStd.Group.Margin.Direction.TOP],
            prop_value: {[UtilOptionsStd.Group.Margin.Direction.TOP]: "1rem"},
        } as any);

        try {
            document.body.appendChild(component.getElement());
            expect((component as any)._EDITOR_RUNTIME).toBeNull();
            expect((component as any)._EDITOR_RUNTIME_PROMISE).toBeNull();
            expect((component as any)._STYLE_GROUP_BORDERS).toHaveLength(0);

            const collapse = [...(component as any)._STYLE_GROUP_COLLAPSES.values()][0];
            collapse.set("prop_collapseBodyIsOpen", true);
            collapse.executeMethod("CLICK", new Event("click"));

            const runtimePromise = (component as any)._EDITOR_RUNTIME_PROMISE as Promise<unknown>;
            expect(runtimePromise).toBeInstanceOf(Promise);
            await runtimePromise;

            expect((component as any)._EDITOR_RUNTIME).not.toBeNull();
            expect((component as any)._EDITOR_RUNTIME.InputGroup.Component).toBeTypeOf("function");
            expect((component as any)._EDITOR_RUNTIME.InputColor.Component).toBeTypeOf("function");
            expect((component as any)._EDITOR_RUNTIME.Border.Component).toBeTypeOf("function");
            expect((component as any)._EDITOR_RUNTIME.OptionGroups.Margin.createDirectionEditors).toBeTypeOf("function");
            expect((component as any)._STYLE_GROUP_BORDERS).toHaveLength(1);
        } finally {
            component.dispose();
        }
    });
});
