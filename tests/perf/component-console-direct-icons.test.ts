import {describe, expect, it} from "vitest";
import "./setup";
import * as ComponentConsole from "../../src/framework/module_ui/module_components/lists/componentConsole/runtime";

describe("ComponentConsole direct icon definitions", () => {
    it("renders its toolbar controls without the aggregate icon registry", async () => {
        const component = new ComponentConsole.Component({
            prop_entries: [{level: "error", value: "failure"}],
            prop_showLevelFilter: false,
        } as any);

        try {
            document.body.appendChild(component.getElement());
            await (component as any)._BUTTON_LOAD;
            const toolbar = component.getElement().querySelector('[data-part-name="part-console-header"]');
            expect(toolbar).not.toBeNull();
            expect(toolbar?.querySelectorAll("svg").length).toBeGreaterThan(0);
            expect(component.getElement().querySelector('[data-part-name="part-console-output"]')).not.toBeNull();
        } finally {
            component.dispose();
        }
    });
});
