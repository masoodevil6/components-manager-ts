// @vitest-environment jsdom
import {afterEach, describe, expect, it} from "vitest";
import "./setup";
import * as UiIcons from "@/ui_icons";
import {ComponentErrorIsEmpty} from "../../src/framework/module_ui/module_components/lists/componentErrorIsEmpty/ComponentErrorIsEmpty";
import {ComponentWindowConfirm} from "../../src/framework/module_ui/module_components/lists/componentWindowConfirm/ComponentWindowConfirm";

const mountedErrors: ComponentErrorIsEmpty[] = [];
const mountedConfirmations: ComponentWindowConfirm[] = [];

async function waitUntil(predicate: () => boolean): Promise<void> {
    for (let attempt = 0; attempt < 200; attempt++) {
        if (predicate()) return;
        await new Promise((resolve) => setTimeout(resolve, 5));
    }
    expect(predicate()).toBe(true);
}

afterEach(() => {
    mountedErrors.splice(0).forEach((component) => component.dispose());
    mountedConfirmations.splice(0).forEach((component) => {
        component.dispose();
        (component as any)._WINDOW?.dispose?.();
    });
    document.body.replaceChildren();
});

describe("confirmation and empty-state inline icons", () => {
    it("keeps ErrorIsEmpty icon styling and reacts to icon changes", async () => {
        const component = new ComponentErrorIsEmpty({
            prop_icon: UiIcons.Src.UserAccount.Definition,
            prop_iconClass: ["custom-state-icon"],
            prop_iconStyles: {display: "block", color: "rgb(1, 2, 3)"},
        } as any);
        mountedErrors.push(component);
        document.body.append(component.getElement());

        await waitUntil(() => component.getElement().querySelector("component-icon svg") !== null);
        let iconHost = component.getElement().querySelector("component-icon");
        expect(iconHost?.getAttribute("data-part-name")).toBe("part-component");
        expect(iconHost?.querySelector("i")?.classList.contains("custom-state-icon")).toBe(true);
        expect(iconHost?.querySelector("i")?.style.color).toBe("rgb(1, 2, 3)");
        const initialViewBox = iconHost?.querySelector("svg")?.getAttribute("viewBox");

        component.set("prop_icon", null);
        await waitUntil(() => component.getElement().querySelector("component-icon") === null);
        component.set("prop_icon", UiIcons.Src.FileEmpty.Definition);
        await waitUntil(() => component.getElement().querySelector("component-icon svg") !== null);
        iconHost = component.getElement().querySelector("component-icon");
        expect(iconHost?.querySelector("svg")?.getAttribute("viewBox")).not.toBe(initialViewBox);
    });

    it("retains WindowConfirm's icon and message markup", () => {
        const component = new ComponentWindowConfirm({
            prop_icon: UiIcons.Src.UserAccount.Definition,
            prop_message: "Please confirm",
            prop_showCancel: false,
            prop_showAccept: false,
        } as any);
        mountedConfirmations.push(component);
        document.body.append(component.getElement());

        const iconHost = component.getElement().querySelector("component-icon");
        expect(iconHost?.getAttribute("data-part-name")).toBe("part-component");
        expect(iconHost?.querySelector("i svg")).not.toBeNull();
        expect(component.getElement().textContent).toContain("Please confirm");
        const initialViewBox = iconHost?.querySelector("svg")?.getAttribute("viewBox");

        component.set("prop_icon", UiIcons.Src.SymbolExclumationWarning.Definition);
        expect(iconHost?.querySelector("svg")?.getAttribute("viewBox")).not.toBe(initialViewBox);
    });
});
