import {describe, expect, it} from "vitest";
import "./setup";
import {Consumer} from "../../src/consumer";
import * as CoreEvent from "../../src/framework/module_core/module_event";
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

    it("mounts lazy feedback components inside the widget consumer event runtime", async () => {
        const app = Consumer.create({id: "test.component-widget-consumer-runtime"});
        let component: ComponentWidget | null = null;

        app.events.run(() => {
            component = new ComponentWidget({} as any);
            document.body.appendChild(component.getElement());
        });

        try {
            (component! as any).ensureFeedbackRuntime();
            await (component! as any)._FEEDBACK_RUNTIME_PROMISE;

            expect((component! as any)._FEEDBACK_MOUNTED).toBe(true);
            const ownerDispatcher = CoreEvent.getDispatcherFor(component!.getComponentWorkflow());
            const childWorkflows = (component! as any)._CHILDREN.map((child: any) => child.getComponentWorkflow());
            expect(childWorkflows).toHaveLength(4);
            childWorkflows.forEach((workflow: CoreEvent.TStepRef) => {
                expect(CoreEvent.getDispatcherFor(workflow)).toBe(ownerDispatcher);
            });
        } finally {
            component!.dispose();
            app.dispose();
        }
    });

    it("creates per-message event scopes in the widget runtime after an async update", async () => {
        const app = Consumer.create({id: "test.component-widget-async-messages-runtime"});
        let component: ComponentWidget | null = null;

        app.events.run(() => {
            component = new ComponentWidget({} as any);
            document.body.appendChild(component.getElement());
        });

        try {
            (component! as any).ensureFeedbackRuntime();
            await (component! as any)._FEEDBACK_RUNTIME_PROMISE;

            const ownerDispatcher = CoreEvent.getDispatcherFor(component!.getComponentWorkflow());
            const messages = (component! as any)._CHILDREN.find((child: any) => child._MESSAGE_EVENT_SCOPES instanceof Map);
            expect(messages).toBeDefined();

            // runController updates this observable after its Promise resolves,
            // outside the synchronous Consumer.events.run construction context.
            expect(() => (component! as any).setMessages(["Request failed"], "error")).not.toThrow();

            const scopes = Array.from(messages._MESSAGE_EVENT_SCOPES.entries()) as Array<[string, any]>;
            expect(scopes).toHaveLength(1);
            expect(scopes[0][0]).toBe("message-0-Request failed");
            expect(CoreEvent.getDispatcherFor(scopes[0][1].root)).toBe(ownerDispatcher);
        } finally {
            component!.dispose();
            app.dispose();
        }
    });
});
