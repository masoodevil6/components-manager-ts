// @vitest-environment jsdom
import {describe, expect, it, vi} from "vitest";
import "@/framework";
import * as UiCategory from "@/ui_categories";
import {validateWorkflowSchema, WORKFLOW_KEY_SECTIONS} from "../../src/framework/module_ui/module_components/lists/componentWorkflow/WorkflowSchema";

function setup(type: "start" | "linear" = "start") {
    const workflow = UiCategory.UI.Contents.Workflow();
    document.body.append(workflow.getElement());
    workflow.call_setSchema({nodes: [{id: "stage", type, title: "Stage", x: 100, y: 100}], routes: []});
    const open = () => {
        workflow.getElement().querySelector('[data-workflow-node="stage"]')!
            .dispatchEvent(new MouseEvent("click", {bubbles: true}));
        workflow.getElement().querySelector<HTMLButtonElement>('[data-workflow-node-menu] button[aria-label="Stage settings"]')!.click();
        return document.querySelector<HTMLElement>('[data-workflow-node-window="settings"]')!;
    };
    const action = (title: string) => {
        const popup = document.querySelector('[data-workflow-node-window="settings"]')!;
        [...popup.querySelectorAll<HTMLButtonElement>("button")].find((button) => button.textContent?.trim() === title)!.click();
    };
    const dispose = () => {workflow.dispose(); workflow.getElement().remove();};
    return {workflow, open, action, dispose};
}

