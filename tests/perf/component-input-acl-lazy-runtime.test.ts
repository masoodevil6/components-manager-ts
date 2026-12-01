import {describe, expect, it} from "vitest";
import "./setup";
import * as ComponentInputAcl from "@/ui_components/lists/componentInputAcl";

describe("ComponentInputAcl lazy runtime", () => {
    it("does not request selector controls until the menu is opened", async () => {
        const component = new ComponentInputAcl.Component({prop_value: []} as any);

        try {
            document.body.appendChild(component.getElement());
            expect((component as any)._MENU_RUNTIME).toBeNull();
            expect((component as any)._MENU_RUNTIME_PROMISE).toBeNull();

            (component as any).ensureMenuRuntime();
            const runtimePromise = (component as any)._MENU_RUNTIME_PROMISE as Promise<unknown>;
            expect(runtimePromise).toBeInstanceOf(Promise);
            await runtimePromise;

            expect((component as any)._MENU_RUNTIME).not.toBeNull();
            expect((component as any)._MENU_RUNTIME.PositionMenu.Component).toBeTypeOf("function");
            expect((component as any)._MENU_RUNTIME.Input.Component).toBeTypeOf("function");
            expect((component as any)._MENU_RUNTIME.Button.Component).toBeTypeOf("function");
            expect((component as any)._MENU_RUNTIME.Border.Component).toBeTypeOf("function");
            expect((component as any)._MENU_RUNTIME.Icon.Component).toBeTypeOf("function");
        } finally {
            component.dispose();
        }
    });
});
