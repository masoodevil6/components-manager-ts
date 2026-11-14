import {describe, expect, it} from "vitest";
import "./setup";
import * as ComponentInputAcl from "@/ui_components/lists/componentInputAcl";

describe("ComponentInputAcl inline control icon", () => {
    it("renders immediately and still opens the lazy selector when clicked", async () => {
        const component = new ComponentInputAcl.Component({prop_value: []} as any);

        try {
            document.body.appendChild(component.getElement());

            const glyph = component.getElement().querySelector("component-icon > component-structure > i[data-part-name='part-icon']") as HTMLElement | null;
            expect(glyph?.querySelector("svg")).not.toBeNull();
            expect((component as any)._MENU_RUNTIME).toBeNull();

            const event = new MouseEvent("click", {bubbles: true, cancelable: true});
            glyph!.dispatchEvent(event);
            const runtimePromise = (component as any)._MENU_RUNTIME_PROMISE as Promise<unknown>;
            expect(event.defaultPrevented).toBe(true);
            expect(runtimePromise).toBeInstanceOf(Promise);
            await runtimePromise;

            expect((component as any)._MENU_RUNTIME).not.toBeNull();
            expect(component.getElement().querySelector("component-icon > component-structure > i[data-part-name='part-icon'] svg")).not.toBeNull();
        } finally {
            component.dispose();
        }
    });
});
