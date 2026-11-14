// @vitest-environment jsdom
import {afterEach, describe, expect, it, vi} from "vitest";
import "./setup";
import {ComponentInputDescriptionSimple} from "../../src/framework/module_ui/module_components/lists/componentInputDescriptionSimple/ComponentInputDescriptionSimple";

const mounted: ComponentInputDescriptionSimple[] = [];

afterEach(() => {
    mounted.splice(0).forEach((component) => component.dispose());
    document.body.replaceChildren();
    vi.restoreAllMocks();
});

describe("ComponentInputDescriptionSimple clear icon", () => {
    it("preserves the icon hosts and clears the textarea when clicked", () => {
        vi.spyOn(console, "log").mockImplementation(() => {});
        vi.spyOn(console, "debug").mockImplementation(() => {});
        const component = new ComponentInputDescriptionSimple({
            prop_inputName: "description",
            prop_inputValue: "Initial text",
        } as any);
        mounted.push(component);
        document.body.appendChild(component.getElement());

        const root = component.getElement();
        const textarea = root.querySelector("textarea") as HTMLTextAreaElement;
        const clear = root.querySelector<HTMLElement>(".component-input-description-simple-clear");
        const iconHost = clear?.querySelector<HTMLElement>("component-icon[data-part-name='part-component']");
        const icon = iconHost?.querySelector<HTMLElement>("[data-part-name='part-icon']");
        const svg = iconHost?.querySelector<SVGSVGElement>("svg");

        expect(textarea.value).toBe("Initial text");
        expect(clear?.style.width).not.toBe("");
        expect(iconHost).not.toBeNull();
        expect(iconHost?.querySelector("component-structure")?.style.height).toBe("100%");
        expect(icon?.style.cursor).toBe("pointer");
        expect(svg?.getAttribute("aria-label")).not.toBeNull();
        expect(svg?.getAttribute("viewBox")).toBe("0 0 24 24");
        expect(svg?.style.height).toContain("--heightMedium");

        icon?.dispatchEvent(new MouseEvent("click", {bubbles: true, cancelable: true}));
        expect(textarea.value).toBe("");
        expect(component.get("prop_inputValue")).toBeNull();
    });

    it("keeps the clear icon hidden and input unchanged while disabled", () => {
        vi.spyOn(console, "log").mockImplementation(() => {});
        vi.spyOn(console, "debug").mockImplementation(() => {});
        const component = new ComponentInputDescriptionSimple({
            prop_inputValue: "Keep this",
            prop_inputDisable: true,
        } as any);
        mounted.push(component);
        document.body.appendChild(component.getElement());

        const clear = component.getElement().querySelector<HTMLElement>(".component-input-description-simple-clear");
        expect(clear?.style.display).toBe("none");
        clear?.querySelector<HTMLElement>("[data-part-name='part-icon']")?.click();
        expect((component.getElement().querySelector("textarea") as HTMLTextAreaElement).value).toBe("Keep this");
    });
});
