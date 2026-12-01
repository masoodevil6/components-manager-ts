// @vitest-environment jsdom
import {afterEach, describe, expect, it, vi} from "vitest";
import "@/framework";
import "@/ui_components/lists";
import * as UiCategory from "@/ui_categories";
import * as UiIcons from "@/ui_icons";
import * as CoreConfig from "@/core_configs";

afterEach(() => {
    document.body.innerHTML = "";
});

async function waitUntil(predicate: () => boolean): Promise<void> {
    for (let attempt = 0; attempt < 200; attempt++) {
        if (predicate()) return;
        await new Promise((resolve) => setTimeout(resolve, 5));
    }
    expect(predicate()).toBe(true);
}

describe("ComponentInput", () => {
    it("composes ComponentInputSimple and forwards input events and value", async () => {
        const change = vi.fn();
        const focus = vi.fn();
        const blur = vi.fn();
        const inputComponent = UiCategory.UI.Inputs.Input({
            prop_name: "email",
            prop_value: "initial",
            prop_labelTitle: "Email",
            prop_type: "email" as any,
            prop_placeholder: "name@example.com",
            prop_icon: UiIcons.Src.FileApplication.Definition,
            prop_btnAddStatus: true,
            prop_btnAddTitle: "Add",
            prop_btnAddWidth: 96,
        }, {INPUT_CHANGE: change, INPUT_FOCUS: focus, INPUT_BLUR: blur});
        const root = inputComponent.getElement() as HTMLElement;
        const form = document.createElement("form");
        form.appendChild(root);
        document.body.appendChild(form);

        await waitUntil(() => root.querySelector("component-label") !== null);
        expect(root.querySelector("component-label")).not.toBeNull();
        expect(root.querySelector("label")).toBeNull();
        const forms = root.querySelectorAll('[data-part-name="part-input-form"]');
        expect(forms).toHaveLength(1);
        expect(forms[0].querySelector("component-icon")).not.toBeNull();
        expect(forms[0].querySelector("component-input-simple")).not.toBeNull();
        expect(forms[0].querySelector("button")).not.toBeNull();
        expect((forms[0] as HTMLElement).style.display).toBe("flex");
        expect((forms[0] as HTMLElement).style.flexDirection).toBe("row");
        expect((forms[0] as HTMLElement).style.width).toBe("");
        const iconElement = forms[0].querySelector("component-icon") as HTMLElement;
        const inputComponentElement = forms[0].querySelector("component-input-simple") as HTMLElement;
        const addButton = forms[0].querySelector("button") as HTMLButtonElement;
        expect(iconElement.style.width).toContain("var(--paddingMedium)");
        expect(iconElement.style.width).toContain("var(--heightMedium)");
        expect(iconElement.style.height).toContain("var(--paddingMedium)");
        expect(iconElement.style.height).toContain("var(--heightMedium)");
        expect(inputComponentElement.style.width).toContain("96px");
        expect(inputComponentElement.style.width).toContain("var(--heightMedium)");
        expect(inputComponentElement.style.width).toContain("var(--paddingMedium)");
        expect(inputComponentElement.style.width).not.toContain("+ )");
        expect(addButton.style.width).toBe("96px");
        expect(addButton.style.height).toContain("var(--paddingMedium)");
        expect(addButton.style.height).toContain("var(--heightMedium)");
        const input = root.querySelector("input") as HTMLInputElement;
        expect(input).not.toBeNull();
        expect(input.name).toBe("email");
        expect(input.type).toBe("email");
        expect(input.value).toBe("initial");
        expect(new FormData(form).get("email")).toBe("initial");
        expect(root.querySelectorAll("input")).toHaveLength(1);

        (root.querySelector("[data-part-name='part-border']") as HTMLElement).click();
        expect(document.activeElement).toBe(input);

        input.focus();
        expect(focus).toHaveBeenCalledTimes(1);
        input.value = "person@example.com";
        input.dispatchEvent(new Event("input", {bubbles: true}));
        expect(inputComponent.get("prop_value")).toBe("person@example.com");
        expect(change).toHaveBeenCalledTimes(1);
        input.blur();
        expect(blur).toHaveBeenCalledTimes(1);

        const inputIcon = root.querySelector("component-icon");
        input.blur();
        (inputIcon?.querySelector("i") as HTMLElement).click();
        expect(document.activeElement).toBe(input);

        inputComponent.dispose();
    });

    it("shows the add action only when enabled and forwards its click", async () => {
        const click = vi.fn();
        const inputComponent = UiCategory.UI.Inputs.Input({
            prop_btnAddStatus: true,
            prop_btnAddTitle: "Add",
            prop_btnAddWidth: 96,
            prop_value: "ready",
        }, {CLICK_BUTTON: click});
        const root = inputComponent.getElement() as HTMLElement;
        document.body.appendChild(root);
        await waitUntil(() => root.querySelector("button") !== null);
        const button = root.querySelector("button");
        expect(button).not.toBeNull();
        button?.click();
        expect(click).toHaveBeenCalledTimes(1);
        inputComponent.dispose();

        const disabledInput = UiCategory.UI.Inputs.Input({prop_btnAddStatus: true, prop_isDisable: true});
        const disabledRoot = disabledInput.getElement() as HTMLElement;
        document.body.appendChild(disabledRoot);
        expect(disabledRoot.querySelector("button")).toBeNull();
        disabledInput.dispose();
    });

    it("uses direction-specific corners without an icon and switches the flat side when an icon is present", async () => {
        const originalDirection = CoreConfig.Settings.DirectionRtl.get();
        try {
            CoreConfig.Settings.DirectionRtl.set(false);
            const ltr = UiCategory.UI.Inputs.Input({prop_icon: UiIcons.Src.FileApplication.Definition});
            const ltrRoot = ltr.getElement() as HTMLElement;
            document.body.appendChild(ltrRoot);
            await waitUntil(() => ltrRoot.querySelector("component-input-simple [data-part-name='part-border']") !== null);
            const ltrBorder = ltrRoot.querySelector("component-input-simple [data-part-name='part-border']") as HTMLElement;
            expect(ltrBorder.style.borderTopLeftRadius).toBe("var(--borderRadiusMedium)");
            expect(ltrBorder.style.borderBottomLeftRadius).toBe("var(--borderRadiusMedium)");
            expect(ltrBorder.style.borderTopRightRadius).toBe("0px");
            expect(ltrBorder.style.borderBottomRightRadius).toBe("0px");
            ltr.dispose();

            CoreConfig.Settings.DirectionRtl.set(true);
            const rtl = UiCategory.UI.Inputs.Input({prop_icon: UiIcons.Src.FileApplication.Definition});
            const rtlRoot = rtl.getElement() as HTMLElement;
            document.body.appendChild(rtlRoot);
            await waitUntil(() => rtlRoot.querySelector("component-input-simple [data-part-name='part-border']") !== null);
            const rtlBorder = rtlRoot.querySelector("component-input-simple [data-part-name='part-border']") as HTMLElement;
            expect(rtlBorder.style.borderTopLeftRadius).toBe("0px");
            expect(rtlBorder.style.borderBottomLeftRadius).toBe("0px");
            expect(rtlBorder.style.borderTopRightRadius).toBe("var(--borderRadiusMedium)");
            expect(rtlBorder.style.borderBottomRightRadius).toBe("var(--borderRadiusMedium)");
            rtl.dispose();

            CoreConfig.Settings.DirectionRtl.set(false);
            const ltrNoIcon = UiCategory.UI.Inputs.Input({});
            const ltrNoIconRoot = ltrNoIcon.getElement() as HTMLElement;
            document.body.appendChild(ltrNoIconRoot);
            await waitUntil(() => ltrNoIconRoot.querySelector("component-input-simple [data-part-name='part-border']") !== null);
            const ltrNoIconBorder = ltrNoIconRoot.querySelector("component-input-simple [data-part-name='part-border']") as HTMLElement;
            expect(ltrNoIconBorder.style.borderTopLeftRadius).toBe("0px");
            expect(ltrNoIconBorder.style.borderBottomLeftRadius).toBe("0px");
            expect(ltrNoIconBorder.style.borderTopRightRadius).toBe("var(--borderRadiusMedium)");
            expect(ltrNoIconBorder.style.borderBottomRightRadius).toBe("var(--borderRadiusMedium)");
            ltrNoIcon.dispose();

            CoreConfig.Settings.DirectionRtl.set(true);
            const rtlNoIcon = UiCategory.UI.Inputs.Input({});
            const rtlNoIconRoot = rtlNoIcon.getElement() as HTMLElement;
            document.body.appendChild(rtlNoIconRoot);
            await waitUntil(() => rtlNoIconRoot.querySelector("component-input-simple [data-part-name='part-border']") !== null);
            const rtlNoIconBorder = rtlNoIconRoot.querySelector("component-input-simple [data-part-name='part-border']") as HTMLElement;
            expect(rtlNoIconBorder.style.borderTopLeftRadius).toBe("var(--borderRadiusMedium)");
            expect(rtlNoIconBorder.style.borderBottomLeftRadius).toBe("var(--borderRadiusMedium)");
            expect(rtlNoIconBorder.style.borderTopRightRadius).toBe("0px");
            expect(rtlNoIconBorder.style.borderBottomRightRadius).toBe("0px");
            rtlNoIcon.dispose();
        } finally {
            CoreConfig.Settings.DirectionRtl.set(originalDirection);
        }
    });
});
