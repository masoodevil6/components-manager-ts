import {afterEach, describe, expect, it, vi} from "vitest";
import "./setup";
import * as UiIcons from "@/ui_icons";
import {ComponentWidget} from "../../src/framework/module_ui/module_components/lists/componentWidget/ComponentWidget";

describe("ComponentWidget inline more icon", () => {
    afterEach(() => {
        vi.restoreAllMocks();
        document.body.replaceChildren();
    });

    it("renders the configured icon and opens its link", () => {
        const open = vi.spyOn(window, "open").mockReturnValue(null);
        const widget = new ComponentWidget({
            prop_btnMore_show: true,
            prop_btnMore_icon: UiIcons.Src.FileApplication.Definition,
            prop_btnMore_link: "https://example.test/details",
        } as any);

        try {
            document.body.append(widget.getElement());
            const root = widget.getElement() as HTMLElement;
            const iconHost = root.querySelector<HTMLElement>('[data-part-name="part-icon"]');
            expect(iconHost?.querySelector("svg")).not.toBeNull();

            const click = new MouseEvent("click", {bubbles: true, cancelable: true});
            iconHost?.dispatchEvent(click);
            expect(click.defaultPrevented).toBe(true);
            expect(open).toHaveBeenCalledWith("https://example.test/details", "_blank", "noopener,noreferrer");
        } finally {
            widget.dispose();
        }
    });

    it("does not render the more icon when it is disabled", () => {
        const widget = new ComponentWidget({
            prop_btnMore_show: false,
            prop_btnMore_icon: UiIcons.Src.FileApplication.Definition,
        } as any);

        try {
            document.body.append(widget.getElement());
            expect((widget.getElement() as HTMLElement).querySelector('[data-part-name="part-icon"]')).toBeNull();
        } finally {
            widget.dispose();
        }
    });

    it("does not cancel an icon click when no link is configured", () => {
        const open = vi.spyOn(window, "open").mockReturnValue(null);
        const widget = new ComponentWidget({
            prop_btnMore_show: true,
            prop_btnMore_icon: UiIcons.Src.FileApplication.Definition,
            prop_btnMore_link: null,
        } as any);

        try {
            document.body.append(widget.getElement());
            const iconHost = (widget.getElement() as HTMLElement).querySelector<HTMLElement>('[data-part-name="part-icon"]');
            expect(iconHost?.style.cursor).toBe("default");
            expect(iconHost?.style.opacity).toBe("0.55");

            const click = new MouseEvent("click", {bubbles: true, cancelable: true});
            iconHost?.dispatchEvent(click);
            expect(click.defaultPrevented).toBe(false);
            expect(open).not.toHaveBeenCalled();
        } finally {
            widget.dispose();
        }
    });
});
