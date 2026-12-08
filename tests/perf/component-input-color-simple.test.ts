// @vitest-environment jsdom
import {afterEach, describe, expect, it, vi} from "vitest";
import "@/framework";
import {ComponentInputColorSimple} from "@/ui_components/lists/componentInputColorSimple/ComponentInputColorSimple";
import {InputColorSimplePalette} from "@/ui_components/lists/componentInputColorSimple/Palette";
import {App as Observable} from "@/core_observable";
import * as Categories from "@/ui_categories";

const components: ComponentInputColorSimple[] = [];
afterEach(() => { components.splice(0).forEach((component) => component.dispose()); document.body.replaceChildren(); });

function mount(config: ConstructorParameters<typeof ComponentInputColorSimple>[0] = {}, change = vi.fn()) {
    const component = new ComponentInputColorSimple(config, {CHANGE: change});
    components.push(component);
    const form = document.createElement("form");
    form.appendChild(component.getElement());
    document.body.appendChild(form);
    return {component, form, change, root: component.getElement() as HTMLElement};
}

async function open(root: HTMLElement) {
    root.querySelector<HTMLButtonElement>('[aria-haspopup="dialog"]')!.click();
    await vi.waitFor(() => expect(root.querySelector('[aria-haspopup="dialog"]')?.getAttribute("aria-expanded")).toBe("true"), {timeout: 10000});
}
const select = (_root: HTMLElement, color: string) => document.querySelector<HTMLButtonElement>(`[data-color="${color}"]`)!.click();
const action = (_root: HTMLElement, title: string) => document.querySelector<HTMLButtonElement>(`button[title="${title}"]`)!.click();

describe("InputColorSimple", () => {
    it("registers under Inputs v1 and exposes exactly 16 unique colors", () => {
        expect(InputColorSimplePalette).toHaveLength(16);
        expect(new Set(InputColorSimplePalette.map(({value}) => value)).size).toBe(16);
        expect(Categories.UI.Fetch.Inputs.V1.InputColorSimple.info.id).toBe("component_input_color_simple");
    });

    it("keeps a draft until confirmed, submits only the committed HEX, and avoids duplicate changes", async () => {
        const {root, component, form, change} = mount({prop_name: "color", prop_value: "#FFF"});
        expect(component.get("prop_value")).toBe("#ffffff");
        expect(new FormData(form).get("color")).toBe("#ffffff");
        await open(root);
        await vi.waitFor(() => expect(document.querySelectorAll('[role="radio"]')).toHaveLength(16));
        const palette = document.querySelector('[data-part-name="part-input-color-simple-palette"]')!;
        expect(palette.textContent).not.toMatch(/#[0-9a-f]{6}/i);
        expect(palette.querySelector('button[title="Copy HEX"]')).toBeNull();
        expect(document.querySelector('[data-color="#ffffff"]')?.getAttribute("aria-label")).toBe("White");
        select(root, "#8b5cf6");
        expect(component.get("prop_value")).toBe("#ffffff");
        expect(new FormData(form).get("color")).toBe("#ffffff");
        action(root, "Confirm");
        expect(component.get("prop_value")).toBe("#8b5cf6");
        expect(new FormData(form).get("color")).toBe("#8b5cf6");
        expect(change).toHaveBeenCalledOnce();
        expect(change.mock.calls[0][2].COLOR).toBe("#8b5cf6");
        await open(root);
        select(root, "#8b5cf6");
        action(root, "Confirm");
        expect(change).toHaveBeenCalledOnce();
    });

    it("discards drafts on cancel, outside click, and Escape", async () => {
        const {root, component, change} = mount({prop_value: "#3b82f6"});
        for (const close of [() => action(root, "Cancel"), () => document.body.click(), () => document.dispatchEvent(new KeyboardEvent("keydown", {key: "Escape", bubbles: true}))]) {
            await open(root);
            select(root, "#ef4444");
            close();
            expect(component.get("prop_value")).toBe("#3b82f6");
            expect(root.querySelector('[aria-haspopup="dialog"]')?.getAttribute("aria-expanded")).toBe("false");
        }
        expect(change).not.toHaveBeenCalled();
    });

    it("commits immediately, supports reactive external changes, and clears to null", async () => {
        const value = new Observable<string | null>("#ffffff");
        const {root, component, form, change} = mount({prop_value: value, prop_name: "color", prop_confirmSelection: false});
        await open(root);
        select(root, "#ef4444");
        expect(value.get()).toBe("#ef4444");
        expect(new FormData(form).get("color")).toBe("#ef4444");
        value.set("#22c55e");
        expect(root.querySelector('[aria-haspopup="dialog"]')?.textContent).toContain("Green");
        expect(change).toHaveBeenCalledOnce();
        await open(root);
        action(root, "Clear color");
        expect(component.get("prop_value")).toBeNull();
        expect(value.get()).toBeNull();
    });

    it("rejects out-of-palette values and excludes disabled fields from form data", () => {
        const {root, component, form} = mount({prop_value: "#123456", prop_name: "color"});
        expect(root.textContent).toContain("Choose a color from the palette");
        expect(root.querySelector('[aria-invalid="true"]')).not.toBeNull();
        expect(new FormData(form).get("color")).toBe("");
        component.set("prop_isDisable", true);
        expect(new FormData(form).has("color")).toBe(false);
        expect(root.querySelector<HTMLButtonElement>('[aria-haspopup="dialog"]')?.disabled).toBe(true);
    });

    it("moves focus with arrow keys without committing and returns focus on Escape", async () => {
        const {root, change} = mount({prop_value: "#ffffff"});
        await open(root);
        const first = document.querySelector<HTMLButtonElement>('[data-color="#ffffff"]')!;
        first.focus();
        first.dispatchEvent(new KeyboardEvent("keydown", {key: "ArrowRight", bubbles: true}));
        expect(document.activeElement?.getAttribute("data-color")).toBe("#64748b");
        expect(change).not.toHaveBeenCalled();
        document.dispatchEvent(new KeyboardEvent("keydown", {key: "Escape", bubbles: true}));
        expect(document.activeElement).toBe(root.querySelector('[aria-haspopup="dialog"]'));
    });
});
