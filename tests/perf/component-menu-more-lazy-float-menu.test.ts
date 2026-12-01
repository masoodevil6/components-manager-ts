// @vitest-environment jsdom
import {afterEach, describe, expect, it, vi} from "vitest";
import * as CoreEvent from "../../src/framework/module_core/module_event";
import * as CoreReactive from "../../src/framework/module_core/module_reactive";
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

    it("renders a fixed-size custom submenu from its render callback", async () => {
        const render = vi.fn(() => CoreReactive.App.section({
            attrs: {"data-custom-submenu": "panel"},
            styles: {width: "100%", height: "100%"},
            children: ["Custom content"],
        }));
        const component = new ComponentMenuMore({
            prop_items: [{
                type: "custom",
                id: "custom-panel",
                title: "Custom panel",
                openOn: "click",
                width: "18rem",
                height: "10rem",
                render,
            }],
        } as any);
        mounted.push(component);
        document.body.appendChild(component.getElement());

        expect(render).not.toHaveBeenCalled();
        component.getElement().querySelector<HTMLButtonElement>('[role="menuitem"]')?.click();

        for (let attempt = 0; attempt < 100 && (
            (component as any)._FLOAT_MENUS.length === 0
            || !(component as any)._FLOAT_MENUS[0]?._IS_SHOW
        ); attempt++) {
            await new Promise((resolve) => setTimeout(resolve, 0));
        }

        expect(render).toHaveBeenCalledTimes(1);
        const content = document.body.querySelector<HTMLElement>('[data-custom-submenu="panel"]');
        expect(content).not.toBeNull();
        expect(content?.parentElement?.style.width).toBe("18rem");
        expect(content?.parentElement?.style.height).toBe("10rem");
        expect(content?.parentElement?.getAttribute("role")).toBe("menu");
        expect(content?.parentElement?.style.overflow).toBe("visible");

        const floatMenu = (component as any)._FLOAT_MENUS[0];
        expect(floatMenu._PORTAL_CONTENT_SCROLLABLE).toBe(false);

        const popup = document.createElement("div");
        const scrollContent = document.createElement("div");
        scrollContent.setAttribute("data-float-menu-scroll-content", "");
        popup.append(scrollContent);
        vi.spyOn(popup, "getBoundingClientRect").mockReturnValue({height: 300} as DOMRect);
        vi.spyOn(scrollContent, "getBoundingClientRect").mockReturnValue({height: 260} as DOMRect);
        (floatMenu as any).constrainPortalContentHeight(popup, 200);
        expect(scrollContent.style.maxHeight).toBe("160px");
        expect(scrollContent.style.overflowY).toBe("hidden");
    });

    it("keeps library scrolling available when a custom submenu requests menu scroll mode", async () => {
        const component = new ComponentMenuMore({
            prop_items: [{
                type: "custom",
                id: "custom-scroll-menu",
                title: "Scrollable panel",
                openOn: "click",
                width: "18rem",
                height: "10rem",
                scrollMode: "menu",
                render: () => CoreReactive.App.section({
                    attrs: {"data-custom-scroll-panel": ""},
                    children: ["Scrollable content"],
                }),
            }],
        } as any);
        mounted.push(component);
        document.body.appendChild(component.getElement());
        component.getElement().querySelector<HTMLButtonElement>('[role="menuitem"]')?.click();

        for (let attempt = 0; attempt < 100 && (
            (component as any)._FLOAT_MENUS.length === 0
            || !(component as any)._FLOAT_MENUS[0]?._IS_SHOW
        ); attempt++) {
            await new Promise((resolve) => setTimeout(resolve, 0));
        }

        const floatMenu = (component as any)._FLOAT_MENUS[0];
        const menu = document.body.querySelector<HTMLElement>("[data-custom-scroll-panel]")?.parentElement;
        expect(floatMenu._PORTAL_CONTENT_SCROLLABLE).toBe(true);
        expect(menu?.style.overflow).toBe("auto");
    });

    it("keeps a lazy custom submenu inside the owning event runtime", async () => {
        const eventRuntime = new CoreEvent.ClEventDispatcher();
        const component = CoreEvent.withDispatcher(eventRuntime, () => new ComponentMenuMore({
            prop_items: [{
                type: "custom",
                id: "runtime-panel",
                title: "Runtime panel",
                openOn: "click",
                width: "16rem",
                height: "8rem",
                render: () => CoreReactive.App.section({children: ["Runtime scoped content"]}),
            }],
        } as any));
        mounted.push(component);
        document.body.appendChild(component.getElement());

        component.getElement().querySelector<HTMLButtonElement>('[role="menuitem"]')?.click();

        for (let attempt = 0; attempt < 100 && (
            (component as any)._FLOAT_MENUS.length === 0
            || !(component as any)._FLOAT_MENUS[0]?._IS_SHOW
        ); attempt++) {
            await new Promise((resolve) => setTimeout(resolve, 0));
        }

        const floatMenu = (component as any)._FLOAT_MENUS[0];
        expect(floatMenu).toBeTruthy();
        expect(CoreEvent.getDispatcherFor(component.getComponentWorkflow())).toBe(eventRuntime);
        expect(CoreEvent.getDispatcherFor(floatMenu.getComponentWorkflow())).toBe(eventRuntime);
        expect(floatMenu._IS_SHOW).toBe(true);
    });
});
