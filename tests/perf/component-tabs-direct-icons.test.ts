import {describe, expect, it} from "vitest";
import "./setup";
import * as ComponentTabs from "../../src/framework/module_ui/module_components/lists/componentTabs/runtime";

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
});
