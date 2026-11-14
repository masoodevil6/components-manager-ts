import {describe, expect, it} from "vitest";
import "./setup";
import * as ComponentInputPhone from "@/ui_components/lists/componentInputPhone";

describe("ComponentInputPhone lazy optional runtimes", () => {
    it("does not request selectors or validation until they are needed", async () => {
        const component = new ComponentInputPhone.Component({
            prop_countryHas: false,
            prop_cityHas: false,
            prop_hasRules: false,
            prop_listRules: [],
        } as any);

        try {
            document.body.appendChild(component.getElement());
            expect(component.getElement().querySelector("component-icon > component-structure > i[data-part-name='part-icon'] svg")).not.toBeNull();
            expect((component as any)._SELECT_RUNTIME).toBeNull();
            expect((component as any)._SELECT_RUNTIME_PROMISE).toBeNull();
            expect((component as any)._VALIDATE_RUNTIME).toBeNull();
            expect((component as any)._VALIDATE_RUNTIME_PROMISE).toBeNull();

            (component as any).loadSelectRuntime();
            const selectRuntimePromise = (component as any)._SELECT_RUNTIME_PROMISE as Promise<unknown>;
            expect(selectRuntimePromise).toBeInstanceOf(Promise);
            await selectRuntimePromise;
            expect((component as any)._SELECT_RUNTIME).not.toBeNull();
            expect((component as any)._SELECT_RUNTIME.Component).toBeTypeOf("function");

            (component as any).loadValidateRuntime();
            const validateRuntimePromise = (component as any)._VALIDATE_RUNTIME_PROMISE as Promise<unknown>;
            expect(validateRuntimePromise).toBeInstanceOf(Promise);
            await validateRuntimePromise;
            expect((component as any)._VALIDATE_RUNTIME).not.toBeNull();
            expect((component as any)._VALIDATE_RUNTIME.Component).toBeTypeOf("function");
        } finally {
            component.dispose();
        }
    });
});
