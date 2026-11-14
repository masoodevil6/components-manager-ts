import {describe, expect, it} from "vitest";
import "./setup";
import * as ComponentInput from "@/ui_components/lists/componentInput/runtime";

describe("ComponentInput lazy optional runtimes", () => {
    it("does not request button or validation controls until they are used", async () => {
        const component = new ComponentInput.Component({
            prop_btnAddStatus: false,
            prop_hasRules: false,
            prop_listRules: [],
        } as any);

        try {
            document.body.appendChild(component.getElement());
            expect((component as any)._BUTTON_RUNTIME).toBeNull();
            expect((component as any)._BUTTON_RUNTIME_PROMISE).toBeNull();
            expect((component as any)._VALIDATE_RUNTIME).toBeNull();
            expect((component as any)._VALIDATE_RUNTIME_PROMISE).toBeNull();

            (component as any).loadButtonRuntime();
            const buttonRuntimePromise = (component as any)._BUTTON_RUNTIME_PROMISE as Promise<unknown>;
            expect(buttonRuntimePromise).toBeInstanceOf(Promise);
            await buttonRuntimePromise;
            expect((component as any)._BUTTON_RUNTIME).not.toBeNull();
            expect((component as any)._BUTTON_RUNTIME.Component).toBeTypeOf("function");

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