describe("Workflow Start keys", () => {
    it("validates all three collapsed tables before saving, preserves keys across reloads, and discards canceled edits", () => {
        const {workflow, open, action, dispose} = setup();
        try {
            const before = workflow.call_getSchema();
            const popup = open();
            expect((workflow as any)._NODE_SETTINGS_TABS.get("prop_tabs").map((tab: any) => tab.id)).toEqual(["public", "config", "forms", "response", "keys"]);
            for (const section of WORKFLOW_KEY_SECTIONS) {
                expect(popup.querySelector(`[data-workflow-key-section="${section}"]`)?.tagName.toLowerCase()).toBe("component-collapse");
                expect(popup.querySelector(`[data-workflow-key-section="${section}"] component-table-edit`)).not.toBeNull();
            }
            const tables = (workflow as any)._NODE_KEY_TABLES;
            tables.warning.call_setData([{id: "w", code: "", message: "Warning"}]);
            tables.error.call_setData([{id: "e", code: "abc", message: "Error"}]);
            tables.success.call_setData([{id: "s", code: 0, message: "   "}]);
            const checks = WORKFLOW_KEY_SECTIONS.map((section) => vi.spyOn(tables[section], "fn_checkValidate"));
            action("Confirm");
            checks.forEach((check) => expect(check).toHaveBeenCalledOnce());
            const errors = popup.querySelector('[data-workflow-settings-errors]')!.textContent!;
            expect(errors).toContain("keys / warning");
            expect(errors).toContain("keys / error");
            expect(errors).toContain("keys / success");
            expect(errors).toContain("Enter a number.");
            expect(popup.isConnected).toBe(true);
            expect(workflow.call_getSchema()).toEqual(before);

            const keys = {warning: [{id: "w", code: 100, message: "Warning"}], error: [{id: "e", code: 400, message: "Error"}], success: [{id: "s", code: 0, message: "Success"}]};
            for (const section of WORKFLOW_KEY_SECTIONS) tables[section].call_setData(keys[section]);
            const tableDispose = vi.spyOn(tables.warning, "dispose");
            const collapseDispose = vi.spyOn((workflow as any)._NODE_KEY_COLLAPSES[0], "dispose");
            action("Confirm");
            expect(popup.isConnected).toBe(false);
            expect(tableDispose).toHaveBeenCalled();
            expect(collapseDispose).toHaveBeenCalled();
            const schema = workflow.call_getSchema();
            expect(schema.nodes[0].keys).toEqual(keys);
            workflow.call_setSchema(JSON.parse(JSON.stringify(schema)));
            expect(workflow.call_getSchema()).toEqual(schema);
            open();
            expect((workflow as any)._NODE_KEY_TABLES.error.call_getData()).toEqual(keys.error);
            (workflow as any)._NODE_KEY_TABLES.error.call_setData([]);
            action("Cancel");
            expect(workflow.call_getSchema()).toEqual(schema);
            open();
            for (const section of WORKFLOW_KEY_SECTIONS) (workflow as any)._NODE_KEY_TABLES[section].call_setData([]);
            action("Confirm");
            expect(workflow.call_getSchema().nodes[0].keys).toBeUndefined();
        } finally {dispose();}
    });

    it("uses ComponentInput number and text editors for added rows and disposes an open editor", () => {
        const {workflow, open, dispose} = setup();
        try {
            const popup = open();
            (workflow as any)._NODE_SETTINGS_TABS.set("prop_tabSelected", "keys");
            (workflow as any)._NODE_KEY_COLLAPSES[0].set("prop_collapseBodyIsOpen", true);
            const table = popup.querySelector('[data-workflow-key-section="warning"] component-table-edit')!;
            table.querySelector<HTMLElement>("[data-table-edit-add] [data-part-name='part-border']")!.click();
            const code = table.querySelector<HTMLInputElement>('[data-table-edit-column="code"] input');
            const message = table.querySelector<HTMLInputElement>('[data-table-edit-column="message"] input');
            expect(code?.closest("component-input")).not.toBeNull();
            expect(code?.type).toBe("number");
            expect(message?.closest("component-input")).not.toBeNull();
            expect(message?.type).toBe("text");
            code!.value = "42";
            code!.dispatchEvent(new Event("input", {bubbles: true}));
            message!.value = "Check settings";
            message!.dispatchEvent(new Event("input", {bubbles: true}));
            expect((workflow as any)._NODE_KEY_TABLES.warning.call_getData()[0]).toMatchObject({code: 42, message: "Check settings"});
            expect((workflow as any)._NODE_KEY_TABLES.warning.fn_checkValidate().status).toBe(true);
            workflow.dispose();
            expect(popup.isConnected).toBe(false);
        } finally {dispose();}
    });

    it("keeps the keys tab exclusive to Start", () => {
        const {workflow, open, dispose} = setup("linear");
        try {
            const popup = open();
            expect((workflow as any)._NODE_SETTINGS_TABS.get("prop_tabs").map((tab: any) => tab.id)).toEqual(["public"]);
            expect(popup.querySelector("[data-workflow-key-section]")).toBeNull();
        } finally {dispose();}
    });

    it("rejects malformed imported keys before replacing the saved graph and accepts older schemas", () => {
        const schema = {nodes: [{id: "s", type: "start", title: "Start", x: 0, y: 0}], routes: []};
        expect(validateWorkflowSchema(schema)).toEqual(schema);
        const keys = {warning: [{id: "w", code: 1, message: "Warning"}], error: [], success: []};
        const withKeys = {...schema, nodes: [{...schema.nodes[0], keys}]};
        const validated = validateWorkflowSchema(withKeys);
        keys.warning[0].message = "Changed";
        expect(validated.nodes[0].keys!.warning[0].message).toBe("Warning");
        for (const row of [
            {id: "w", code: "1", message: "Text"}, {id: "w", code: NaN, message: "Text"},
            {id: "w", code: Infinity, message: "Text"}, {id: "w", code: 1, message: " "},
        ]) expect(() => validateWorkflowSchema({...schema, nodes: [{...schema.nodes[0], keys: {...keys, warning: [row]}}]})).toThrow();
        expect(() => validateWorkflowSchema({...schema, nodes: [{...schema.nodes[0], keys: {warning: []}}]})).toThrow();
        expect(() => validateWorkflowSchema({...schema, nodes: [{...schema.nodes[0], type: "linear", keys}]})).toThrow();
        const {workflow, dispose} = setup();
        try {
            const before = workflow.call_getSchema();
            expect(() => workflow.call_setSchema({...schema, nodes: [{...schema.nodes[0], keys: {...keys, error: [{id: "invalid", code: "oops", message: "Error"}]}}]})).toThrow();
            expect(workflow.call_getSchema()).toEqual(before);
        } finally {dispose();}
    });
});
