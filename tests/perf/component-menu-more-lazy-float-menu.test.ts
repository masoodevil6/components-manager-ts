// @vitest-environment jsdom
import {afterEach, describe, expect, it} from "vitest";
import {ComponentMenuMore} from "../../src/framework/module_ui/module_components/lists/componentMenuMore/ComponentMenuMore";

const mounted: ComponentMenuMore[] = [];

afterEach(() => {
    mounted.splice(0).forEach((component) => component.dispose());
    document.body.replaceChildren();
});

describe("ComponentMenuMore submenu loading", () => {
    it("does not load FloatMenu support for leaf-only menus", () => {
        const component = new ComponentMenuMore({
            prop_items: [{id: "leaf", title: "Leaf action"}],
        } as any);
        mounted.push(component);

        expect((component as any)._SUBMENU_RUNTIME).toBeNull();
        expect((component as any)._SUBMENU_RUNTIME_PROMISE).toBeNull();
        expect((component as any)._FLOAT_MENUS).toHaveLength(0);
        expect(component.getElement().querySelector("component-icon")).toBeNull();
        expect(component.getElement().querySelector("svg")).toBeNull();
    });

    it("renders submenu arrows inline without constructing ComponentIcon", () => {
        const component = new ComponentMenuMore({
            prop_items: [{
                id: "parent",
                title: "Parent",
                children: [{id: "child", title: "Child"}],
            }],
        } as any);
        mounted.push(component);

        expect(component.getElement().querySelector("component-icon")).toBeNull();
        expect(component.getElement().querySelector("svg")).not.toBeNull();
    });

    it("updates the direct submenu arrow when orientation and icon color change", () => {
        const component = new ComponentMenuMore({
            prop_orientation: "horizontal",
            prop_items: [{
                id: "parent",
                title: "Parent",
                children: [{id: "child", title: "Child"}],
            }],
        } as any);
        mounted.push(component);

        const getArrow = () => component.getElement().querySelector<SVGSVGElement>("svg");
        const getPath = () => getArrow()?.querySelector("path");
        const initialPath = getPath()?.getAttribute("d");
        expect(initialPath).toBeTruthy();

        (component as any)._COMPONENT_PROPS_BIND.prop_orientation.set("vertical");
        expect(getPath()?.getAttribute("d")).not.toBe(initialPath);

        (component as any)._COMPONENT_PROPS_BIND.prop_menuIconColor.set("rgb(12, 34, 56)");
        expect(getPath()?.getAttribute("stroke")).toBe("rgb(12, 34, 56)");
    });

    it("loads and opens a nested FloatMenu when the submenu is requested", async () => {
        const component = new ComponentMenuMore({
            prop_items: [{
                id: "parent",
                title: "Parent",
                openOn: "click",
                children: [{id: "child", title: "Child"}],
            }],
        } as any);
        mounted.push(component);
        document.body.appendChild(component.getElement());

        expect((component as any)._SUBMENU_RUNTIME).toBeNull();
        component.getElement().querySelector<HTMLButtonElement>('[role="menuitem"]')?.click();

        for (let attempt = 0; attempt < 100 && (
            (component as any)._FLOAT_MENUS.length === 0
            || !(component as any)._FLOAT_MENUS[0]?._IS_SHOW
        ); attempt++) {
            await new Promise((resolve) => setTimeout(resolve, 0));
        }

        const floatMenus = (component as any)._FLOAT_MENUS;
        expect(floatMenus).toHaveLength(1);
        expect(floatMenus[0]._IS_SHOW).toBe(true);
    });

    it("preserves hover-to-open behavior for lazy nested menus", async () => {
        const component = new ComponentMenuMore({
            prop_items: [{
                id: "hover-parent",
                title: "Hover parent",
                children: [{id: "hover-child", title: "Hover child"}],
            }],
        } as any);
        mounted.push(component);
        document.body.appendChild(component.getElement());

        component.getElement().querySelector<HTMLElement>('[role="none"]')
            ?.dispatchEvent(new MouseEvent("mouseenter"));

        for (let attempt = 0; attempt < 100 && (
            (component as any)._FLOAT_MENUS.length === 0
            || !(component as any)._FLOAT_MENUS[0]?._IS_SHOW
        ); attempt++) {
            await new Promise((resolve) => setTimeout(resolve, 0));
        }

        const floatMenus = (component as any)._FLOAT_MENUS;
        expect(floatMenus).toHaveLength(1);
        expect(floatMenus[0]._IS_SHOW).toBe(true);
    });
});
