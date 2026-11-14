// @vitest-environment jsdom
import {afterEach, describe, expect, it, vi} from "vitest";
import "@/framework";
import "@/ui_components/lists";
import * as UiCategory from "@/ui_categories";

afterEach(() => {
    document.body.innerHTML = "";
});

describe("ComponentSelectCustomSimple", () => {
    it("opens, searches, selects an option, and synchronizes the form value", async () => {
        const change = vi.fn();
        const searchChange = vi.fn();
        const opened = vi.fn();
        const closed = vi.fn();
        const select = UiCategory.UI.Simples.SelectCustomSimple({
            prop_selectName: "fruit",
            prop_selectPlaceholder: "Choose a fruit",
            prop_selectOptions: [
                {id: 1, prefix: "A", name: "Apple"},
                {id: 2, prefix: "B", name: "Banana"},
            ],
        }, {SELECT_CHANGE: change, SELECT_SEARCH: searchChange, SELECT_OPEN: opened, SELECT_CLOSE: closed});
        const root = select.getElement() as HTMLElement;
        document.body.appendChild(root);
        expect((select as any)._OPTIONS_LIST).toBeNull();
        expect((select as any)._SEARCH_INPUT).toBeNull();
        expect((select as any)._SEARCH_INPUT_RUNTIME).toBeNull();
        expect((select as any)._SEARCH_INPUT_RUNTIME_PROMISE).toBeNull();

        const submittedValue = root.querySelector('input[type="hidden"]') as HTMLInputElement;
        expect(submittedValue).not.toBeNull();
        expect(submittedValue.name).toBe("fruit");
        const header = root.querySelector('[data-part-name="part-select-custom-simple-header"]') as HTMLElement;
        const border = header.querySelector('[data-part-name="part-border"]') as HTMLElement;
        expect(border.style.transition).toBe("background-color 1000ms, color 1000ms, border-color 1000ms");
        expect(border.style.display).toBe("flow-root");
        expect(border.style.opacity).toBe("1");
        expect(border.style.borderTopLeftRadius).toBe("var(--borderRadiusMedium)");
        expect(border.style.borderTopWidth).toBe("var(--borderWidthMedium)");
        expect(border.style.getPropertyPriority("border-top-width")).toBe("important");
        expect(border.style.borderColor).toBe("var(--primaryColor1)");
        expect(border.style.backgroundColor).toBe("var(--shanColor1)");
        expect(root.querySelector('[data-part-name="part-selector-position"]')).toBeNull();
        expect(root.querySelector('[data-part-name="part-select-custom-simple-header-icon"] svg path')?.getAttribute("d")).toBe("M6 9l6 6 6-6");
        header.click();

        for (let attempt = 0; attempt < 100 && !(select as any)._FLOAT_MENU?._IS_SHOW; attempt++) {
            await new Promise((resolve) => setTimeout(resolve, 0));
        }
        for (let attempt = 0; attempt < 100 && !(select as any)._OPTIONS_LIST; attempt++) {
            await new Promise((resolve) => setTimeout(resolve, 0));
        }
        for (let attempt = 0; attempt < 100 && !(select as any)._SEARCH_INPUT; attempt++) {
            await new Promise((resolve) => setTimeout(resolve, 0));
        }
        expect((select as any)._OPTIONS_LIST).not.toBeNull();
        expect((select as any)._SEARCH_INPUT).not.toBeNull();
        expect((select as any)._SEARCH_INPUT_RUNTIME).not.toBeNull();
        expect(root.querySelector('[data-part-name="part-select-custom-simple-header-icon"] svg path')?.getAttribute("d")).toBe("M6 15l6-6 6 6");
        const position = root.querySelector('[data-part-name="part-selector-position"]') as HTMLElement;
        expect(position.querySelector(".d-none")).toBeNull();

        const search = root.querySelector('input[type="text"]') as HTMLInputElement;
        expect(search).not.toBeNull();
        search.value = "ban";
        search.dispatchEvent(new Event("input", {bubbles: true}));
        expect(searchChange).toHaveBeenCalledTimes(1);
        expect(root.textContent).not.toContain("Apple");

        const option = Array.from(root.querySelectorAll('[data-part-name="part-select-custom-simple-option"]'))
            .find((element) => element.textContent?.includes("Banana")) as HTMLElement;
        expect(option).toBeDefined();
        const optionBorder = option.querySelector('[data-part-name="part-border"]') as HTMLElement;
        expect(optionBorder).not.toBeNull();
        optionBorder.click();
        expect((select as any)._IS_OPEN.get()).toBe(false);
        expect((select as any)._FLOAT_MENU._IS_SHOW).toBe(false);
        expect(root.querySelector('[data-part-name="part-select-custom-simple-header-icon"] svg path')?.getAttribute("d")).toBe("M6 9l6 6 6-6");

        expect(select.get("prop_selectValue")).toBe(2);
        expect((root.querySelector('input[type="hidden"]') as HTMLInputElement).value).toBe("2");
        expect(change).toHaveBeenCalledTimes(1);
        expect(opened).toHaveBeenCalledTimes(1);
        expect(closed).toHaveBeenCalledTimes(1);
        select.dispose();
    });

    it("does not create a submitted value or open when disabled", () => {
        const select = UiCategory.UI.Simples.SelectCustomSimple({
            prop_selectDisable: true,
            prop_selectName: "fruit",
            prop_selectOptions: [{id: 1, prefix: "A", name: "Apple"}],
        });
        const root = select.getElement() as HTMLElement;
        document.body.appendChild(root);
        expect(root.querySelector('input[type="hidden"]')).toBeNull();
        (root.querySelector('[data-part-name="part-select-custom-simple-header"]') as HTMLElement).click();
        expect(root.querySelector('input[type="text"]')).toBeNull();
        expect((select as any)._SEARCH_INPUT_RUNTIME_PROMISE).toBeNull();
        select.dispose();
    });

    it("closes on Escape and outside click", async () => {
        const closed = vi.fn();
        const select = UiCategory.UI.Simples.SelectCustomSimple({
            prop_selectOptions: [{id: 1, prefix: "A", name: "Apple"}],
        }, {SELECT_CLOSE: closed});
        const root = select.getElement() as HTMLElement;
        document.body.appendChild(root);
        const header = root.querySelector('[data-part-name="part-select-custom-simple-header"]') as HTMLElement;

        header.dispatchEvent(new KeyboardEvent("keydown", {key: "Enter", bubbles: true}));
        for (let attempt = 0; attempt < 100 && !(select as any)._FLOAT_MENU?._IS_SHOW; attempt++) {
            await new Promise((resolve) => setTimeout(resolve, 0));
        }
        document.dispatchEvent(new KeyboardEvent("keydown", {key: "Escape", bubbles: true}));
        header.click();
        document.body.dispatchEvent(new MouseEvent("click", {bubbles: true}));

        expect(closed).toHaveBeenCalledTimes(2);
        select.dispose();
    });
});
