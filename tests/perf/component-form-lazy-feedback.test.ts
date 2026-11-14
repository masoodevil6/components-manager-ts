import {describe, expect, it} from "vitest";
import "./setup";
import * as ComponentForm from "@/ui_components/lists/componentForm/runtime";

describe("ComponentForm lazy feedback runtime", () => {
    it("does not request feedback controls until a feedback path is used", async () => {
        const component = new ComponentForm.Component({
            prop_runFetch: false,
        } as any);

        try {
            document.body.appendChild(component.getElement());
            expect((component as any)._FEEDBACK_RUNTIME).toBeNull();
            expect((component as any)._FEEDBACK_RUNTIME_PROMISE).toBeNull();

            (component as any).ensureFeedbackRuntime();
            const runtimePromise = (component as any)._FEEDBACK_RUNTIME_PROMISE as Promise<unknown>;
            expect(runtimePromise).toBeInstanceOf(Promise);
            await runtimePromise;

            expect((component as any)._FEEDBACK_RUNTIME).not.toBeNull();
            expect((component as any)._FEEDBACK_RUNTIME.Messages.Component).toBeTypeOf("function");
            expect((component as any)._FEEDBACK_RUNTIME.Loading.Component).toBeTypeOf("function");
            expect((component as any)._FEEDBACK_RUNTIME.WebCode.Component).toBeTypeOf("function");
        } finally {
            component.dispose();
        }
    });
});
