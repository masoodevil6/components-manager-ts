// @vitest-environment jsdom
import {describe, expect, it} from "vitest";
import "@/framework";
import * as UiCategory from "@/ui_categories";
import type {WorkflowCondition, WorkflowStepType} from "../../src/framework/module_ui/module_components/lists/componentWorkflow";
import {validateWorkflowConditions} from "../../src/framework/module_ui/module_components/lists/componentWorkflow/Conditions";

describe("Workflow condition contracts", () => {
    it("accepts distinct result models on initialization and reactive replacement without exporting them as graph data", () => {
        const conditions: WorkflowCondition[] = [
            {code: 10001, title: "user find", data: {
                userId: "integer", username: "string", active: "boolean", balance: "number", empty: "null",
                profile: {userfamily: "string", userEmail: "string"},
                roles: {type: "array", items: "string"},
                contacts: {type: "array", items: {email: "string"}},
                type: "string",
            }},
            {code: 10002, title: "user not found", data: null},
            {code: 10003, title: "empty result", data: {}},
        ];
        const types: WorkflowStepType[] = [{id: "find_user", name: "Find user", conditions}];
        const workflow = UiCategory.UI.Contents.Workflow({prop_stepTypes: types});
        try {
            const graph = {nodes: [{id: "n", type: "linear", stepType: "find_user", title: "Find", x: 0, y: 0}], routes: []};
            workflow.call_setSchema(graph);
            expect(workflow.get("prop_stepTypes")[0].conditions).toEqual(conditions);
            workflow.set("prop_stepTypes", [{...types[0], conditions: [{code: 10003, title: "retry", data: {delay: "integer"}}]}]);
            expect(workflow.get("prop_stepTypes")[0].conditions[0].code).toBe(10003);
            expect(workflow.call_getSchema()).toEqual(graph);
            // Codes are unique per type; omitted/empty condition lists remain valid.
            workflow.set("prop_stepTypes", [...types, {...types[0], id: "other"}, {id: "process", conditions: []}]);
            workflow.set("prop_stepTypes", [{id: "process"}]);
        } finally {workflow.dispose();}
    });

    it("rejects malformed result definitions before constructing the component", () => {
        const valid = {code: 10001, title: "Found", data: {id: "integer"}};
        const cyclic: Record<string, unknown> = {};
        cyclic.self = cyclic;
        for (const conditions of [
            null, {}, [valid, valid], [{...valid, code: NaN}], [{...valid, code: Infinity}],
            [{...valid, code: 0}],
            [{...valid, code: 1.5}], [{...valid, code: "10001"}], [{...valid, code: Number.MAX_SAFE_INTEGER + 1}],
            [null], [{...valid, title: " "}], [{...valid, data: undefined}], [{...valid, data: []}],
            [{...valid, data: "string"}], [{...valid, data: {id: "int"}}],
            [{...valid, data: {roles: {type: "array"}}}],
            [{...valid, data: {roles: {type: "array", items: "string", extra: "string"}}}],
            [{...valid, data: {id: null}}], [{...valid, data: {" ": "string"}}],
            [{...valid, data: JSON.parse('{"__proto__":"string"}')}],
            [{...valid, data: new Date()}], [{...valid, data: cyclic}],
        ]) {
            expect(() => UiCategory.UI.Contents.Workflow({prop_stepTypes: [{id: "process", conditions: conditions as any}]}))
                .toThrow("Invalid or duplicate workflow condition");
        }
    });

    it("validates updated type definitions as well as initial definitions", () => {
        const workflow = UiCategory.UI.Contents.Workflow({});
        try {
            expect(() => (workflow as any).validateStepTypes([{id: "process", conditions: [{code: 1, title: "Missing model"}]}]))
                .toThrow("Invalid or duplicate workflow condition");
            expect(() => validateWorkflowConditions([])).not.toThrow();
        } finally {workflow.dispose();}
    });
});
