// @vitest-environment jsdom
import {describe, expect, it} from "vitest";
import * as CoreObservable from "@/core_observable";
import * as UiCategory from "@/ui_categories";
import * as CoreConfig from "@/core_configs";

const create = (config: any = {}, methods: any = {}) =>
    UiCategory.UI.Contents.PageInit.PageNumber(config, methods);

describe("page number", () => {
    it("renders the visible range around the selected page", () => {
        const component = create({prop_pageSelected: 5, prop_pageTotal: 20, prop_pageGap: 2});
        const root = component.getElement() as HTMLElement;
        const labels = Array.from(root.querySelectorAll("button")).map((b) => b.textContent?.trim());
        expect(labels).toEqual(["", "3", "4", "5", "6", "7", ""]);
        component.dispose();
    });

    it("navigates with the next arrow and emits CHANGE_PAGE", () => {
        const seen: number[] = [];
        const component = create(
            {prop_pageSelected: 2, prop_pageTotal: 10},
            {CHANGE_PAGE: (_event: Event, dataArgs: any) => seen.push(dataArgs.PAGE)},
        );
        const root = component.getElement() as HTMLElement;
        const buttons = root.querySelectorAll("button");
        const next = buttons[buttons.length - 1] as HTMLButtonElement;
        next.click();
        expect(component.get("prop_pageSelected")).toBe(3);
        expect(seen).toEqual([3]);
        component.dispose();
    });

    it("hides the previous arrow on the first page and the next arrow on the last page", () => {
        const first = create({prop_pageSelected: 1, prop_pageTotal: 5});
        const firstRoot = first.getElement() as HTMLElement;
        const firstButtons = firstRoot.querySelectorAll("button");
        expect((firstButtons[0] as HTMLElement).style.display).toBe("none");
        expect((firstButtons[firstButtons.length - 1] as HTMLElement).style.display).not.toBe("none");
        first.dispose();

        const last = create({prop_pageSelected: 5, prop_pageTotal: 5});
        const lastRoot = last.getElement() as HTMLElement;
        const lastButtons = lastRoot.querySelectorAll("button");
        expect((lastButtons[lastButtons.length - 1] as HTMLElement).style.display).toBe("none");
        last.dispose();
    });

    it("reacts to an observable page value", () => {
        const page = new CoreObservable.App(2);
        const component = create({prop_pageSelected: page, prop_pageTotal: 9, prop_pageGap: 1});
        const root = component.getElement() as HTMLElement;
        expect(root.textContent).toContain("3");
        page.set(8);
        expect(root.textContent).toContain("9");
        component.dispose();
    });

    it("keeps rendering after disposal stable", () => {
        const page = new CoreObservable.App(2);
        const component = create({prop_pageSelected: page, prop_pageTotal: 9});
        const root = component.getElement() as HTMLElement;
        component.dispose();
        page.set(9);
        expect(root.textContent).not.toContain("9");
    });

    it("follows the configured direction", () => {
        const direction = CoreConfig.Settings.DirectionRtl.observable();
        const previous = direction.get();
        try {
            direction.set(false);
            const ltr = create({prop_pageSelected: 3, prop_pageTotal: 8});
            expect((ltr.getElement() as HTMLElement).querySelector("button svg")).not.toBeNull();
            ltr.dispose();
            direction.set(true);
            const rtl = create({prop_pageSelected: 3, prop_pageTotal: 8});
            expect((rtl.getElement() as HTMLElement).querySelector("button svg")).not.toBeNull();
            rtl.dispose();
        } finally {
            direction.set(previous);
        }
    });
});
