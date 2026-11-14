import {describe, expect, it} from "vitest";
import "./setup";
import * as ComponentStyles from "@/ui_components/lists/componentStyles/runtime";
import * as UtilOptionsStd from "@/util_options_std";

describe("ComponentStyles inline box preview", () => {
    it("renders the box-model layers without eagerly creating border components", () => {
        const component = new ComponentStyles.Component({
            prop_styleGroups: [UtilOptionsStd.Group.Margin.Direction.TOP],
            prop_value: {[UtilOptionsStd.Group.Margin.Direction.TOP]: "1rem"},
        } as any);

        try {
            document.body.appendChild(component.getElement());

            const preview = component.getElement().querySelector('[data-part-name="part-component-styles-preview"]');
            expect(preview).not.toBeNull();
            expect(preview?.firstElementChild?.tagName).toBe("DIV");
            expect(preview?.firstElementChild?.getAttribute("style")).toContain("1px dashed");
            expect((component as any)._EDITOR_RUNTIME).toBeNull();
            expect((component as any)._STYLE_GROUP_BORDERS).toHaveLength(0);
        } finally {
            component.dispose();
        }
    });
});
