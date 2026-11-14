// @vitest-environment jsdom
import {afterEach, describe, expect, it} from "vitest";
import "./setup";
import * as ComponentCodeMirror from "@/ui_components/lists/componentCodeMirror/runtime";

const mounted: ComponentCodeMirror.Component[] = [];

async function waitUntil(predicate: () => boolean): Promise<void> {
    for (let attempt = 0; attempt < 200; attempt++) {
        if (predicate()) return;
        await new Promise((resolve) => setTimeout(resolve, 5));
    }
    expect(predicate()).toBe(true);
}

afterEach(() => {
    mounted.splice(0).forEach((component) => component.dispose());
    document.body.replaceChildren();
});

describe("ComponentCodeMirror header menu loading", () => {
    it("loads the menu runtime after the editor component is created", async () => {
        const component = new ComponentCodeMirror.Component({prop_canRun: true, prop_value: ""} as any) as any;
        mounted.push(component);

        expect(component.getElement().querySelector('[data-part-name="part-code-mirror-header-menu-section"]')).not.toBeNull();
        expect(component._MENU_MORE_RUNTIME).toBeNull();
        expect(component._MENU_MORE_RUNTIME_PROMISE).toBeInstanceOf(Promise);

        document.body.appendChild(component.getElement());
        await waitUntil(() => component._HEADER_MENU !== null);

        expect(component._MENU_MORE_RUNTIME).not.toBeNull();
        expect(component._HEADER_MENU_CONTENT.get()).not.toBeNull();
        const menuItems = [...component.getElement().querySelectorAll<HTMLElement>('[role="menuitem"]')];
        expect(menuItems.some((item) => item.textContent?.includes("Language"))).toBe(true);
        const consoleItem = menuItems.find((item) => item.textContent?.includes("Console"));
        expect(consoleItem).toBeDefined();
        consoleItem?.click();
        await waitUntil(() => component._CONSOLE_COMPONENT !== null);
        expect(component._SHOW_CONSOLE.get()).toBe(true);
    });
});
