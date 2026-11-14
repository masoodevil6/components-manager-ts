// @vitest-environment jsdom
import {afterEach, describe, expect, it} from "vitest";
import "./setup";
import * as UiIcons from "@/ui_icons";
import * as ComponentInputSize from "@/ui_components/lists/componentInputSize";

const mounted: ComponentInputSize.Component[] = [];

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

describe("ComponentInputSize lazy icon runtime", () => {
    it("loads the icon component only after an icon is configured", async () => {
        const component = new ComponentInputSize.Component({prop_icon: null} as any) as any;
        mounted.push(component);
        document.body.appendChild(component.getElement());

        expect(component._ICON_RUNTIME).toBeNull();
        expect(component._ICON_RUNTIME_PROMISE).toBeNull();
        expect(component.getElement().querySelector("component-icon")).toBeNull();

        component.set("prop_icon", UiIcons.Src.UserAccount.Definition);
        await waitUntil(() => component.getElement().querySelector("component-icon") !== null);

        expect(component._ICON_RUNTIME).not.toBeNull();
        expect(component.getElement().querySelector("component-icon svg")?.getAttribute("viewBox")).toBe("0 0 300 300");
        expect(component.getElement().querySelector("component-icon i")).not.toBeNull();

        component.set("prop_icon", UiIcons.Src.FileApplication.Definition);
        await waitUntil(() => component.getElement().querySelector("component-icon svg")?.getAttribute("viewBox") === "0 0 206 206");

        component.getElement().querySelector("component-icon i")?.dispatchEvent(new MouseEvent("click", {cancelable: true}));
        expect(document.activeElement).toBe(component.getElement().querySelector("input"));
    });
});
