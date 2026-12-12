// @vitest-environment jsdom
import {describe, expect, it, vi} from "vitest";
import "@/framework";
import * as UiCategory from "@/ui_categories";
import type {WorkflowProgram, WorkflowProgramContext} from "../../src/framework/module_ui/module_components/lists/componentWorkflow/Program";
import {validateWorkflowSchema} from "../../src/framework/module_ui/module_components/lists/componentWorkflow/WorkflowSchema";

function setup(programs: WorkflowProgram[] | null) {
    const workflow = UiCategory.UI.Contents.Workflow({prop_stepTypes: stepTypes(programs)});
    document.body.append(workflow.getElement());
    workflow.call_setSchema({nodes: [
        {id: "a", type: "start", title: "Start", x: 0, y: 0, config: [{id: "f", name: "host", label: "Host", type: "text"}], progress: {unknown: {keep: true}, request: {url: "/old"}}},
        {id: "b", type: "linear", title: "Process", x: 200, y: 0},
        {id: "c", type: "end", title: "End", x: 400, y: 0},
    ], routes: []});
    return {
        workflow,
        open(id = "a") {
            (workflow as any).openNodeWindow(workflow.getElement().querySelector(`[data-workflow-node="${id}"]`), false);
            return document.querySelector<HTMLElement>('[data-workflow-node-window="settings"]')!;
        },
        action(title: string) {
            [...document.querySelectorAll<HTMLButtonElement>('[data-workflow-node-window="settings"] button')]
                .find((button) => button.textContent?.trim() === title)!.click();
        },
        dispose() {workflow.dispose(); workflow.getElement().remove();},
    };
}

function stepTypes(programs: WorkflowProgram[] | null) {
    return ["start", "process", "end"].map((id) => ({id, ...(programs === null ? {} : {programs})}));
}

