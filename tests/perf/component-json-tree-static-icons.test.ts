// @vitest-environment jsdom
import {describe, expect, it} from "vitest";
import {ComponentJsonTree} from "../../src/framework/module_ui/module_components/lists/componentJsonTree/ComponentJsonTree";

describe("ComponentJsonTree static icons", () => {
    it("renders independent accessible SVGs for expand, collapse, and copy controls", () => {
        const tree = new ComponentJsonTree({
            prop_data: {nested: {value: 1}, other: true},
            prop_initialExpandDepth: 1,
            prop_showSearch: false,
            prop_showExpandControls: false,
            prop_showCopyButton: false,
        } as any);

        try {
            const element = tree.getElement() as HTMLElement;
            document.body.append(element);

            const toggles = Array.from(element.querySelectorAll<HTMLButtonElement>("button[data-node-toggle]"));
            expect(toggles).toHaveLength(2);
            for (const toggle of toggles) {
                const svg = toggle.querySelector(":scope > svg");
                expect(svg).not.toBeNull();
                expect(svg?.getAttribute("aria-hidden")).toBe("true");
                expect(svg?.getAttribute("focusable")).toBe("false");
                expect(svg?.style.width).toBe("14px");
                expect(svg?.style.height).toBe("14px");
            }

            const nestedToggle = element.querySelector<HTMLButtonElement>('button[data-node-toggle][data-path="$/nested"]');
            expect(nestedToggle?.getAttribute("aria-expanded")).toBe("false");
            nestedToggle?.click();
            const expandedNestedToggle = element.querySelector<HTMLButtonElement>('button[data-node-toggle][data-path="$/nested"]');
            expect(expandedNestedToggle?.getAttribute("aria-expanded")).toBe("true");
            expect(expandedNestedToggle?.querySelector(":scope > svg")).not.toBeNull();

            const copyButtons = Array.from(element.querySelectorAll<HTMLButtonElement>('button[data-part-name="part-json-tree-copy-node"]'));
            expect(copyButtons.length).toBeGreaterThan(0);
            for (const button of copyButtons) {
                const svg = button.querySelector(":scope > svg");
                expect(svg).not.toBeNull();
                expect(svg?.getAttribute("aria-hidden")).toBe("true");
                expect(svg?.getAttribute("focusable")).toBe("false");
                expect(svg?.style.width).toBe("15px");
                expect(svg?.style.height).toBe("15px");
            }
        } finally {
            tree.dispose();
        }
    });
});
