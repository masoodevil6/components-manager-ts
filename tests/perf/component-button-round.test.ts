// @vitest-environment jsdom
import {describe, expect, it, vi} from "vitest";
import * as CoreObservable from "@/core_observable";
import * as UiCategory from "@/ui_categories";
import * as UiIcons from "@/ui_icons";
import {Examples as ButtonRoundExamples} from "@/framework/module_ui/module_components/lists/componentButtonRound/examples";

describe("componentButtonRound", () => {
    it("renders ComponentBorder with ComponentIcon above its bold title and forwards clicks once", async () => {
        const clicked = vi.fn();
        const title = new CoreObservable.App("Set up");
        const buttonPadding = new CoreObservable.App("10px");
        const button = UiCategory.UI.Fetch.Inputs.V1.ButtonRound({
            prop_btnTitle: title,
            prop_buttonPadding: buttonPadding,
            prop_btnIcon: UiIcons.Src.FileSetting.Definition,
        }, {
            CLICK: clicked,
        });

        try {
            const root = button.getElement() as HTMLElement;
            document.body.append(root);
            await vi.waitFor(() => expect(root.querySelector("component-icon")).not.toBeNull());

            const nativeButton = root.querySelector("button") as HTMLButtonElement;
            expect(nativeButton).not.toBeNull();
            expect(nativeButton.getAttribute("aria-label")).toBe("Set up");
            expect(nativeButton.style.flexDirection).toBe("column");
            expect(root.querySelector("b")?.textContent).toBe("Set up");
            const titleElement = root.querySelector<HTMLElement>("b");
            expect(titleElement?.style.color).toBe("var(--primaryColor3)");

            nativeButton.dispatchEvent(new MouseEvent("mouseenter"));
            expect(titleElement?.style.color).toBe("var(--primaryColor1)");
            nativeButton.dispatchEvent(new MouseEvent("mouseleave"));
            expect(titleElement?.style.color).toBe("var(--primaryColor3)");

            const circle = root.querySelector<HTMLElement>('[data-part-name="part-border"]');
            expect(circle).not.toBeNull();
            expect(circle?.style.borderRadius).toBe("100%");
            expect(circle?.style.width).toBe(circle?.style.height);
            expect(circle?.style.padding).toBe("10px");
            expect(circle?.style.alignSelf).toBe("center");
            expect(circle?.style.borderColor).toBe("var(--primaryColor3)");

            circle!.dispatchEvent(new MouseEvent("mouseenter"));
            expect(circle?.style.borderColor).toBe("var(--primaryColor1)");
            circle!.dispatchEvent(new MouseEvent("mouseleave"));
            expect(circle?.style.borderColor).toBe("var(--primaryColor3)");

            circle!.dispatchEvent(new MouseEvent("click", {bubbles: true, cancelable: true}));
            expect(clicked).toHaveBeenCalledTimes(1);
            expect(clicked.mock.calls[0]?.[2]?.TITLE).toBe("Set up");

            title.set("Open settings");
            buttonPadding.set("12px");
            await vi.waitFor(() => expect(circle?.style.padding).toBe("12px"));
            await vi.waitFor(() => expect(root.querySelector("b")?.textContent).toBe("Open settings"));
            expect(nativeButton.getAttribute("aria-label")).toBe("Open settings");
        } finally {
            button.dispose();
        }
    });

    it("does not activate while disabled and uses aria label when the title is empty", async () => {
        const clicked = vi.fn();
        const button = UiCategory.UI.Fetch.Inputs.V1.ButtonRound({
            prop_btnTitle: "",
            prop_btnAriaLabel: "Set up",
            prop_btnIcon: UiIcons.Src.FileSetting.Definition,
            prop_btnDisabled: true,
        }, {
            CLICK: clicked,
        });

        try {
            const root = button.getElement() as HTMLElement;
            document.body.append(root);
            await vi.waitFor(() => expect(root.querySelector('[data-part-name="part-border"]')).not.toBeNull());
            const nativeButton = root.querySelector("button") as HTMLButtonElement;
            expect(nativeButton.disabled).toBe(true);
            expect(nativeButton.getAttribute("aria-label")).toBe("Set up");
            expect(root.querySelector("b")).toBeNull();
            expect(root.querySelector<HTMLElement>('[data-part-name="part-border"]')?.style.padding).toBe("10px");

            root.querySelector<HTMLElement>('[data-part-name="part-border"]')!
                .dispatchEvent(new MouseEvent("click", {bubbles: true, cancelable: true}));
            expect(clicked).not.toHaveBeenCalled();
        } finally {
            button.dispose();
        }
    });

    it("uses configurable normal and hover colors for the title and circular border", async () => {
        const titleColor = new CoreObservable.App<string | null>("var(--secondaryColor2)");
        const titleHoverColor = new CoreObservable.App<string | null>("var(--secondaryColor4)");
        const borderColor = new CoreObservable.App<string | null>("var(--primaryColor4)");
        const borderHoverColor = new CoreObservable.App<string | null>("var(--primaryColor2)");
        const button = UiCategory.UI.Fetch.Inputs.V1.ButtonRound({
            prop_btnTitle: "Custom colors",
            prop_btnIcon: UiIcons.Src.FileSetting.Definition,
            prop_btnTitleColor: titleColor,
            prop_btnTitleColor_hover: titleHoverColor,
            prop_btnIconBorderColor: borderColor,
            prop_btnIconBorderColor_hover: borderHoverColor,
        });

        try {
            const root = button.getElement() as HTMLElement;
            document.body.append(root);
            await vi.waitFor(() => expect(root.querySelector('[data-part-name="part-border"]')).not.toBeNull());

            const nativeButton = root.querySelector("button") as HTMLButtonElement;
            const titleElement = root.querySelector<HTMLElement>("b");
            const circle = root.querySelector<HTMLElement>('[data-part-name="part-border"]');
            expect(titleElement?.style.color).toBe("var(--secondaryColor2)");
            expect(circle?.style.borderColor).toBe("var(--primaryColor4)");

            nativeButton.dispatchEvent(new MouseEvent("mouseenter"));
            circle!.dispatchEvent(new MouseEvent("mouseenter"));
            expect(titleElement?.style.color).toBe("var(--secondaryColor4)");
            expect(circle?.style.borderColor).toBe("var(--primaryColor2)");

            titleHoverColor.set("var(--secondaryColor5)");
            borderHoverColor.set("var(--primaryColor1)");
            await vi.waitFor(() => {
                expect(titleElement?.style.color).toBe("var(--secondaryColor5)");
                expect(circle?.style.borderColor).toBe("var(--primaryColor1)");
            });

            nativeButton.dispatchEvent(new MouseEvent("mouseleave"));
            circle!.dispatchEvent(new MouseEvent("mouseleave"));
            expect(titleElement?.style.color).toBe("var(--secondaryColor2)");
            expect(circle?.style.borderColor).toBe("var(--primaryColor4)");
        } finally {
            button.dispose();
        }
    });

    it("arranges multiple round buttons in a wrapping RecyclerView", async () => {
        const root = ButtonRoundExamples.RECYCLER_VIEW.render();
        document.body.append(root);

        try {
            const list = root.querySelector<HTMLElement>('[data-part-name="part-components"]');
            expect(list).not.toBeNull();
            expect(list?.classList.contains("flex-row")).toBe(true);
            expect(list?.classList.contains("flex-wrap")).toBe(true);
            expect(list?.style.gap).toBe("var(--marginMedium)");
            await vi.waitFor(() => expect(root.querySelectorAll("button")).toHaveLength(3));
            expect(Array.from(root.querySelectorAll("b"), (title) => title.textContent)).toEqual([
                "Set up",
                "Search",
                "Open site",
            ]);
        } finally {
            root.remove();
        }
    });
});
