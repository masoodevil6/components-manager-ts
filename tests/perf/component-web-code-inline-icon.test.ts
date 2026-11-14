import {afterEach, describe, expect, it} from "vitest";
import "./setup";
import * as CoreObservable from "@/core_observable";
import {ComponentWebCode} from "../../src/framework/module_ui/module_components/lists/componentWebCode/ComponentWebCode";

describe("ComponentWebCode inline icon", () => {
    afterEach(() => document.body.replaceChildren());

    it("keeps the SVG, reactive class, and reactive styles", () => {
        const iconClass = new CoreObservable.App<string[]>(["web-code-test-icon"]);
        const iconStyles = new CoreObservable.App<Record<string, string>>({opacity: "0.42"});
        const component = new ComponentWebCode({
            prop_show: true,
            prop_iconClass: iconClass as any,
            prop_iconStyles: iconStyles as any,
            prop_btnRetryHas: false,
            prop_hasBtnClose: false,
        } as any);

        try {
            document.body.append(component.getElement());
            const root = component.getElement() as HTMLElement;
            const iconHost = root.querySelector<HTMLElement>('[data-part-name="part-icon"]');
            const svg = iconHost?.querySelector("svg");
            expect(svg).not.toBeNull();
            expect(svg?.style.maxWidth).toBe("250px");
            expect(svg?.style.maxHeight).toBe("250px");
            expect(iconHost?.classList.contains("web-code-test-icon")).toBe(true);
            expect(iconHost?.style.opacity).toBe("0.42");

            const click = new MouseEvent("click", {bubbles: true, cancelable: true});
            iconHost?.dispatchEvent(click);
            expect(click.defaultPrevented).toBe(false);

            iconClass.set(["web-code-updated-icon"]);
            iconStyles.set({opacity: "0.2"});
            expect(iconHost?.classList.contains("web-code-test-icon")).toBe(false);
            expect(iconHost?.classList.contains("web-code-updated-icon")).toBe(true);
            expect(iconHost?.style.opacity).toBe("0.2");
        } finally {
            component.dispose();
        }
    });

    it("renders the empty content when no icon is configured", () => {
        const component = new ComponentWebCode({
            prop_show: true,
            prop_icon: null,
            prop_btnRetryHas: false,
            prop_hasBtnClose: false,
        } as any);

        try {
            document.body.append(component.getElement());
            expect((component.getElement() as HTMLElement).querySelector('[data-part-name="part-icon"]')).toBeNull();
        } finally {
            component.dispose();
        }
    });
});
