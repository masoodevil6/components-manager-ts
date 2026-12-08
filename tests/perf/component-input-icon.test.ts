// @vitest-environment jsdom
import {afterEach, describe, expect, it, vi} from "vitest";
import "@/framework";
import * as Categories from "@/ui_categories";
import {App as Observable} from "@/core_observable";
import {App as Reactive} from "@/core_reactive";
import {ComponentInputIcon} from "../../src/framework/module_ui/module_components/lists/componentInputIcon/ComponentInputIcon";
import type {InputIconValue} from "../../src/framework/module_ui/module_components/lists/componentInputIcon/Props";

const components: ComponentInputIcon[] = [];
afterEach(() => { components.splice(0).forEach((component) => component.dispose()); document.body.replaceChildren(); });
const initial: InputIconValue = {icon: "statusSun", size: 32, primaryColor: "#3b82f6", secondaryColor: "#ffffff"};
function mount(config: ConstructorParameters<typeof ComponentInputIcon>[0] = {}) {
    const change = vi.fn();
    const component = new ComponentInputIcon({prop_name: "icon", prop_value: {...initial}, ...config}, {CHANGE: change});
    components.push(component);
    const form = document.createElement("form");
    form.appendChild(component.getElement());
    document.body.appendChild(form);
    const root = component.getElement() as HTMLElement;
    const trigger = root.querySelector<HTMLButtonElement>('[aria-haspopup="dialog"]')!;
    return {component, root, form, trigger, change};
}
async function open(trigger: HTMLButtonElement) {
    trigger.click();
    await vi.waitFor(() => expect(document.querySelector('[data-icon-id="statusMoon"]')).not.toBeNull(), {timeout: 15000});
    await vi.waitFor(() => expect(trigger.getAttribute("aria-expanded")).toBe("true"));
}
function action(title: string) { document.querySelector<HTMLButtonElement>(`button[title="${title}"]`)!.click(); }
function choose(id: string) { document.querySelector<HTMLButtonElement>(`[data-icon-id="${id}"]`)!.click(); }
function tab(stage: string) {
    const title = stage === "choose" ? "Choose icon" : "Appearance";
    Array.from(document.querySelectorAll<HTMLElement>("b")).find((element) => element.textContent === title)!.click();
}
function panel(stage: string) { return document.querySelector<HTMLElement>(`[data-icon-stage="${stage}"]`)!; }

