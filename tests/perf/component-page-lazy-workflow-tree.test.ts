import {describe, expect, it} from "vitest";
import "./setup";
import {ComponentPage} from "../../src/framework/module_ui/module_components/lists/componentPage/ComponentPage";

describe("ComponentPage lazy workflow tree runtime", () => {
    it("does not request JsonTree until the workflow endpoint is used", async () => {
        const component = new ComponentPage({} as any);

        try {
            document.body.appendChild(component.getElement());
            expect((component as any)._WORKFLOW_RUNTIME).toBeNull();
            expect((component as any)._WORKFLOW_RUNTIME_PROMISE).toBeNull();

            (component as any)._WORKFLOW_REQUEST_DATA = {component: {name: "test", id: "test"}, workflow: {root: "test", steps: {}, children: {}}};
            (component as any)._WORKFLOW_REQUEST_ID = 1;
            (component as any).ensureWorkflowTreeRuntime();
            const runtimePromise = (component as any)._WORKFLOW_RUNTIME_PROMISE as Promise<unknown>;
            expect(runtimePromise).toBeInstanceOf(Promise);
            await runtimePromise;

            expect((component as any)._WORKFLOW_RUNTIME).not.toBeNull();
            expect((component as any)._WORKFLOW_RUNTIME.JsonTree.Component).toBeTypeOf("function");
        } finally {
            component.dispose();
        }
    });
});
