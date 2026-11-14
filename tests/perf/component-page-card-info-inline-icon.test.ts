// @vitest-environment jsdom
import {afterEach, describe, expect, it, vi} from "vitest";
import "./setup";
import * as UiIcons from "@/ui_icons";
import {ComponentPageCardInfo} from "../../src/framework/module_ui/module_components/lists/componentPageCardInfo/ComponentPageCardInfo";

const mounted: ComponentPageCardInfo[] = [];

afterEach(() => {
    mounted.splice(0).forEach((component) => component.dispose());
    document.body.replaceChildren();
    vi.restoreAllMocks();
});

describe("ComponentPageCardInfo inline icon", () => {
    it("keeps the standard icon hosts and reactive sizing", () => {
        vi.spyOn(console, "log").mockImplementation(() => {});
        vi.spyOn(console, "debug").mockImplementation(() => {});
        const component = new ComponentPageCardInfo({
            prop_icon: UiIcons.Src.FileApplication.Definition,
            prop_iconSize: 64,
            prop_iconColor: "rgb(12, 34, 56)",
            prop_hasBtn: false,
        } as any);
        mounted.push(component);
        document.body.appendChild(component.getElement());

        const iconHost = component.getElement().querySelector<HTMLElement>("component-icon[data-part-name='part-component']");
        const icon = iconHost?.querySelector<HTMLElement>("i");
        expect(iconHost).not.toBeNull();
        expect(iconHost?.querySelector("[data-part-name='part-structure']")).not.toBeNull();
        expect(iconHost?.querySelector("svg")?.getAttribute("width")).toBe("64px");
        expect(iconHost?.querySelector("svg")?.getAttribute("height")).toBe("64px");
        expect(icon?.classList.contains("d-block")).toBe(true);
        expect(iconHost?.style.width).toBe("64px");
        expect(icon?.style.color).toBe("rgb(12, 34, 56)");

        const firstSvg = iconHost?.querySelector("svg")?.outerHTML;
        component.set("prop_icon", UiIcons.Src.UserAccount.Definition);
        expect(iconHost?.querySelector("svg")?.outerHTML).not.toBe(firstSvg);

        component.set("prop_iconSize", 80);
        expect(iconHost?.style.width).toBe("80px");
        expect(iconHost?.querySelector("svg")?.getAttribute("width")).toBe("80px");

    });

    it("does not render an icon when none is configured", () => {
        vi.spyOn(console, "log").mockImplementation(() => {});
        vi.spyOn(console, "debug").mockImplementation(() => {});
        const component = new ComponentPageCardInfo({prop_hasBtn: false} as any);
        mounted.push(component);
        document.body.appendChild(component.getElement());

        expect(component.getElement().querySelector("component-icon[data-part-name='part-component']")).toBeNull();
    });

    it("keeps the button icon and click callback working with the deferred button runtime", async () => {
        vi.spyOn(console, "log").mockImplementation(() => {});
        vi.spyOn(console, "debug").mockImplementation(() => {});
        const onClick = vi.fn();
        const component = new ComponentPageCardInfo({
            prop_icon: UiIcons.Src.FileApplication.Definition,
            prop_titleBtn: "Open",
        } as any, {CLICK: onClick} as any);
        mounted.push(component);
        document.body.appendChild(component.getElement());

        const button = component.getElement().querySelector<HTMLButtonElement>("button");
        expect(button).not.toBeNull();
        await vi.waitFor(() => expect(button?.querySelector("svg")).not.toBeNull());
        button?.click();
        expect(onClick).toHaveBeenCalledTimes(1);
    });
});