describe("Workflow consumer programs", () => {
    it("saves drafts by name, validates every tab, preserves unknown data and isolates nodes and snapshots", () => {
        const contexts: Record<string, WorkflowProgramContext> = {};
        let valid = false;
        const cleanup = vi.fn();
        const checks = [vi.fn(() => ({status: valid, errors: ["Required URL"]})), vi.fn(() => ({status: true, errors: []}))];
        const programs: WorkflowProgram[] = ["request", "retry"].map((name, index) => ({
            name, title: name.toUpperCase(), initialValue: index ? false : {},
            render(context) {
                contexts[name] = context;
                return {content: document.createElement("div"), validate: checks[index], dispose: cleanup};
            },
        }));
        const test = setup(programs);
        try {
            const before = test.workflow.call_getSchema();
            const popup = test.open();
            expect((test.workflow as any)._NODE_SETTINGS_TABS.get("prop_tabs").map((tab: any) => tab.id)).toEqual(["public", "request", "retry"]);
            expect(contexts.request.value).toEqual({url: "/old"});
            expect(contexts.retry.value).toBe(false);
            const next = {url: "/new"};
            contexts.request.setValue(next);
            next.url = "/mutated";
            test.action("Confirm");
            checks.forEach((check) => expect(check).toHaveBeenCalledOnce());
            expect(popup.isConnected).toBe(true);
            expect(popup.querySelector('[data-workflow-settings-errors]')!.textContent).toContain("REQUEST: Required URL");
            expect((test.workflow as any)._NODE_SETTINGS_TABS.get("prop_tabSelected")).toBe("request");
            expect(test.workflow.call_getSchema()).toEqual(before);
            valid = true;
            test.action("Confirm");
            expect(cleanup).toHaveBeenCalledTimes(2);
            const saved = test.workflow.call_getSchema();
            expect(saved.nodes[0].progress).toEqual({unknown: {keep: true}, request: {url: "/new"}, retry: false});
            expect(saved.nodes[0].config).toEqual(before.nodes[0].config);
            expect(saved.nodes[1].progress).toBeUndefined();
            contexts.request.setValue({url: "/stale"});
            test.workflow.call_setSchema(JSON.parse(JSON.stringify(saved)));
            expect(test.workflow.call_getSchema()).toEqual(saved);
            saved.nodes[0].progress!.request = "external mutation";
            expect(test.workflow.call_getSchema().nodes[0].progress!.request).toEqual({url: "/new"});
            test.open();
            contexts.request.setValue({url: "/canceled"});
            test.action("Cancel");
            test.open();
            expect(contexts.request.value).toEqual({url: "/new"});
            test.action("Cancel");
            for (const id of ["b", "c"]) {
                test.open(id);
                expect(contexts.request.node.id).toBe(id);
                expect(contexts.request.value).toEqual({});
                test.action("Cancel");
            }
        } finally {test.dispose();}
    });

    it("closes and cleans up drafts when programs change, preserves explicit null defaults and handles render failures", () => {
        const cleanup = vi.fn();
        let context: WorkflowProgramContext;
        const program: WorkflowProgram = {name: "custom", title: "Custom", initialValue: null, render(value) {
            context = value;
            return {content: document.createElement("div"), dispose: cleanup};
        }};
        const test = setup([program]);
        try {
            test.open();
            expect(context!.value).toBeNull();
            test.workflow.set("prop_stepTypes", stepTypes([]));
            expect(cleanup).toHaveBeenCalledOnce();
            expect(document.querySelector('[data-workflow-node-window="settings"]')).toBeNull();
            context!.setValue("stale");
            expect(test.workflow.call_getSchema().nodes[0].progress!.custom).toBeUndefined();
            test.workflow.set("prop_stepTypes", stepTypes([program, {name: "broken", title: "Broken", render() {throw new Error("failed");}}]));
            expect(() => test.open()).toThrow("failed");
            expect(cleanup).toHaveBeenCalledTimes(2);
            expect(() => test.workflow.set("prop_stepTypes", stepTypes([program, program]))).toThrow("duplicate");
        } finally {test.dispose();}
    });

    it("discards drafts and disposes editors on window close, schema replacement and workflow disposal", () => {
        const cleanup = vi.fn();
        let context: WorkflowProgramContext;
        const test = setup([{name: "editor", title: "Editor", render(value) {
            context = value;
            return {content: document.createElement("div"), dispose: cleanup};
        }}]);
        try {
            const before = test.workflow.call_getSchema();
            test.open();
            expect(() => context!.setValue({bad: Infinity})).toThrow("Invalid workflow program value");
            context!.setValue({draft: true});
            (test.workflow as any)._NODE_WINDOW.call_close(new Event("click"));
            expect(cleanup).toHaveBeenCalledTimes(1);
            expect(document.querySelector('[data-workflow-node-window="settings"]')).toBeNull();
            expect(test.workflow.call_getSchema()).toEqual(before);
            test.open();
            test.workflow.call_setSchema(before);
            expect(cleanup).toHaveBeenCalledTimes(2);
            context!.setValue("stale");
            expect(test.workflow.call_getSchema()).toEqual(before);
            test.open();
            test.workflow.dispose();
            expect(cleanup).toHaveBeenCalledTimes(3);
        } finally {test.dispose();}
    });

    it("rejects invalid imported progress before replacing a graph", () => {
        const test = setup([]);
        try {
            const before = test.workflow.call_getSchema();
            for (const progress of [[], null, {bad: Infinity}, {bad: undefined}, JSON.parse('{"__proto__": {"bad": true}}')]) {
                expect(() => test.workflow.call_setSchema({...before, nodes: [{...before.nodes[0], progress}]})).toThrow();
                expect(test.workflow.call_getSchema()).toEqual(before);
            }
            const result = validateWorkflowSchema(before);
            before.nodes[0].progress!.request = "mutated";
            expect(result.nodes[0].progress!.request).toEqual({url: "/old"});
        } finally {test.dispose();}
    });
});
