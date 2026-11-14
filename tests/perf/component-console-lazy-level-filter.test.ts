import {describe, expect, it} from "vitest";
import "./setup";
import * as ComponentConsole from "../../src/framework/module_ui/module_components/lists/componentConsole/runtime";

describe("ComponentConsole lazy level filter", () => {
    it("does not load tabs while hidden and mounts them when enabled", async () => {
        const component = new ComponentConsole.Component({prop_showLevelFilter: false} as any);

        try {
            document.body.appendChild(component.getElement());

            expect((component as any)._TABS).toBeNull();
            expect((component as any)._TABS_RUNTIME).toBeNull();
            expect((component as any)._TABS_LOAD).toBeNull();

            component.set("prop_showLevelFilter", true);
            const load = (component as any)._TABS_LOAD as Promise<void>;

            expect(load).toBeInstanceOf(Promise);
            await load;

            const tabs = (component as any)._TABS;
            const host = (component as any)._LEVEL_FILTER_HOST as HTMLElement;
            expect(tabs).not.toBeNull();
            expect(host.contains(tabs.getElement())).toBe(true);

            component.set("prop_showLevelFilter", false);
            expect(host.contains(tabs.getElement())).toBe(false);

            component.set("prop_showLevelFilter", true);
            expect(host.contains(tabs.getElement())).toBe(true);
        } finally {
            component.dispose();
        }
    });
});
