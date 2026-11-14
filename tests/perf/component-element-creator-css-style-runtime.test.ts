import {describe, expect, it} from "vitest";
import * as UtilConsts from "@/util_consts";
import {Group} from "@/util_options_std";
import {CreateCssStyles as createReferenceCssStyles} from "@/util_options_std/group";
import {
    CSS_STYLE_PROPERTIES,
    CSS_STYLE_PROPERTY_SET,
    MARGIN_STYLE_PROPERTIES,
    createCssStyles,
    createMarginCssStyles,
} from "../../src/framework/module_ui/module_components/lists/componentElementCreator/CssStyleRuntime";

describe("ComponentElementCreator lightweight CSS styles", () => {
    it("keeps the same editable standard property list and margin behavior", () => {
        const groupProperties = [
            ...Group.Margin.Properties,
            ...Group.Padding.Properties,
            ...Group.BorderRadius.Properties,
            ...Group.ElementSize.Properties,
            ...Group.Text.Properties,
            ...Group.Colors.Properties,
            ...Group.Border.Properties,
        ];

        expect(CSS_STYLE_PROPERTIES).toEqual(groupProperties);
        expect(new Set(CSS_STYLE_PROPERTIES)).toEqual(CSS_STYLE_PROPERTY_SET);
        expect([...MARGIN_STYLE_PROPERTIES]).toEqual(Group.Margin.Properties);

        const configuredMargins = {
            "margin-top": UtilConsts.Sizes.M,
            "margin-left": "2rem",
        };
        const expected = createReferenceCssStyles(configuredMargins);
        expected.marginRight = "";
        expected.marginBottom = "";
        expect(createMarginCssStyles(configuredMargins)).toEqual(expected);
    });

    it("matches the standard groups when converting values from every CSS style group", () => {
        const values = {
            "margin-top": UtilConsts.Sizes.M,
            "margin-right": UtilConsts.Sizes.DEFAULT,
            "margin-bottom": 8,
            "margin-left": "calc(1rem + 2px)",
            "padding-top": UtilConsts.Sizes.S,
            "padding-right": UtilConsts.Sizes.DEFAULT,
            "padding-bottom": 4,
            "padding-left": "3vh",
            "border-top-left-radius": UtilConsts.Sizes.L,
            "border-top-right-radius": UtilConsts.Sizes.DEFAULT,
            "border-bottom-right-radius": 6,
            "border-bottom-left-radius": "50%",
            height: UtilConsts.Sizes.DEFAULT,
            width: UtilConsts.Sizes.XL,
            "font-size": UtilConsts.Sizes.M,
            "line-height": UtilConsts.Sizes.DEFAULT,
            "text-align": "center",
            "font-weight": "700",
            "text-decoration": "underline",
            "text-transform": "uppercase",
            "background-color": "#123456",
            color: "#abcdef",
            "border-top-width": UtilConsts.Sizes.S,
            "border-right-width": 2,
            "border-bottom-width": "0.2rem",
            "border-left-width": null,
            "border-top-color": "#111111",
            "border-right-color": null,
            "border-bottom-color": "#222222",
            "border-left-color": "",
            "border-top-style": "solid",
            "border-right-style": null,
            "border-bottom-style": "dashed",
            "border-left-style": "",
        };

        expect(createCssStyles(values)).toEqual(createReferenceCssStyles(values));
    });
});
