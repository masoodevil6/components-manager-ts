import {describe, expect, it} from "vitest";
import "./setup";
import * as ComponentInputJson from "@/ui_components/lists/componentInputJson/runtime";

describe("ComponentInputJson lazy validation runtime", () => {
    it("does not request validation controls when no rules are configured", async () => {
        const component = new ComponentInputJson.Component({
            prop_hasRules: false,
            prop_listRules: [],
        } as any);

        try {
            document.body.appendChild(component.getElement());
            expect((component as any)._VALIDATE_RUNTIME).toBeNull();
            expect((component as any)._VALIDATE_RUNTIME_PROMISE).toBeNull();

            (component as any).loadValidateRuntime();
            const runtimePromise = (component as any)._VALIDATE_RUNTIME_PROMISE as Promise<unknown>;
            expect(runtimePromise).toBeInstanceOf(Promise);
            await runtimePromise;

            expect((component as any)._VALIDATE_RUNTIME).not.toBeNull();
            expect((component as any)._VALIDATE_RUNTIME.Component).toBeTypeOf("function");
        } finally {
            component.dispose();
        }
    });
});