describe("InputIcon", () => {
    it("uses a custom DOM selector without the default field and confirms or cancels its selection", async () => {
        const selector = document.createElement("button");
        selector.type = "button";
        selector.textContent = "Edit icon";
        const clicked = vi.fn();
        selector.addEventListener("click", clicked);
        const {root, trigger, component, change, form} = mount({prop_menuSelector: selector});
        expect(trigger).toBe(selector);
        expect(root.querySelector('[data-icon-preview="trigger"]')).toBeNull();
        expect(selector.textContent).toBe("Edit icon");
        await open(trigger);
        tab("choose");
        choose("statusMoon");
        action("Cancel");
        expect(component.get("prop_value")).toEqual(initial);
        expect(document.activeElement).toBe(selector);
        await open(trigger);
        tab("choose");
        choose("statusMoon");
        action("Confirm");
        expect(component.get("prop_value")?.icon).toBe("statusMoon");
        expect(JSON.parse(new FormData(form).get("icon") as string).icon).toBe("statusMoon");
        expect(change).toHaveBeenCalledOnce();
        expect(clicked).toHaveBeenCalledTimes(2);
        expect(selector.textContent).toBe("Edit icon");
        component.dispose();
        expect(selector.hasAttribute("aria-haspopup")).toBe(false);
    });

    it("accepts a reactive selector, supports keyboard opening, and respects disabled state", async () => {
        const selector = Reactive.section({children: ["Choose an icon here"]});
        const {trigger, component} = mount({prop_menuSelector: selector, prop_isDisable: true});
        expect(trigger.getAttribute("role")).toBe("button");
        expect(trigger.tabIndex).toBe(0);
        trigger.dispatchEvent(new KeyboardEvent("keydown", {key: "Enter", bubbles: true}));
        expect(trigger.getAttribute("aria-expanded")).toBe("false");
        component.set("prop_isDisable", false);
        trigger.dispatchEvent(new KeyboardEvent("keydown", {key: "Enter", bubbles: true}));
        await vi.waitFor(() => expect(trigger.getAttribute("aria-expanded")).toBe("true"));
        await vi.waitFor(() => expect(document.querySelector('[data-icon-id="statusMoon"]')).not.toBeNull(), {timeout: 15000});
        component.set("prop_isDisable", true);
        expect(trigger.getAttribute("aria-expanded")).toBe("false");
        expect(trigger.getAttribute("aria-disabled")).toBe("true");
    });

    it("registers and previews the committed icon with its color and size in the closed field", async () => {
        expect(Categories.UI.Fetch.Inputs.V1.InputIcon.info.id).toBe("component_input_icon");
        const {root, form, trigger} = mount();
        await vi.waitFor(() => expect(root.querySelector('[data-icon-preview="trigger"] svg')?.getAttribute("width")).toBe("var(--iconSizeXSmall)"));
        expect(root.querySelector('[data-icon-preview="trigger"] [stroke="#3b82f6"]')).not.toBeNull();
        expect(root.querySelector('[data-icon-preview="trigger"] [fill="#ffffff"]')).not.toBeNull();
        expect(trigger.textContent).toContain("Sun");
        expect(JSON.parse(new FormData(form).get("icon") as string)).toEqual(initial);
    });

    it("stages icon, size and nested color selection and commits them together exactly once", async () => {
        const {component, trigger, form, change} = mount();
        await open(trigger);
        expect(panel("appearance").style.display).toBe("grid");
        tab("choose");
        choose("statusMoon");
        tab("appearance");
        const size = document.querySelector<HTMLInputElement>('input[type="number"]')!;
        size.value = "48";
        size.dispatchEvent(new Event("input", {bubbles: true}));
        size.dispatchEvent(new Event("change", {bubbles: true}));
        const colorTrigger = Array.from(document.querySelectorAll<HTMLButtonElement>('[aria-haspopup="dialog"]')).find((button) => button !== trigger)!;
        colorTrigger.click();
        await vi.waitFor(() => expect(colorTrigger.getAttribute("aria-expanded")).toBe("true"));
        document.querySelector<HTMLButtonElement>('[data-color="#ef4444"]')!.click();
        const secondaryTrigger = Array.from(panel("appearance").querySelectorAll<HTMLButtonElement>('[aria-haspopup="dialog"]'))[1];
        secondaryTrigger.click();
        await vi.waitFor(() => expect(secondaryTrigger.getAttribute("aria-expanded")).toBe("true"));
        await vi.waitFor(() => expect(document.querySelectorAll('[data-color="#22c55e"]')).toHaveLength(2));
        Array.from(document.querySelectorAll<HTMLButtonElement>('[data-color="#22c55e"]'))[1].click();
        expect(trigger.getAttribute("aria-expanded")).toBe("true");
        expect(component.get("prop_value")).toEqual(initial);
        expect(JSON.parse(new FormData(form).get("icon") as string)).toEqual(initial);
        action("Confirm");
        expect(component.get("prop_value")).toEqual({icon: "statusMoon", size: 48, primaryColor: "#ef4444", secondaryColor: "#22c55e"});
        expect(change).toHaveBeenCalledOnce();
        expect(change.mock.calls[0][2].VALUE).toEqual(component.get("prop_value"));
        await vi.waitFor(() => {
            const preview = trigger.querySelector('[data-icon-preview="trigger"]');
            expect(preview?.querySelector('[stroke="#ef4444"]')).not.toBeNull();
            expect(preview?.querySelector('[fill="#22c55e"]')).not.toBeNull();
        });
        await open(trigger);
        action("Confirm");
        expect(change).toHaveBeenCalledOnce();
    });

    it("discards drafts on cancel, outside click and Escape", async () => {
        const {component, trigger, change} = mount();
        for (const close of [() => action("Cancel"), () => document.body.click(), () => document.dispatchEvent(new KeyboardEvent("keydown", {key: "Escape", bubbles: true}))]) {
            await open(trigger);
            tab("choose");
            choose("statusMoon");
            close();
            expect(component.get("prop_value")).toEqual(initial);
            expect(trigger.getAttribute("aria-expanded")).toBe("false");
        }
        expect(change).not.toHaveBeenCalled();
    });

    it("searches icons, follows external values and excludes disabled form fields", async () => {
        const value = new Observable<InputIconValue | null>({...initial});
        const {component, root, trigger, form} = mount({prop_value: value});
        await open(trigger);
        tab("choose");
        const search = document.querySelector<HTMLInputElement>('input[placeholder="Search icons…"]')!;
        search.value = "statusMoon";
        search.dispatchEvent(new Event("input", {bubbles: true}));
        search.dispatchEvent(new Event("change", {bubbles: true}));
        expect((document.querySelector('[data-icon-id="statusSun"]') as HTMLElement).style.display).toBe("none");
        expect((document.querySelector('[data-icon-id="statusMoon"]') as HTMLElement).style.display).toBe("flex");
        choose("statusMoon");
        expect((document.querySelector('[data-icon-id="statusSun"]') as HTMLElement).style.display).toBe("none");
        action("Confirm");
        expect(value.get()?.icon).toBe("statusMoon");
        value.set(null);
        expect(value.get()).toBeNull();
        expect(new FormData(form).get("icon")).toBe("");
        value.set({icon: "statusMoon", size: 40, color: "#ef4444"});
        await vi.waitFor(() => {
            const preview = root.querySelector('[data-icon-preview="trigger"]');
            expect(preview?.querySelector('svg')?.getAttribute("width")).toBe("var(--iconSizeXSmall)");
            expect(preview?.querySelector('[stroke="#ef4444"]')).not.toBeNull();
        });
        component.set("prop_isDisable", true);
        expect(trigger.disabled).toBe(true);
        expect(new FormData(form).has("icon")).toBe(false);
    });

    it("navigates icons by keyboard and keeps the outer menu open when Escape closes the color menu", async () => {
        const {trigger, component} = mount();
        await open(trigger);
        tab("choose");
        const option = document.querySelector<HTMLButtonElement>('[data-icon-id="statusMoon"]')!;
        option.focus();
        option.dispatchEvent(new KeyboardEvent("keydown", {key: "ArrowRight", bubbles: true}));
        expect(document.activeElement).not.toBe(option);
        tab("appearance");
        const color = Array.from(document.querySelectorAll<HTMLButtonElement>('[aria-haspopup="dialog"]')).find((button) => button !== trigger)!;
        color.click();
        await vi.waitFor(() => expect(color.getAttribute("aria-expanded")).toBe("true"));
        document.dispatchEvent(new KeyboardEvent("keydown", {key: "Escape", bubbles: true}));
        expect(color.getAttribute("aria-expanded")).toBe("false");
        expect(trigger.getAttribute("aria-expanded")).toBe("true");
        expect(component.get("prop_value")).toEqual(initial);
    });

    it("uses componentTabs without tab action buttons and preserves edits when switching tabs", async () => {
        const {trigger, component, change} = mount({prop_value: null});
        await open(trigger);
        expect(panel("choose").style.display).toBe("grid");
        expect(panel("choose").querySelector('[data-icon-preview]')).toBeNull();
        expect(panel("appearance").style.display).toBe("none");
        expect(document.querySelector('button[title="Continue"]')).toBeNull();
        expect(document.querySelector('button[title="Back"]')).toBeNull();
        expect(document.querySelector('button[title="Clear icon"]')).toBeNull();
        expect(panel("choose").querySelector('button[title="Confirm"]')).toBeNull();
        expect(panel("appearance").querySelector('button[title="Confirm"]')).toBeNull();
        expect(document.querySelector('button[title="Confirm"]')).not.toBeNull();
        expect(document.querySelector('button[title="Cancel"]')).not.toBeNull();
        choose("statusSun");
        expect(panel("choose").style.display).toBe("grid");
        tab("appearance");
        expect(panel("appearance").style.display).toBe("grid");
        const size = panel("appearance").querySelector<HTMLInputElement>('input[type="number"]')!;
        size.value = "64";
        size.dispatchEvent(new Event("input", {bubbles: true}));
        size.dispatchEvent(new Event("change", {bubbles: true}));
        tab("choose");
        expect(panel("choose").style.display).toBe("grid");
        tab("appearance");
        expect(size.value).toBe("64");
        await vi.waitFor(() => expect(panel("appearance").querySelector('[data-icon-preview="menu"] svg')?.getAttribute("width")).toBe("64px"));
        expect(component.get("prop_value")).toBeNull();
        action("Confirm");
        expect(component.get("prop_value")).toEqual({icon: "statusSun", size: 64, primaryColor: null, secondaryColor: null});
        expect(change).toHaveBeenCalledOnce();
    });

    it("reads legacy color as primary and preserves both colors when canceling edits", async () => {
        const {trigger, component} = mount({prop_value: {icon: "statusSun", size: 24, color: "#3b82f6"}});
        await open(trigger);
        const primary = panel("appearance").querySelector<HTMLButtonElement>('[aria-haspopup="dialog"]')!;
        expect(primary.textContent).toContain("Blue");
        primary.click();
        await vi.waitFor(() => expect(primary.getAttribute("aria-expanded")).toBe("true"));
        document.querySelector<HTMLButtonElement>('[data-color="#ef4444"]')!.click();
        document.dispatchEvent(new KeyboardEvent("keydown", {key: "Escape", bubbles: true}));
        expect(component.get("prop_value")).toEqual({icon: "statusSun", size: 24, color: "#3b82f6"});
    });
});
