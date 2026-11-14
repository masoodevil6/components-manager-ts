import {describe, expect, it} from "vitest";
import "./setup";
import * as ComponentInputSelectOption from "@/ui_components/lists/componentInputSelectOption/runtime";

describe("ComponentInputSelectOption lazy button runtime", () => {
    it("does not request the add button until it is enabled", async () => {
        const component = new ComponentInputSelectOption.Component({
            prop_btnAddStatus: false,
            prop_options: [],
        } as any);

        try {
            document.body.appendChild(component.getElement());
            expect((component as any)._BUTTON_RUNTIME).toBeNull();
            expect((component as any)._BUTTON_RUNTIME_PROMISE).toBeNull();

            (component as any).loadButtonRuntime();
            const runtimePromise = (component as any)._BUTTON_RUNTIME_PROMISE as Promise<unknown>;
            expect(runtimePromise).toBeInstanceOf(Promise);
            await runtimePromise;

            expect((component as any)._BUTTON_RUNTIME).not.toBeNull();
            expect((component as any)._BUTTON_RUNTIME.Component).toBeTypeOf("function");

        } finally {
            component.dispose();
        }
    });
});
