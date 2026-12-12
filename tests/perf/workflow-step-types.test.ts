// @vitest-environment jsdom
import {describe, expect, it, vi} from "vitest";
import "@/framework";
import * as UiCategory from "@/ui_categories";
import * as CoreConfig from "@/core_configs";
import type {WorkflowStepType, WorkflowProgramContext} from "../../src/framework/module_ui/module_components/lists/componentWorkflow/Program";
import {validateWorkflowSchema} from "../../src/framework/module_ui/module_components/lists/componentWorkflow/WorkflowSchema";

describe("Workflow step types", () => {
    it("keeps the type artwork in the direction-aware bottom corner when a custom icon is used", async () => {
        const originalDirection = CoreConfig.Settings.DirectionRtl.get();
        CoreConfig.Settings.DirectionRtl.set(false);
        const workflow = UiCategory.UI.Contents.Workflow({prop_stepTypes: [{id: "request", name: "Request", icon: "fileApplication"}]});
        try {
            workflow.call_setSchema({nodes: [{id: "n", type: "linear", stepType: "request", title: "Request", x: 0, y: 0,
                icon: {icon: "statusMoon", size: 48}}], routes: []});
            const node = workflow.getElement().querySelector<SVGSVGElement>('[data-workflow-node="n"]')!;
            await vi.waitFor(() => expect(node.querySelector('[data-workflow-node-icon]')).not.toBeNull());
            await vi.waitFor(() => expect(node.querySelector('[data-workflow-node-shape-body] svg')).not.toBeNull());
            const saved = workflow.call_getSchema();
            expect(node.querySelector('[data-workflow-node-type-icon]')?.getAttribute('data-workflow-node-type-icon')).toBe("bottomRight");
            const rightTransform = node.querySelector('[data-workflow-node-type-icon]')!.getAttribute("transform");
            CoreConfig.Settings.DirectionRtl.set(true);
            expect(node.querySelector('[data-workflow-node-type-icon]')?.getAttribute('data-workflow-node-type-icon')).toBe("bottomLeft");
            expect(node.querySelector('[data-workflow-node-type-icon]')!.getAttribute("transform")).not.toBe(rightTransform);
            workflow.set("prop_stepTypes", [{id: "request", name: "Request", icon: "statusChecked"}]);
            expect(node.querySelector('[data-workflow-node-type-icon]')?.getAttribute('data-workflow-node-type-icon')).toBe("bottomLeft");
            expect(workflow.call_getSchema()).toEqual(saved);
            (workflow as any).updateNodeIcon(node, null);
            expect(node.querySelector('[data-workflow-node-type-icon]')).toBeNull();
            expect(node.querySelector('[data-workflow-node-icon]')).toBeNull();
            expect(node.querySelector('[data-workflow-node-shape-body]')?.getAttribute("transform")).toBe("translate(0 -3)");
            expect(node.querySelectorAll('[data-workflow-port]')).toHaveLength(2);
        } finally {workflow.dispose(); CoreConfig.Settings.DirectionRtl.set(originalDirection);}
    });
    it("places distinct types with independent tabs and round-trips their IDs and values", async () => {
        const contexts: Record<string, WorkflowProgramContext> = {};
        const types: WorkflowStepType[] = ["request", "approval"].map((id) => ({
            id, name: id.toUpperCase(), icon: id === "request" ? "statusMoon" : "rectangle",
            programs: [{name: "settings", title: `${id} settings`, initialValue: {kind: id}, render(context) {
                contexts[id] = context;
                return {content: document.createElement("div")};
            }}],
        }));
        const workflow = UiCategory.UI.Contents.Workflow({prop_stepTypes: types});
        const instance = workflow as any;
        const root = workflow.getElement();
        document.body.append(root);
        try {
            expect([...root.querySelectorAll<HTMLButtonElement>("button[data-workflow-shape]")].map((button) => button.dataset.workflowShape))
                .toEqual(["start", "end", "request", "approval"]);
            const board = root.querySelector<SVGSVGElement>("svg[data-workflow-board]")!;
            Object.defineProperty(board, "getScreenCTM", {value: () => ({inverse: () => ({})})});
            Object.defineProperty(board, "createSVGPoint", {value: () => ({x: 0, y: 0, matrixTransform() {return {x: this.x, y: this.y};}})});
            for (const [index, type] of types.entries()) {
                root.querySelector<HTMLButtonElement>(`button[data-workflow-shape="${type.id}"]`)!.click();
                board.dispatchEvent(new MouseEvent("click", {clientX: 200 + index * 200, clientY: 200}));
                const node = board.querySelectorAll<SVGSVGElement>("[data-workflow-node]")[index];
                expect(node.getAttribute("data-workflow-node-shape")).toBe("linear");
                expect(node.querySelectorAll("[data-workflow-port]")).toHaveLength(2);
                instance.openNodeWindow(node, false);
                expect(instance._NODE_SETTINGS_TABS.get("prop_tabs").map((tab: any) => tab.title)).toContain(`${type.id} settings`);
                expect(contexts[type.id].node.stepType).toBe(type.id);
                expect(contexts[type.id].value).toEqual({kind: type.id});
                contexts[type.id].setValue({saved: type.id});
                instance._NODE_WINDOW._BUTTON_ACCEPT.getElement().querySelector("button").click();
            }
            await vi.waitFor(() => expect(root.querySelector('[data-workflow-step-type="request"] [data-workflow-node-shape-body] svg')).not.toBeNull());
            const saved = workflow.call_getSchema();
            expect(saved.nodes.map((node) => node.stepType)).toEqual(["request", "approval"]);
            expect(saved.nodes.map((node) => node.progress)).toEqual([{settings: {saved: "request"}}, {settings: {saved: "approval"}}]);
            workflow.call_setSchema(JSON.parse(JSON.stringify(workflow.call_exportSchema())));
            expect(workflow.call_getSchema()).toEqual(saved);
            workflow.set("prop_stepTypes", [{id: "approval", name: "Approval", programs: []}]);
            expect(root.querySelector('[data-workflow-step-type="request"]')?.hasAttribute("data-workflow-unknown-step-type")).toBe(true);
            instance.openNodeWindow(root.querySelector('[data-workflow-step-type="request"]'), false);
            expect(document.querySelector("[data-workflow-unknown-step-type-message]")?.textContent).toContain("request");
            instance._NODE_WINDOW._BUTTON_ACCEPT.getElement().querySelector("button").click();
            expect(workflow.call_getSchema()).toEqual(saved);
        } finally {workflow.dispose(); root.remove();}
    });

    it("configures reserved stages, cleans up on type changes, and preserves legacy Start editors", () => {
        const cleanup = vi.fn();
        const workflow = UiCategory.UI.Contents.Workflow({prop_stepTypes: [
            {id: "start", name: "Begin", programs: []},
            {id: "end", programs: [{name: "finish", title: "Finish", render() {
                return {content: document.createElement("div"), dispose: cleanup};
            }}]},
        ]});
        const instance = workflow as any;
        try {
            const legacy = {nodes: [
                {id: "s", type: "start", title: "Start", x: 0, y: 0},
                {id: "e", type: "end", title: "End", x: 200, y: 0},
            ], routes: []};
            workflow.call_setSchema(legacy);
            instance.openNodeWindow(workflow.getElement().querySelector('[data-workflow-node="s"]'), false);
            expect(instance._NODE_SETTINGS_TABS.get("prop_tabs").map((tab: any) => tab.id)).toEqual(["public"]);
            instance.closeNodeWindow();
            instance.openNodeWindow(workflow.getElement().querySelector('[data-workflow-node="e"]'), false);
            workflow.set("prop_stepTypes", [{id: "process"}]);
            expect(cleanup).toHaveBeenCalledOnce();
            expect(instance._NODE_WINDOW).toBeNull();
            expect(workflow.call_getSchema()).toEqual(legacy);
            instance.openNodeWindow(workflow.getElement().querySelector('[data-workflow-node="s"]'), false);
            expect(instance._NODE_SETTINGS_TABS.get("prop_tabs").map((tab: any) => tab.id)).toEqual(["public", "config", "forms", "response", "keys"]);
            expect(workflow.getElement().querySelector('button[data-workflow-shape="start"]')).toBeNull();
        } finally {workflow.dispose();}
    });

    it("rejects invalid type definitions and structural mismatches while allowing unknown IDs", () => {
        for (const types of [
            [{id: "a", name: "A"}, {id: "a", name: "Duplicate"}], [{id: "linear"}],
            [{id: "custom"}], [{id: "__proto__", name: "Bad"}], [{id: "process", icon: "../bad"}],
            [{id: "process", programs: [{name: "public", title: "Bad", render() {}}]}],
        ]) expect(() => UiCategory.UI.Contents.Workflow({prop_stepTypes: types as any})).toThrow();
        const node = {id: "n", type: "linear", title: "N", x: 0, y: 0};
        for (const stepType of [42, "", "start", "end", "constructor", "linear"]) {
            expect(() => validateWorkflowSchema({nodes: [{...node, stepType}], routes: []})).toThrow();
        }
        expect(() => validateWorkflowSchema({nodes: [{...node, type: "start", stepType: "custom"}], routes: []})).toThrow();
        expect(validateWorkflowSchema({nodes: [{...node, stepType: "missing"}], routes: []}).nodes[0].stepType).toBe("missing");
    });
});
