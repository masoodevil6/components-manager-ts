// @vitest-environment jsdom
import {afterEach, describe, expect, it} from "vitest";
import {ComponentFloatMenu} from "../../src/framework/module_ui/module_components/lists/componentFloatMenu/ComponentFloatMenu";
import {ShowTypes} from "../../src/framework/module_ui/module_components/lists/componentFloatMenu/Props";

const mounted: ComponentFloatMenu[] = [];

afterEach(() => {
    mounted.splice(0).forEach((component) => component.dispose());
    document.body.replaceChildren();
});

describe("ComponentFloatMenu border loading", () => {
    it("loads the border only when a closed click menu is opened", async () => {
        const component = new ComponentFloatMenu({
            prop_selectorContent: "Open menu",
            prop_selectorShowType: ShowTypes.CLICK,
            prop_floatContent: "Menu content",
        } as any);
        mounted.push(component);
        document.body.appendChild(component.getElement());

        expect((component as any)._BORDER_RUNTIME).toBeNull();
        expect((component as any)._BORDER_RUNTIME_PROMISE).toBeNull();
        expect((component as any)._BORDER_INSTANCE).toBeNull();

        component.getElement().querySelector<HTMLElement>("[data-float-menu-trigger]")?.click();

        for (let attempt = 0; attempt < 100 && !(component as any)._BORDER_INSTANCE; attempt++) {
            await new Promise((resolve) => setTimeout(resolve, 0));
        }

        const border = (component as any)._BORDER_INSTANCE;
        expect(border).not.toBeNull();
        expect((component as any)._IS_SHOW).toBe(true);
        expect(border._COMPONENT_PROPS_BIND.prop_show.get()).toBe(true);
        expect(component.getElement().querySelector("[data-float-menu-border-runtime-host]")?.children).toHaveLength(1);

        component.getElement().querySelector<HTMLElement>("[data-float-menu-trigger]")?.click();
        expect((component as any)._IS_SHOW).toBe(false);
        expect(border._COMPONENT_PROPS_BIND.prop_show.get()).toBe(false);
    });

    it("preserves hover open and delayed close behavior", async () => {
        const component = new ComponentFloatMenu({
            prop_selectorContent: "Hover menu",
            prop_selectorShowType: ShowTypes.HOVER,
            prop_floatContent: "Menu content",
        } as any);
        mounted.push(component);
        document.body.appendChild(component.getElement());

        const trigger = component.getElement().querySelector<HTMLElement>("[data-float-menu-trigger]");
        trigger?.dispatchEvent(new MouseEvent("mouseover", {bubbles: true}));

        for (let attempt = 0; attempt < 100 && !(component as any)._BORDER_INSTANCE; attempt++) {
            await new Promise((resolve) => setTimeout(resolve, 0));
        }

        const border = (component as any)._BORDER_INSTANCE;
        expect(border).not.toBeNull();
        expect(border._COMPONENT_PROPS_BIND.prop_show.get()).toBe(true);

        trigger?.dispatchEvent(new MouseEvent("mouseout", {bubbles: true, relatedTarget: document.body}));
        await new Promise((resolve) => setTimeout(resolve, 275));

        expect(border._COMPONENT_PROPS_BIND.prop_show.get()).toBe(false);
    });
});
