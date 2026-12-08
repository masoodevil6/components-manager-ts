// @vitest-environment jsdom
import {describe, expect, it} from "vitest";
import * as CoreObservable from "@/core_observable";
import * as UiCategory from "@/ui_categories";
import * as CoreConfig from "@/core_configs";

const create = (config: any = {}) => UiCategory.UI.Contents.PageInit.PageData(config);

describe("page data", () => {
    it("renders the English summary by default in LTR", () => {
        const direction = CoreConfig.Settings.DirectionRtl.observable();
        const previous = direction.get();
        try {
            direction.set(false);
            const component = create({prop_fromData: 1, prop_toData: 10, prop_totalData: 240});
            const text = (component.getElement() as HTMLElement).textContent ?? "";
            expect(text).toContain("1");
            expect(text).toContain("10");
            expect(text).toContain("240");
            expect(text).toContain("To");
            expect(text).toContain("of");
            component.dispose();
        } finally {
            direction.set(previous);
        }
    });

    it("uses Persian labels when the language is selected", () => {
        const component = create({prop_fromData: 1, prop_toData: 10, prop_totalData: 240, prop_langSelected: "fa"});
        const text = (component.getElement() as HTMLElement).textContent ?? "";
        expect(text).toContain("تا");
        expect(text).toContain("از");
        component.dispose();
    });

    it("updates reactively from an observable total", () => {
        const total = new CoreObservable.App(120);
        const component = create({prop_fromData: 1, prop_toData: 10, prop_totalData: total, prop_langSelected: "en"});
        const root = component.getElement() as HTMLElement;
        expect(root.textContent).toContain("120");
        total.set(360);
        expect(root.textContent).toContain("360");
        component.dispose();
    });
});
