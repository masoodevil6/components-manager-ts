import {describe, expect, it} from "vitest";
import "./setup";
import * as UiIcons from "@/ui_icons";
import {ComponentInput} from "../../src/framework/module_ui/module_components/lists/componentInput/ComponentInput";

async function waitUntil(predicate: () => boolean): Promise<void> {
    for (let attempt = 0; attempt < 200; attempt++) {
        if (predicate()) return;
        await new Promise((resolve) => setTimeout(resolve, 5));
    }
    expect(predicate()).toBe(true);
}

describe("ComponentInput leading icon", () => {
    it("does not create an icon host when no icon is configured", () => {
        const component = new ComponentInput({prop_icon: null, prop_labelShow: false} as any);
        try {
            document.body.appendChild(component.getElement());
            expect(component.getElement().querySelector("component-icon")).toBeNull();
            expect((component as any)._ICON_RUNTIME).toBeNull();
            expect((component as any)._ICON_RUNTIME_PROMISE).toBeNull();
        } finally {
            component.dispose();
        }
    });

    it("keeps the icon hosts and focuses the input when clicked", async () => {
        const component = new ComponentInput({
            prop_icon: UiIcons.Src.FileApplication.Definition,
            prop_colorIcon: "rgb(12, 34, 56)",
            prop_labelShow: false,
            prop_btnAddStatus: false,
        } as any);

        try {
            document.body.appendChild(component.getElement());
            await waitUntil(() => component.getElement().querySelector("component-icon svg") !== null);
            const root = component.getElement();
            const input = root.querySelector("input") as HTMLInputElement;
            const iconHost = root.querySelector<HTMLElement>("component-icon[data-part-name='part-component']");
            const icon = iconHost?.querySelector<HTMLElement>("[data-part-name='part-icon']");
            expect(input).not.toBeNull();
            expect(iconHost).not.toBeNull();
            expect(iconHost?.querySelector("component-structure")).not.toBeNull();
            expect(icon).not.toBeNull();
            expect(iconHost?.querySelector("svg")).not.toBeNull();
            expect(iconHost?.style.width).toContain("--heightMedium");
            expect(iconHost?.style.width).toContain("--paddingMedium");
            expect(icon?.style.cursor).toBe("pointer");
            expect(icon?.style.color).toBe("rgb(12, 34, 56)");
            expect((component as any)._ICON_RUNTIME).not.toBeNull();
            const initialViewBox = iconHost?.querySelector("svg")?.getAttribute("viewBox");
            component.set("prop_icon", UiIcons.Src.SymbolExclumationWarning.Definition);
            await waitUntil(() => root.querySelector("component-icon svg")?.getAttribute("viewBox") !== initialViewBox);

            document.body.querySelector("input")?.blur();
            icon?.dispatchEvent(new MouseEvent("click", {bubbles: true, cancelable: true}));
            expect(document.activeElement).toBe(input);
        } finally {
            component.dispose();
        }
    });
});
