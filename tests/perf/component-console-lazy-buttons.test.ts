import {describe, expect, it} from "vitest";
import "./setup";
import * as ComponentConsole from "../../src/framework/module_ui/module_components/lists/componentConsole/runtime";

describe("ComponentConsole lazy button runtime", () => {
    it("loads the shared button runtime after construction and preserves clear/copy controls", async () => {
        const component = new ComponentConsole.Component({prop_showLevelFilter: false} as any);

        try {
            document.body.appendChild(component.getElement());
            expect((component as any)._BUTTON_RUNTIME).toBeNull();

            const load = (component as any)._BUTTON_LOAD as Promise<unknown>;
            expect(load).toBeInstanceOf(Promise);
            await load;

            const clearHost = component.getElement().querySelector('[data-part-name="part-console-clear-button-host"]');
            const output = component.getElement().querySelector('[data-part-name="part-console-output"]');
            const clearButton = (component as any)._CLEAR_BUTTON;
            const copyButton = (component as any)._COPY_BUTTON;
            expect(clearHost?.contains(clearButton.getElement())).toBe(true);
            expect(output?.contains(copyButton.getElement())).toBe(true);

            component.set("prop_showClearButton", false);
            expect(clearHost?.contains(clearButton.getElement())).toBe(false);
            expect((clearHost as HTMLElement).style.display).toBe("none");

            component.set("prop_showClearButton", true);
            expect(clearHost?.contains(clearButton.getElement())).toBe(true);
            expect((clearHost as HTMLElement).style.display).toBe("flex");
        } finally {
            component.dispose();
        }
    });

    it("does not mount button controls after disposal while the runtime is loading", async () => {
        const component = new ComponentConsole.Component({prop_showLevelFilter: false} as any);
        const load = (component as any)._BUTTON_LOAD as Promise<unknown>;
        component.dispose();

        await load;
        expect((component as any)._BUTTON_RUNTIME).toBeNull();
        expect((component as any)._CLEAR_BUTTON).toBeNull();
        expect((component as any)._COPY_BUTTON).toBeNull();
    });
});
