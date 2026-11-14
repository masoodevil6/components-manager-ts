import {afterEach, describe, expect, it} from "vitest";
import "./setup";
import * as CoreConfig from "@/core_configs";
import * as UtilConst from "@/util_consts";
import * as ComponentCollapseLine from "@/ui_components/lists/componentCollapseLine/runtime";

const mounted: ComponentCollapseLine.Component[] = [];
let originalSize: unknown;

afterEach(() => {
    mounted.splice(0).forEach((component) => component.dispose());
    if (originalSize !== undefined) {
        CoreConfig.Settings.SizeName.set(originalSize as any);
        originalSize = undefined;
    }
    document.body.replaceChildren();
});

describe("ComponentCollapseLine inline arrow icon", () => {
    it("keeps the icon wrapper, reactive arrow, and configured icon styles", () => {
        const component = new ComponentCollapseLine.Component({
            prop_collapseLineCanCollapse: true,
            prop_collapseLineTitle: "Details",
            prop_collapseLineBody: "Body",
            prop_collapseLineArrowClass: ["custom-arrow"],
            prop_collapseLineArrowStyles: {opacity: "0.75"},
        } as any);
        mounted.push(component);
        document.body.appendChild(component.getElement());

        const iconHost = component.getElement().querySelector("component-icon");
        const svg = iconHost?.querySelector("svg");
        const toggle = component.getElement().querySelector<HTMLButtonElement>("button[aria-expanded]");
        expect(iconHost).not.toBeNull();
        expect(iconHost?.getAttribute("data-part-name")).toBe("part-component");
        expect(svg).not.toBeNull();
        expect(iconHost?.querySelector("i")?.classList.contains("custom-arrow")).toBe(true);
        expect(iconHost?.querySelector("i")?.style.opacity).toBe("0.75");
        expect(toggle?.getAttribute("aria-expanded")).toBe("false");

        const collapsedSvg = svg?.outerHTML;
        toggle?.click();

        expect(toggle?.getAttribute("aria-expanded")).toBe("true");
        expect(iconHost?.querySelector("svg")?.outerHTML).not.toBe(collapsedSvg);

        originalSize = CoreConfig.Settings.SizeName.get();
        const currentWidth = iconHost?.querySelector("svg")?.getAttribute("width");
        CoreConfig.Settings.SizeName.set(UtilConst.Sizes.L);
        expect(iconHost?.querySelector("svg")?.getAttribute("width")).not.toBe(currentWidth);

        component.set("prop_lineBackground", "rgb(1, 2, 3)");
        expect(iconHost?.querySelector("svg path")?.getAttribute("stroke")).toBe("rgb(1, 2, 3)");

        component.set("prop_collapseLineArrowClass", ["updated-arrow"]);
        expect(iconHost?.querySelector("i")?.classList.contains("updated-arrow")).toBe(true);
    });
});
