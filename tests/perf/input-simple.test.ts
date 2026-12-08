// @vitest-environment jsdom
import {afterEach, describe, expect, it, vi} from "vitest";
import "@/framework";
import "@/ui_components/lists";
import * as UiCategory from "@/ui_categories";
import * as CoreConfig from "@/core_configs";
import * as UtilStyle from "@/util_styles";

afterEach(() => {
    document.body.innerHTML = "";
});

describe("ComponentInputSimple", () => {
    it("updates value and fires change, focus, blur, and clear callbacks", () => {
        const change = vi.fn();
        const focus = vi.fn();
        const blur = vi.fn();
        const inputSimple = UiCategory.UI.Simples.InputSimple({
            prop_inputName: "email",
            prop_inputType: "email" as any,
            prop_inputPlaceholder: "name@example.com",
            prop_inputValue: "initial",
        }, {INPUT_CHANGE: change, INPUT_FOCUS: focus, INPUT_BLUR: blur});
        const root = inputSimple.getElement() as HTMLElement;
        document.body.appendChild(root);

        const input = root.querySelector("input") as HTMLInputElement;
        const border = root.querySelector('[data-part-name="part-border"]') as HTMLElement;
        expect(input.name).toBe("email");
        expect(input.value).toBe("initial");
        expect(input.placeholder).toBe("name@example.com");

        input.focus();
        expect(focus).toHaveBeenCalledTimes(1);
        expect(border.style.borderColor).toBe("var(--secondaryColor1)");

        input.value = "user@example.com";
        input.dispatchEvent(new Event("input", {bubbles: true}));
        expect(inputSimple.get("prop_inputValue")).toBe("user@example.com");
        expect(change).toHaveBeenCalledTimes(1);

        input.blur();
        expect(blur).toHaveBeenCalledTimes(1);

        const clearButton = root.querySelector(".component-input-simple-clear");
        expect(clearButton).not.toBeNull();
        const clearSvg = clearButton?.querySelector<SVGSVGElement>('svg[role="img"]');
        expect(clearSvg).not.toBeNull();
        expect(clearSvg?.getAttribute("aria-label")).not.toBeNull();
        expect(clearSvg?.getAttribute("viewBox")).toBe("0 0 24 24");
        clearButton?.dispatchEvent(new MouseEvent("click", {bubbles: true}));
        expect(input.value).toBe("");
        expect(inputSimple.get("prop_inputValue")).toBeNull();
        expect(change).toHaveBeenCalledTimes(2);

        inputSimple.dispose();
    });

    it("hides the clear control while disabled", () => {
        const inputSimple = UiCategory.UI.Simples.InputSimple({prop_inputDisable: true});
        const root = inputSimple.getElement() as HTMLElement;
        document.body.appendChild(root);
        expect((root.querySelector(".component-input-simple-clear") as HTMLElement).style.display).toBe("none");
        const input = root.querySelector("input") as HTMLInputElement;
        expect(input.disabled).toBe(true);
        const clearSide = CoreConfig.Settings.DirectionRtl.get() ? "paddingLeft" : "paddingRight";
        const padding = UtilStyle.Css_Padding(CoreConfig.Settings.SizeName.get());
        expect(input.style[clearSide]).toBe(padding);
        inputSimple.set("prop_inputDisable", false);
        const clear = root.querySelector(".component-input-simple-clear") as HTMLElement;
        expect(clear.style.display).toBe("block");
        expect(input.style[clearSide]).toBe(`calc(${clear.style.width} + ${padding})`);
        inputSimple.set("prop_inputDisable", true);
        expect(input.style[clearSide]).toBe(padding);
        inputSimple.dispose();
    });

    it.each(["ltr", "rtl"])("reserves the clear side independently of %s input text direction", (direction) => {
        const originalRtl = CoreConfig.Settings.DirectionRtl.get();
        const inputSimple = UiCategory.UI.Simples.InputSimple({prop_inputStyles: {direction}});
        const root = inputSimple.getElement() as HTMLElement;
        document.body.appendChild(root);
        const input = root.querySelector("input") as HTMLInputElement;
        const clear = root.querySelector(".component-input-simple-clear") as HTMLElement;
        try {
            for (const rtl of [true, false, true]) {
                CoreConfig.Settings.DirectionRtl.set(rtl);
                expect(root.style.direction).toBe(rtl ? "rtl" : "ltr");
                expect(input.style.direction).toBe(direction);
                expect(clear.style.insetInlineEnd).toBe("0");
                const padding = UtilStyle.Css_Padding(CoreConfig.Settings.SizeName.get());
                expect(input.style[rtl ? "paddingLeft" : "paddingRight"]).toBe(`calc(${clear.style.width} + ${padding})`);
                expect(input.style[rtl ? "paddingRight" : "paddingLeft"]).toBe(padding);
            }
        } finally {
            inputSimple.dispose();
            CoreConfig.Settings.DirectionRtl.set(originalRtl);
        }
    });

    it("keeps every corner rounded by default", () => {
        const inputSimple = UiCategory.UI.Simples.InputSimple({});
        const root = inputSimple.getElement() as HTMLElement;
        document.body.appendChild(root);
        const border = root.querySelector('[data-part-name="part-border"]') as HTMLElement;
        expect(border.style.borderTopLeftRadius).toBe("var(--borderRadiusMedium)");
        expect(border.style.borderBottomLeftRadius).toBe("var(--borderRadiusMedium)");
        expect(border.style.borderTopRightRadius).toBe("var(--borderRadiusMedium)");
        expect(border.style.borderBottomRightRadius).toBe("var(--borderRadiusMedium)");
        inputSimple.dispose();
    });
});
