import {afterEach, describe, expect, it, vi} from "vitest";
import "./setup";
import {ComponentListSelectedScroller} from "../../src/framework/module_ui/module_components/lists/componentListSelectedScroller/ComponentListSelectedScroller";

afterEach(() => document.body.replaceChildren());

describe("ComponentListSelectedScroller close icon", () => {
    it("preserves the icon host, custom style, and item deletion behavior", () => {
        const deleteItem = vi.fn();
        const component = new ComponentListSelectedScroller({
            prop_list: [{id: "first", title: "First", canDelete: true}],
            prop_value: ["first"],
            prop_listIconCloseClass: ["custom-close-icon"],
            prop_listIconCloseStyles: {color: "rgb(12, 34, 56)"},
        } as any, {DELETE_ITEM: deleteItem} as any);

        try {
            const root = component.getElement();
            document.body.appendChild(root);
            const iconHost = root.querySelector<HTMLElement>("component-icon");
            const icon = iconHost?.querySelector<HTMLElement>("[data-part-name='part-icon']");
            const svg = iconHost?.querySelector<SVGSVGElement>("svg");
            const bubbledClick = vi.fn();
            root.addEventListener("click", bubbledClick);

            expect(iconHost?.getAttribute("data-part-name")).toBe("part-component");
            expect(iconHost?.querySelector("component-structure")).not.toBeNull();
            expect(icon).not.toBeNull();
            expect(icon?.classList.contains("custom-close-icon")).toBe(true);
            expect(icon?.style.cursor).toBe("pointer");
            expect(icon?.style.color).toBe("rgb(12, 34, 56)");
            expect(svg?.getAttribute("viewBox")).toBe("0 0 24 24");
            expect(svg?.getAttribute("width")).toBe("var(--iconSizeSmall)");

            const event = new MouseEvent("click", {bubbles: true, cancelable: true});
            icon?.dispatchEvent(event);

            expect(event.defaultPrevented).toBe(true);
            expect(bubbledClick).not.toHaveBeenCalled();
            expect(deleteItem).toHaveBeenCalledTimes(1);
            expect(component.get("prop_value")).toEqual([]);
            expect(root.querySelector("component-icon")).toBeNull();
        } finally {
            component.dispose();
        }
    });
});
