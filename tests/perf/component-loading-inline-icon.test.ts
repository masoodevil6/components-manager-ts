// @vitest-environment jsdom
import {afterEach, describe, expect, it} from "vitest";
import "./setup";
import * as UiIcons from "@/ui_icons";
import {ComponentLoading} from "../../src/framework/module_ui/module_components/lists/componentLoading/ComponentLoading";

const mounted: ComponentLoading[] = [];

afterEach(() => {
    mounted.splice(0).forEach((component) => component.dispose());
    document.body.replaceChildren();
    document.getElementById("component-loading-styles")?.remove();
});

describe("ComponentLoading inline icon", () => {
    it("uses the standard icon hosts and preserves configured icon sizing", () => {
        const iconLoading = new ComponentLoading({
            prop_icon: UiIcons.Src.UserAccount.Definition,
            prop_loadingWidth: 50,
            prop_loadingHeight: 40,
        } as any);
        mounted.push(iconLoading);
        document.body.append(iconLoading.getElement());

        const iconHost = iconLoading.getElement().querySelector("component-icon");
        expect(iconHost?.getAttribute("data-part-name")).toBe("part-component");
        expect(iconHost?.querySelector("[data-part-name='part-structure']")).not.toBeNull();
        expect(iconHost?.querySelector("i svg")?.getAttribute("width")).toBe("40px");
        expect(iconHost?.querySelector("i svg")?.getAttribute("height")).toBe("40px");
        expect(iconLoading.getElement().querySelector(".position-relative")).toBeNull();
    });
});
