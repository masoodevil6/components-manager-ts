import {describe, expect, it} from "vitest";
import "./setup";
import * as ComponentInputCheckBox from "@/ui_components/lists/componentInputCheckBox/runtime";

describe("ComponentInputCheckBox lazy validation runtime", () => {
    it("does not request validation controls without rules", async () => {
        const component = new ComponentInputCheckBox.Component({
            prop_value: false,
            prop_listRules: [],
        } as any);

        try {
            document.body.appendChild(component.getElement());
            expect((component as any)._VALIDATE_RUNTIME).toBeNull();
            expect((component as any)._VALIDATE_RUNTIME_PROMISE).toBeNull();

            (component as any).ensureValidateRuntime();
            const runtimePromise = (component as any)._VALIDATE_RUNTIME_PROMISE as Promise<unknown>;
            expect(runtimePromise).toBeInstanceOf(Promise);
            await runtimePromise;

            expect((component as any)._VALIDATE_RUNTIME).not.toBeNull();
            expect((component as any)._VALIDATE_RUNTIME.Validate.Component).toBeTypeOf("function");
        } finally {
            component.dispose();
        }
    });
});
