// @vitest-environment jsdom
import {afterEach, describe, expect, it} from "vitest";
import "./setup";
import * as UiIcons from "@/ui_icons";
import * as ComponentInputSelectOption from "@/ui_components/lists/componentInputSelectOption/runtime";

const mounted: ComponentInputSelectOption.Component[] = [];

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

describe("ComponentInputSelectOption lazy icon runtime", () => {
    it("loads the icon component only after an icon is configured", async () => {
        const component = new ComponentInputSelectOption.Component({
            prop_options: [],
            prop_icon: null,
            prop_labelShow: false,
            prop_btnAddStatus: false,
        } as any) as any;
        mounted.push(component);
        document.body.appendChild(component.getElement());

        expect(component._ICON_RUNTIME).toBeNull();
        expect(component._ICON_RUNTIME_PROMISE).toBeNull();
        expect(component._ICON_CHILD).toBeNull();
        expect(component.getElement().querySelectorAll("component-icon")).toHaveLength(1);

        component.set("prop_icon", UiIcons.Src.UserAccount.Definition);
        await waitUntil(() => component._ICON_CHILD !== null);

        expect(component._ICON_RUNTIME).not.toBeNull();
        expect(component._ICON_RUNTIME.CreateIcon).toBeTypeOf("function");
        expect(component.getElement().querySelectorAll("component-icon")).toHaveLength(2);
        expect(component._ICON_CHILD).not.toBeNull();
        const combo = component.getElement().querySelector<HTMLElement>("[role='combobox']");
        expect(combo).not.toBeNull();
        expect(component._ICON_CHILD.getElement().querySelector("svg")?.getAttribute("viewBox")).toBe("0 0 300 300");

        component.set("prop_icon", UiIcons.Src.FileApplication.Definition);
        await waitUntil(() => component._ICON_CHILD.getElement().querySelector("svg")?.getAttribute("viewBox") === "0 0 206 206");

        const icon = component._ICON_CHILD.getElement().querySelector("i");
        expect(icon).not.toBeNull();
        icon?.dispatchEvent(new MouseEvent("click", {cancelable: true}));
        expect(document.activeElement).toBe(combo);
    });
});
