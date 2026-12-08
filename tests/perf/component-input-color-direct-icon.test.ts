import {describe, expect, it} from "vitest";
import "./setup";
import * as ComponentInputColor from "@/ui_components/lists/componentInputColor/runtime";
import {colorSelector} from "@/ui_components/lists/componentInputColor/Props";

describe("ComponentInputColor inline icons", () => {
    it("renders the compact color control instead of stringifying a nested observable", () => {
        const component = new ComponentInputColor.Component({
            prop_colorSelector: colorSelector.COLOR,
            prop_value: "#336699",
        });

        try {
            const root = component.getElement();
            expect(root.textContent).not.toContain("[object Object]");
            const swatch = root.querySelector<HTMLElement>("[data-part-name='part-input-color-form-color-box']");
            expect(swatch).not.toBeNull();
            expect(swatch?.style.backgroundColor).toBe("rgb(51, 102, 153)");
        } finally {
            component.dispose();
        }
    });

    it("renders the empty swatch icon directly and reacts when a color is set", () => {
        const component = new ComponentInputColor.Component({
            prop_colorSelector: colorSelector.COLOR,
            prop_value: null,
        } as any);

        try {
            document.body.appendChild(component.getElement());

            const icon = component.getElement().querySelector("component-icon > component-structure > i[data-part-name='part-icon']");
            expect(icon?.querySelector("svg")).not.toBeNull();
            expect((component as any)._FORM_EMPTY.get()).toBe(true);

            (component as any)._FORM_EMPTY.set(false);

            expect(component.getElement().querySelector("component-icon > component-structure > i[data-part-name='part-icon'] svg")).toBeNull();
        } finally {
            component.dispose();
        }
    });

    it("keeps the clear icon click behavior", () => {
        const component = new ComponentInputColor.Component({
            prop_colorSelector: colorSelector.COLOR,
            prop_value: "#336699",
        } as any);
        const icon = (component as any).renderClearIcon({"data-part-name": "part-input-color-icon-clear"}, {});

        try {
            document.body.appendChild(icon.getElement());
            (component as any)._FORM_EMPTY.set(false);

            const glyph = icon.getElement().querySelector("i[data-part-name='part-icon']") as HTMLElement;
            const event = new MouseEvent("click", {bubbles: true, cancelable: true});
            glyph.dispatchEvent(event);

            expect(event.defaultPrevented).toBe(true);
            expect((component as any)._FORM_EMPTY.get()).toBe(true);
            expect(component.get("prop_value")).toBe("");
        } finally {
            component.dispose();
        }
    });
});
