// @vitest-environment jsdom
import {afterEach, describe, expect, it} from "vitest";
import "@/framework";
import "@/ui_components/lists";
import * as UiCategory from "@/ui_categories";

const mounted: Array<{dispose: () => void}> = [];

afterEach(() => {
    mounted.splice(0).forEach((component) => component.dispose());
    document.body.replaceChildren();
});

describe("ComponentSelectCustomSimple chevron", () => {
    it("renders the standard chevron SVG and preserves its click behavior", () => {
        const select = UiCategory.UI.Simples.SelectCustomSimple({
            prop_selectOptions: [{id: 1, prefix: "A", name: "Apple"}],
        }) as any;
        mounted.push(select);
        const root = select.getElement() as HTMLElement;
        document.body.appendChild(root);

        const iconPart = root.querySelector<HTMLElement>('[data-part-name="part-select-custom-simple-header-icon"]');
        const svg = iconPart?.querySelector<SVGSVGElement>("svg");
        expect(svg?.getAttribute("aria-label")).not.toBeNull();
        expect(svg?.getAttribute("viewBox")).toBe("0 0 24 24");
        expect(svg?.querySelector("path")?.getAttribute("d")).toBe("M6 9l6 6 6-6");

        const icon = iconPart?.querySelector("i");
        const click = new MouseEvent("click", {cancelable: true});
        icon?.dispatchEvent(click);
        expect(click.defaultPrevented).toBe(true);
    });
});
