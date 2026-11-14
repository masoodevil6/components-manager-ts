// @vitest-environment jsdom
import {afterEach, describe, expect, it} from "vitest";
import {ComponentSidebar} from "../../src/framework/module_ui/module_components/lists/componentSidebar/ComponentSidebar";

const mounted: ComponentSidebar[] = [];

afterEach(() => {
    mounted.splice(0).forEach((component) => component.dispose());
    document.body.replaceChildren();
});

async function waitForToggleButton(component: ComponentSidebar): Promise<void> {
    for (let attempt = 0; attempt < 100 && !(component as any)._TOGGLE_BUTTON_INSTANCE; attempt++) {
        await new Promise((resolve) => setTimeout(resolve, 0));
    }
}

describe("ComponentSidebar lazy toggle button", () => {
    it("does not load the button when the sidebar is hidden", () => {
        const component = new ComponentSidebar({
            prop_show: false,
            prop_sidebarBtnOpenHas: true,
        } as any);
        mounted.push(component);
        document.body.appendChild(component.getElement());

        expect((component as any)._TOGGLE_BUTTON_RUNTIME).toBeNull();
        expect((component as any)._TOGGLE_BUTTON_RUNTIME_PROMISE).toBeNull();
        expect((component as any)._TOGGLE_BUTTON_INSTANCE).toBeNull();
        expect(component.getElement().querySelector("[data-sidebar-toggle-button-host]")).toBeNull();
    });

    it("loads and mounts the same toggle behavior when shown", async () => {
        const component = new ComponentSidebar({
            prop_show: false,
            prop_sidebarBtnOpenHas: true,
            prop_sidebarIsOpen: true,
        } as any);
        mounted.push(component);
        document.body.appendChild(component.getElement());

        expect((component as any)._TOGGLE_BUTTON_RUNTIME_PROMISE).toBeNull();
        component.set("prop_show", true);
        await waitForToggleButton(component);

        const host = component.getElement().querySelector<HTMLElement>("[data-sidebar-toggle-button-host]");
        expect(host?.querySelector("button")).not.toBeNull();
        expect((component as any)._TOGGLE_BUTTON_RUNTIME).not.toBeNull();

        host?.querySelector<HTMLButtonElement>("button")?.click();
        expect(component.get("prop_sidebarIsOpen")).toBe(false);
    });

    it("does not load the button when toggle controls are disabled", () => {
        const component = new ComponentSidebar({
            prop_show: true,
            prop_sidebarBtnOpenHas: false,
        } as any);
        mounted.push(component);
        document.body.appendChild(component.getElement());

        expect((component as any)._TOGGLE_BUTTON_RUNTIME).toBeNull();
        expect((component as any)._TOGGLE_BUTTON_RUNTIME_PROMISE).toBeNull();
        expect(component.getElement().querySelector("[data-sidebar-toggle-button-host]")).toBeNull();
    });
});
