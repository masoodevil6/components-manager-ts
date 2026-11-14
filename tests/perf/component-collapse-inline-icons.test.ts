// @vitest-environment jsdom
import {afterEach, describe, expect, it, vi} from "vitest";
import "./setup";
import * as UiIcons from "@/ui_icons";
import {ComponentCollapse} from "../../src/framework/module_ui/module_components/lists/componentCollapse/ComponentCollapse";

const mounted: ComponentCollapse[] = [];

afterEach(() => {
    mounted.splice(0).forEach((component) => component.dispose());
    document.body.replaceChildren();
    vi.restoreAllMocks();
});

describe("ComponentCollapse inline icons", () => {
    it("preserves configured header icon styles and the reactive open/close arrow", () => {
        vi.spyOn(console, "log").mockImplementation(() => {});
        vi.spyOn(console, "debug").mockImplementation(() => {});
        const component = new ComponentCollapse({
            prop_collapseIcon: UiIcons.Src.FileApplication.Definition,
            prop_collapseIconClass: ["header-custom-icon"],
            prop_collapseIconStyles: {opacity: "0.7"},
            prop_collapseArrowClass: ["collapse-custom-arrow"],
            prop_collapseArrowStyles: {opacity: "0.8"},
            prop_collapseMenuItems: [],
        } as any);
        mounted.push(component);
        document.body.appendChild(component.getElement() as HTMLElement);

        const hosts = [...component.getElement().querySelectorAll<HTMLElement>("component-icon[data-part-name='part-component']")];
        expect(hosts).toHaveLength(2);
        const headerIcon = hosts.find((host) => host.querySelector(".header-custom-icon"));
        const arrowIcon = hosts.find((host) => host.querySelector(".collapse-custom-arrow"));
        expect(headerIcon?.querySelector("[data-part-name='part-structure']")).not.toBeNull();
        expect(headerIcon?.querySelector("svg")).not.toBeNull();
        expect(headerIcon?.querySelector("i")?.style.opacity).toBe("0.7");
        expect(arrowIcon?.querySelector("[data-part-name='part-structure']")).not.toBeNull();
        expect(arrowIcon?.querySelector("i")?.style.opacity).toBe("0.8");

        const closedSvg = arrowIcon?.querySelector("svg")?.outerHTML;
        component.set("prop_collapseBodyIsOpen", true);
        const updatedArrow = component.getElement().querySelector<HTMLElement>("component-icon .collapse-custom-arrow");
        expect(updatedArrow?.closest("component-icon")?.querySelector("svg")?.outerHTML).not.toBe(closedSvg);

        component.set("prop_collapseArrowClass", ["collapse-arrow-updated"]);
        expect(component.getElement().querySelector("component-icon .collapse-arrow-updated")).not.toBeNull();
    });
});
