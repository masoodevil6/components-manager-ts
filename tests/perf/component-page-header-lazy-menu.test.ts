// @vitest-environment jsdom
import {afterEach, describe, expect, it, vi} from "vitest";
import * as CoreEvent from "../../src/framework/module_core/module_event";
import {ComponentPageHeader} from "../../src/framework/module_ui/module_components/lists/componentPageHeader/ComponentPageHeader";

const mounted: ComponentPageHeader[] = [];

afterEach(() => {
    mounted.splice(0).forEach((component) => component.dispose());
    document.body.replaceChildren();
});

describe("ComponentPageHeader optional options menu loading", () => {
    it("does not load menu support until options are supplied and preserves selection", async () => {
        const selectOption = vi.fn();
        const component = new ComponentPageHeader({prop_pageTitle: "Dashboard"}, {SELECT_OPTION: selectOption} as any);
        mounted.push(component);
        const root = component.getElement();
        document.body.appendChild(root);

        expect((component as any)._MENU_MORE_RUNTIME).toBeNull();
        expect((component as any)._OPTIONS_MENU).toBeNull();

        component.set("prop_menuItems", [{id: "refresh", title: "Refresh", action: "refresh"}]);
        await vi.waitFor(() => expect((component as any)._OPTIONS_MENU).not.toBeNull());

        const refresh = root.querySelector<HTMLButtonElement>('[role="menuitem"]');
        expect(refresh?.textContent).toContain("Refresh");
        refresh?.click();
        expect(selectOption).toHaveBeenCalledTimes(1);
        expect(selectOption.mock.calls[0]?.[1]).toMatchObject({NAME: "refresh", ITEM: {id: "refresh"}});

        component.set("prop_menuItems", []);
        await vi.waitFor(() => expect((component as any)._OPTIONS_MENU).toBeNull());
        expect(root.querySelector('[role="menuitem"]')).toBeNull();
    });

    it("creates and uses normal and custom options in the page header's event runtime", async () => {
        const eventRuntime = new CoreEvent.ClEventDispatcher();
        const selectOption = vi.fn();
        const component = CoreEvent.withDispatcher(eventRuntime, () => new ComponentPageHeader({
            prop_optionsList: [
                {id: "refresh", title: "Refresh", action: "refresh"},
                {
                    type: "custom",
                    id: "details-panel",
                    title: "Details panel",
                    openOn: "click",
                    width: "18rem",
                    height: "9rem",
                    render: () => {
                        const panel = document.createElement("div");
                        panel.dataset.testid = "details-panel-content";
                        panel.textContent = "Custom details";
                        return panel;
                    },
                },
            ],
        }, {SELECT_OPTION: selectOption} as any));
        mounted.push(component);
        document.body.appendChild(component.getElement());

        await vi.waitFor(() => expect((component as any)._OPTIONS_MENU).not.toBeNull());

        const menu = (component as any)._OPTIONS_MENU;
        expect(CoreEvent.getDispatcherFor(component.getComponentWorkflow())).toBe(eventRuntime);
        expect(CoreEvent.getDispatcherFor(menu.getComponentWorkflow())).toBe(eventRuntime);

        const items = [...component.getElement().querySelectorAll<HTMLButtonElement>('[role="menuitem"]')];
        expect(items.map((item) => item.textContent)).toEqual(expect.arrayContaining(["Refresh", "Details panel"]));
        items.find((item) => item.textContent?.includes("Refresh"))?.click();
        expect(selectOption).toHaveBeenCalledTimes(1);
        expect(selectOption.mock.calls[0]?.[1]).toMatchObject({NAME: "refresh"});

        items.find((item) => item.textContent?.includes("Details panel"))?.click();
        await vi.waitFor(() => expect(document.body.querySelector('[data-testid="details-panel-content"]')).not.toBeNull());

        const content = document.body.querySelector<HTMLElement>('[data-testid="details-panel-content"]');
        expect(content?.parentElement?.style.width).toBe("18rem");
        expect(content?.parentElement?.style.height).toBe("9rem");
        const submenu = menu._FLOAT_MENUS[0];
        expect(CoreEvent.getDispatcherFor(submenu.getComponentWorkflow())).toBe(eventRuntime);
    });
});
