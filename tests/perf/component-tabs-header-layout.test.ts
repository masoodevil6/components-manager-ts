import {afterEach, describe, expect, it} from "vitest";
import "./setup";
import * as ComponentTabs from "../../src/framework/module_ui/module_components/lists/componentTabs/runtime";

afterEach(() => document.body.replaceChildren());

describe("ComponentTabs intrinsic header layout", () => {
    it.each(["float", "full_width"])("keeps long titles separate from icons in %s view", (view) => {
        const tabs = new ComponentTabs.Component({
            prop_tabsView: view,
            prop_borderMinWidth: "fit-content",
            prop_borderStyles: {width: "fit-content"},
            prop_titleStyles: {whiteSpace: "nowrap"},
            prop_tabs: [{id: "deleted", title: "لیست سایت‌های حذف‌شده با عنوان طولانی", body: "Report", icon: {
                title: "Deleted", description: "Deleted records", viewBoxX: 24, viewBoxY: 24, render: () => [],
            }}],
        } as any);
        try {
            document.body.appendChild(tabs.getElement());
            const header = tabs.getElement().querySelector<HTMLElement>('[data-part-name="part-form-tabs-border-content"]')!;
            const title = header.querySelector<HTMLElement>('[data-part-name="part-form-tabs-border-content-title"]')!;
            const icon = header.querySelector<HTMLElement>('[data-part-name="part-form-tabs-border-content-icon"]')!;
            expect(header.style.display).toBe("flex");
            expect(header.classList.contains("row")).toBe(false);
            expect(header.style.height).toBe("");
            expect(header.style.minHeight).not.toBe("");
            expect(title.classList.contains("col-7")).toBe(false);
            expect(parseFloat(title.style.minWidth)).toBe(0);
            expect(title.style.whiteSpace).toBe("nowrap");
            expect(title.style.textOverflow).toBe("ellipsis");
            expect(icon.classList.contains("col-5")).toBe(false);
            expect(icon.style.flex).toBe("0 0 auto");
            expect(icon.querySelector("svg")).not.toBeNull();
            expect(header.style.position).toBe("relative");
        } finally {
            tabs.dispose();
        }
    });

    it("does not reserve an empty icon column for text-only tabs", () => {
        const tabs = new ComponentTabs.Component({prop_tabs: [{id: "plain", title: "Text only", body: "Body"}]} as any);
        try {
            document.body.appendChild(tabs.getElement());
            expect(tabs.getElement().querySelector('[data-part-name="part-form-tabs-border-content-title"]')?.textContent).toBe("Text only");
            expect(tabs.getElement().querySelector('[data-part-name="part-form-tabs-border-content-icon"]')).toBeNull();
        } finally {
            tabs.dispose();
        }
    });
});
