import {describe, expect, it, vi} from "vitest";
import {Consumer} from "../../src/consumer";
import * as CoreEvent from "../../src/framework/module_core/module_event";
import {RequestManager} from "../../src/framework/module_ui/module_controller/module_requests/class/RequestManager";
import {RequestMethod} from "../../src/framework/module_ui/module_controller/module_requests/types/RequestMethod";

describe("consumer event runtime", () => {
    it("shares dispatcher context across independently loaded CoreEvent module copies", async () => {
        const app = Consumer.create({id: "test.consumer-event-shared-context"});
        const host = app.events.step({});

        // Simulate the separate CoreEvent copy present in the lazy package build.
        vi.resetModules();
        const separateCoreEvent = await import("../../src/framework/module_core/module_event");
        const child = app.events.run(() => separateCoreEvent.Step({}));

        try {
            expect(CoreEvent.getDispatcherFor(child)).toBe(CoreEvent.getDispatcherFor(host));
            app.events.attach(host, "lazyChild", child);
            app.events.registerHandler(child, () => ({value: "shared-runtime"}));

            const response = app.events.request(
                app.events.requestMap([[child, {}]]),
                host,
            ).get(child);
            expect(response?.value).toEqual({value: "shared-runtime"});
        } finally {
            app.dispose();
        }
    });

    it("keeps same-named workflows isolated and routes requests through their owner", () => {
        const first = Consumer.create({id: "test.consumer-event-first"});
        const second = Consumer.create({id: "test.consumer-event-second"});
        const firstFlow = first.events.step({children: {source: {}, target: {}}});
        const secondFlow = second.events.step({children: {source: {}, target: {}}});

        first.events.registerHandler(firstFlow.target, request => ({value: request.payload.value, app: first.id}));
        second.events.registerHandler(secondFlow.target, request => ({value: request.payload.value, app: second.id}));

        const firstResponse = CoreEvent.App.request(
            CoreEvent.requestMap([[firstFlow.target, {value: "one"}]]),
            firstFlow.source,
        ).get(firstFlow.target);
        const secondResponse = second.events.request(
            second.events.requestMap([[secondFlow.target, {value: "two"}]]),
            secondFlow.source,
        ).get(secondFlow.target);

        expect(firstResponse?.value).toEqual({value: "one", app: first.id});
        expect(secondResponse?.value).toEqual({value: "two", app: second.id});
        expect(first.events.findNodes(firstFlow.source, "target", firstFlow)).toHaveLength(1);
        expect(() => first.events.request([[secondFlow.target, {}]], firstFlow.source)).toThrow(/does not belong/);

        first.dispose();
        second.dispose();
        expect(CoreEvent.isRegistered(firstFlow)).toBe(false);
        expect(CoreEvent.isRegistered(secondFlow)).toBe(false);
    });

    it("ranks matching child nodes by distance and supports dynamic child attachment", () => {
        const app = Consumer.create({id: "test.consumer-event-tree"});
        const flow = app.events.step({children: {
            input: {children: {changed: {}, refresh: {}}},
            page: {children: {refresh: {}}},
        }});
        const dynamic = app.events.step({children: {changed: {}}});

        app.events.attach(flow.page, "details", dynamic);
        expect(() => app.events.attach(flow, "duplicate", dynamic)).toThrow(/already attached/);
        expect(() => app.events.attach(dynamic, "cycle", flow)).toThrow(/cycle/);

        const matches = app.events.findNodes(flow.input.changed, "refresh", flow);
        expect(matches).toHaveLength(2);
        expect(matches[0].node.identity).toBe(flow.input.refresh.identity);
        expect(matches[0].distance).toBeLessThan(matches[1].distance);
        expect(app.events.getChild(flow.page, "details")?.identity).toBe(dynamic.identity);
        expect(app.events.findNodes(dynamic.changed, "changed", flow)[0].node.identity).toBe(dynamic.changed.identity);

        app.dispose();
    });

    it("runs consumer controller and page factories inside the application runtime", async () => {
        const app = Consumer.create({id: "test.consumer-event-page"});
        const keys = app.language.defineKeys("event-page", {
            category: "categories.event",
            controller: "controllers.event",
            refresh: "workflow.refresh",
            page: "pages.event",
        });
        const category = app.controllers.registerCategories({
            namespace: "event-page",
            categories: [{id: "tools", titleKey: keys.category}],
        }).get("tools")!;
        let controllerWorkflow: CoreEvent.TStepRef | null = null;
        let pageLayoutWorkflow: CoreEvent.TStepRef | null = null;

        app.controllers.register({
            id: "event-controller",
            titleKey: keys.controller,
            category,
            workflowNodes: {refresh: keys.refresh},
            factory: ({events, workflowNodeNames}) => {
                controllerWorkflow = events.step({children: {[workflowNodeNames.refresh]: {}}});
                return new RequestManager({
                    status: true,
                    messages: [],
                    data: {content: {workflow: controllerWorkflow}},
                    source: null,
                    sourceAddress: null,
                    reference: {source: "event-controller", method: RequestMethod.INTERNAL},
                }).get();
            },
        });
        app.pages.registerLayout({
            id: "event-layout",
            requiredSlots: ["content"],
            render: (_context, slots) => {
                pageLayoutWorkflow = CoreEvent.Step({});
                return {component: {slots}};
            },
        });
        app.pages.register({
            id: "event-page",
            path: "/event-page",
            titleKey: keys.page,
            layout: "event-layout",
            slots: {content: "event-controller"},
        });

        const response = await (app.pages.createRoutes()["/event-page"] as any).controller();

        expect(response.status).toBe(true);
        expect(controllerWorkflow).not.toBeNull();
        expect(pageLayoutWorkflow).not.toBeNull();
        expect(CoreEvent.isRegistered(controllerWorkflow!)).toBe(true);
        expect(CoreEvent.isRegistered(pageLayoutWorkflow!)).toBe(true);
        expect(CoreEvent.App.getRegistry().some(step => step.identity === controllerWorkflow!.identity)).toBe(false);
        expect(CoreEvent.App.getRegistry().some(step => step.identity === pageLayoutWorkflow!.identity)).toBe(false);

        app.dispose();
        expect(CoreEvent.isRegistered(controllerWorkflow!)).toBe(false);
        expect(CoreEvent.isRegistered(pageLayoutWorkflow!)).toBe(false);
    });

    it("allows async controller factories to re-enter the consumer runtime after await", async () => {
        const app = Consumer.create({id: "test.consumer-event-async-factory"});
        const keys = app.language.defineKeys("async-factory", {
            category: "categories.async",
            controller: "controllers.async",
        });
        const category = app.controllers.registerCategories({
            namespace: "async-factory",
            categories: [{id: "tools", titleKey: keys.category}],
        }).get("tools")!;
        let workflow: CoreEvent.TStepRef | null = null;

        app.controllers.register({
            id: "async-controller",
            titleKey: keys.controller,
            category,
            factory: async ({events}) => {
                await Promise.resolve();
                workflow = events.run(() => CoreEvent.Step({}));
                return new RequestManager({
                    status: true,
                    messages: [],
                    data: {content: {workflow}},
                    source: null,
                    sourceAddress: null,
                    reference: {source: "async-controller", method: RequestMethod.INTERNAL},
                }).get();
            },
        });

        try {
            await app.controllers.create("async-controller");
            expect(workflow).not.toBeNull();
            expect(CoreEvent.isRegistered(workflow!)).toBe(true);
            expect(CoreEvent.App.getRegistry().some(step => step.identity === workflow!.identity)).toBe(false);
            expect(CoreEvent.getDispatcherFor(workflow!)).not.toBe(CoreEvent.App);
        } finally {
            app.dispose();
        }
        expect(CoreEvent.isRegistered(workflow!)).toBe(false);
    });

    it("rejects event operations after application disposal", () => {
        const app = Consumer.create({id: "test.consumer-event-disposed"});
        const flow = app.events.step({children: {source: {}, target: {}}});
        const source = flow.source;
        const target = flow.target;

        app.dispose();

        expect(() => app.events.request([[target, {}]], source)).toThrow(/has been disposed/);
    });
});
