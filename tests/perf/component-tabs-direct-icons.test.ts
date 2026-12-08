import {afterEach, describe, expect, it} from "vitest";
import "./setup";
import * as CoreConfig from "@/core_configs";
import * as UtilConst from "@/util_consts";
import * as ComponentTabs from "../../src/framework/module_ui/module_components/lists/componentTabs/runtime";

let originalSize: any;
let originalDirection: boolean | undefined;

afterEach(() => {
    if (originalSize !== undefined) {
        CoreConfig.Settings.SizeName.set(originalSize);
        originalSize = undefined;
    }
    if (originalDirection !== undefined) {
        CoreConfig.Settings.DirectionRtl.set(originalDirection);
        originalDirection = undefined;
    }
    document.body.replaceChildren();
});

describe("ComponentTabs direct icons", () => {
    it("renders tab icons directly without creating ComponentIcon wrappers", () => {
        const textTabs = new ComponentTabs.Component({
            prop_tabs: [{id: "plain", title: "Plain", body: "Text only"}],
        } as any);

        try {
            document.body.appendChild(textTabs.getElement());
            expect(textTabs.getElement().querySelector("svg")).toBeNull();
            expect(textTabs.getElement().querySelector("component-icon")).toBeNull();
        } finally {
            textTabs.dispose();
        }

        const iconDefinition = {
            title: "Sample",
            description: "Sample tab icon",
            viewBoxX: 24,
            viewBoxY: 24,
            render: () => [],
        };
        const iconTabs = new ComponentTabs.Component({
            prop_tabs: [{id: "icon", title: "With icon", icon: iconDefinition as any, body: "Icon tab"}],
            prop_tabSelected: "icon",
        } as any);

        try {
            document.body.appendChild(iconTabs.getElement());
            const iconHost = iconTabs.getElement().querySelector('[data-part-name="part-form-tabs-border-content-icon"]');
            expect(iconHost?.querySelector("svg")).not.toBeNull();
            expect(iconHost?.querySelector('[title="With icon"]')).not.toBeNull();
            expect(iconTabs.getElement().querySelector("component-icon")).toBeNull();
        } finally {
            iconTabs.dispose();
        }
    });

    it("updates icon sizing when the global size changes", () => {
        originalSize = CoreConfig.Settings.SizeName.get();
        const tabs = new ComponentTabs.Component({
            prop_tabs: [{id: "icon", title: "With icon", icon: {
                title: "Sample",
                description: "Sample tab icon",
                viewBoxX: 24,
                viewBoxY: 24,
                render: () => [],
            } as any, body: "Icon tab"}],
            prop_tabSelected: "icon",
        } as any);

        try {
            document.body.appendChild(tabs.getElement());
            const initialWidth = tabs.getElement().querySelector("svg")?.getAttribute("width");
            const nextSize = originalSize === UtilConst.Sizes.L ? UtilConst.Sizes.M : UtilConst.Sizes.L;
            CoreConfig.Settings.SizeName.set(nextSize);
            expect(tabs.getElement().querySelector("svg")?.getAttribute("width")).not.toBe(initialWidth);
        } finally {
            tabs.dispose();
        }
    });

    it("floats tabs toward the inline end in RTL and LTR", async () => {
        originalDirection = CoreConfig.Settings.DirectionRtl.get();
        CoreConfig.Settings.DirectionRtl.set(false);

        const tabs = new ComponentTabs.Component({
            prop_tabsView: "float",
            prop_tabs: [
                {id: "first", title: "First", body: "First tab"},
                {id: "second", title: "Second", body: "Second tab"},
            ],
        } as any);

        try {
            document.body.appendChild(tabs.getElement());
            const tabList = tabs.getElement().querySelector<HTMLElement>('[data-part-name="part-form-tabs"]');
            const firstTab = tabList?.children[0] as HTMLElement | undefined;

            await vi.waitFor(() => expect(firstTab?.classList.contains("float-start")).toBe(true));

            CoreConfig.Settings.DirectionRtl.set(true);
            await vi.waitFor(() => {
                expect(firstTab?.classList.contains("float-end")).toBe(true);
                expect(firstTab?.classList.contains("float-start")).toBe(false);
            });
        } finally {
            tabs.dispose();
        }
    });
});
