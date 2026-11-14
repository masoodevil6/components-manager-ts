import {describe, expect, it} from "vitest";
import "./setup";
import * as ComponentMouseScroller from "../../src/framework/module_ui/module_components/lists/componentMouseScroller";
import {MouseScrollerColorMode} from "../../src/framework/module_ui/module_components/lists/componentMouseScroller/Props";

describe("ComponentMouseScroller direct icons", () => {
    it("renders toolbar SVGs without ComponentIcon wrappers and keeps color controls working", () => {
        const component = new ComponentMouseScroller.Component({
            prop_toolsZoomHas: true,
            prop_toolsColorModeHas: true,
            prop_colorMode: MouseScrollerColorMode.LIGHT,
        });
        document.body.appendChild(component.getElement());

        try {
            const root = component.getElement();
            const iconParts = [
                "part-border-content-methods-content-zooming-in",
                "part-border-content-methods-content-zooming-refresh",
                "part-border-content-methods-content-zooming-out",
                "part-border-content-methods-content-coloring-light",
                "part-border-content-methods-content-coloring-dark",
            ];

            iconParts.forEach((partName) => {
                const part = root.querySelector(`[data-part-name="${partName}"]`);
                expect(part?.querySelector("svg"), partName).not.toBeNull();
                expect(part?.querySelector("component-icon"), partName).toBeNull();
            });
            expect(root.querySelector("component-icon")).toBeNull();

            const darkIcon = root.querySelector('[data-part-name="part-border-content-methods-content-coloring-dark"] svg');
            darkIcon?.dispatchEvent(new MouseEvent("click", {bubbles: true, cancelable: true}));
            expect(component.get("prop_colorMode")).toBe(MouseScrollerColorMode.DARK);

            const lightIcon = root.querySelector('[data-part-name="part-border-content-methods-content-coloring-light"] svg');
            lightIcon?.dispatchEvent(new MouseEvent("click", {bubbles: true, cancelable: true}));
            expect(component.get("prop_colorMode")).toBe(MouseScrollerColorMode.LIGHT);
        } finally {
            component.dispose();
        }
    });
});
