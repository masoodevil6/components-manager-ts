import {describe, expect, it} from "vitest";
import "./setup";
import {ComponentWidget} from "../../src/framework/module_ui/module_components/lists/componentWidget/ComponentWidget";

describe("ComponentWidget lazy feedback runtime", () => {
    it("does not request loading, messages, or 404 controls without a request", async () => {
        const component = new ComponentWidget({} as any);

        try {
            document.body.appendChild(component.getElement());
            expect((component as any)._FEEDBACK_RUNTIME).toBeNull();
            expect((component as any)._FEEDBACK_RUNTIME_PROMISE).toBeNull();

            (component as any).ensureFeedbackRuntime();
            const runtimePromise = (component as any)._FEEDBACK_RUNTIME_PROMISE as Promise<unknown>;
            expect(runtimePromise).toBeInstanceOf(Promise);
            await runtimePromise;

            expect((component as any)._FEEDBACK_RUNTIME).not.toBeNull();
            expect((component as any)._FEEDBACK_RUNTIME.Loading.Component).toBeTypeOf("function");
            expect((component as any)._FEEDBACK_RUNTIME.Messages.Component).toBeTypeOf("function");
            expect((component as any)._FEEDBACK_RUNTIME.WebCode.Component).toBeTypeOf("function");
            expect((component as any)._FEEDBACK_MOUNTED).toBe(true);
        } finally {
            component.dispose();
        }
    });
});
