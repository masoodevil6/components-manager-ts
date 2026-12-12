// @vitest-environment jsdom
import {afterEach, expect, it, vi} from "vitest";
import {ComponentSelectionCard} from "../../src/framework/module_ui/module_components/lists/componentSelectionCard/ComponentSelectionCard";
import {Definition as HomeIcon} from "../../src/framework/module_ui/module_icons/src/panelHome/Definition";

const instances: ComponentSelectionCard[] = [];
const create = (config = {}, methods = {}) => {
    const card = new ComponentSelectionCard(config, methods);
    instances.push(card);
    document.body.append(card.getElement());
    return {card, button: card.getElement().querySelector<HTMLButtonElement>("button")!};
};
afterEach(() => {
    instances.splice(0).forEach(card => card.dispose());
    document.body.replaceChildren();
});

it("emits once per activation without toggling or changing the card", () => {
    const select = vi.fn();
    const {button} = create({prop_title: "Home", prop_buttonTitle: "Choose"}, {SELECT: select});
    expect(button.type).toBe("button");
    expect(button.style.border).toBe("2px solid currentcolor");
    expect(button.querySelector("[data-selection-indicator]")?.textContent).toBe("✓");
    expect(button.hasAttribute("aria-pressed")).toBe(false);
    const initial = button.outerHTML;
    button.querySelector<HTMLElement>("[data-selection-action]")!.click();
    expect(button.outerHTML).toBe(initial);
    expect(select).toHaveBeenCalledTimes(1);
    button.click();
    expect(button.outerHTML).toBe(initial);
    expect(select).toHaveBeenCalledTimes(2);
});

it("reacts to content updates and prevents disabled activation", () => {
    const select = vi.fn();
    const {card, button} = create({}, {SELECT: select});
    card.set("prop_title", "Updated title");
    expect(button.querySelector("[data-selection-title]")!.textContent).toBe("Updated title");
    expect(select).not.toHaveBeenCalled();
    card.set("prop_disabled", true);
    expect(button.disabled).toBe(true);
    button.click();
    expect(select).not.toHaveBeenCalled();
});

it("keeps decorations stable across activations and accepts reactive icon definitions", () => {
    const {card, button} = create({prop_icon: HomeIcon, prop_decorationIcons: [HomeIcon], prop_decorationSeed: 32});
    expect(button.querySelector("[data-selection-main-icon] svg")).not.toBeNull();
    const layouts = () => [...button.querySelectorAll<HTMLElement>("[data-selection-decoration]")].map(element => element.style.cssText);
    const initial = layouts();
    expect(initial).toHaveLength(7);
    button.click();
    expect(layouts()).toEqual(initial);
    card.set("prop_decorationSeed", 33);
    expect(layouts()).not.toEqual(initial);
    expect(button.querySelector<HTMLElement>("[data-selection-decoration]")!.style.left).not.toBe("19%");
    card.set("prop_decorationIcons", []);
    expect(layouts()).toHaveLength(0);
    card.set("prop_icon", null);
    expect(button.querySelector("[data-selection-main-icon] svg")).toBeNull();
});

it("randomizes each card automatically while allowing a reproducible consumer seed", () => {
    const random = vi.spyOn(Math, "random");
    try {
        random.mockReturnValueOnce(0.1);
        const first = create({prop_decorationIcons: [HomeIcon]});
        random.mockReturnValueOnce(0.9);
        const second = create({prop_decorationIcons: [HomeIcon]});
        const layout = (button: HTMLElement) => [...button.querySelectorAll<HTMLElement>("[data-selection-decoration]")].map(element => element.style.cssText);
        const initial = layout(first.button);
        expect(initial).not.toEqual(layout(second.button));
        first.card.set("prop_title", "Changed");
        first.button.click();
        first.card.set("prop_decorationIcons", [HomeIcon]);
        expect(layout(first.button)).toEqual(initial);
        first.card.set("prop_decorationSeed", 42);
        second.card.set("prop_decorationSeed", 42);
        expect(layout(first.button)).toEqual(layout(second.button));
    } finally {
        random.mockRestore();
    }
});
