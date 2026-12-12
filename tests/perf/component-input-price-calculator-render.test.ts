// @vitest-environment jsdom
import {afterEach, describe, expect, it} from "vitest";
import {ComponentInputPrice} from "../../src/framework/module_ui/module_components/lists/componentInputPrice/ComponentInputPrice";

const mounted: ComponentInputPrice[] = [];
function create() {
    const component = new ComponentInputPrice({
        prop_hasRules: false,
        prop_labelShow: false,
        prop_value: 10,
        prop_calculator: [{name: "double", title: "Double", coefficient: 2, extension: " USD"}],
        prop_calculatorColor: "red",
    });
    mounted.push(component);
    document.body.append(component.getElement());
    return component;
}
const result = (component: ComponentInputPrice) => component.getElement().querySelector<HTMLElement>('[data-calc-name="double"]')!;
afterEach(() => {
    mounted.splice(0).forEach((component) => component.dispose());
    document.body.replaceChildren();
});

describe("InputPrice calculator rendering", () => {
    it("keeps calculator result elements on 200 amount and color changes", () => {
        const component = create();
        const original = result(component);
        const originalRow = original.parentElement;
        for (let i = 0; i < 200; i++) {
            component.set("prop_value", i);
            component.set("prop_calculatorColor", i % 2 ? "blue" : "red");
        }
        expect(result(component)).toBe(original);
        expect(original.parentElement).toBe(originalRow);
        expect(original.textContent).toBe("398");
        expect(original.style.color).toBe("blue");
        component.set("prop_value", null);
        expect(original.textContent).toBe("0");
        component.set("prop_calculatorColor", null);
        expect(original.style.color).toBe("");
    });

    it("replaces changed calculator definitions and stops old result computations", () => {
        const component = create();
        const previous = result(component);
        component.set("prop_calculator", [{name: "double", title: "Triple", coefficient: 3, extension: " EUR"}]);
        const current = result(component);
        expect(current).not.toBe(previous);
        expect(current.textContent).toBe("30");
        expect(current.parentElement!.textContent).toContain("Triple");
        expect(current.parentElement!.textContent).toContain("EUR");
        const oldText = previous.textContent;
        component.set("prop_value", 20);
        expect(previous.textContent).toBe(oldText);
        expect(current.textContent).toBe("60");
        component.set("prop_calculator", []);
        expect(result(component)).toBeNull();
        component.set("prop_calculator", [{name: "double"}]);
        expect(result(component).textContent).toBe("20");
    });

    it("keeps numeric subscriptions bounded over definition replacements and releases them on disposal", () => {
        const component = create();
        const numeric = (component as any)._NUMERIC_VALUE;
        const count = () => numeric._subscribers.size;
        const before = count();
        for (let i = 0; i < 200; i++) component.set("prop_calculator", [{name: "double", coefficient: i}]);
        expect(count()).toBe(before);
        component.set("prop_calculator", null);
        expect(count()).toBe(before - 1);
        component.dispose();
        expect(count()).toBe(0);
    });
});
