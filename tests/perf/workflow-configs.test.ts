// @vitest-environment jsdom
import {describe, expect, it, vi} from "vitest";
import "@/framework";
import "@/ui_components/lists";
import * as UiCategory from "@/ui_categories";
import type {WorkflowSchema} from "../../src/framework/module_ui/module_components/lists/componentWorkflow/WorkflowSchema";

const schema: WorkflowSchema = {nodes: [{id: "start", type: "start", title: "Start", x: 10, y: 10,
    config: [
        {id: "host", label: "Host", name: "host", type: "text", settings: {defaultValue: "localhost", required: true}},
        {id: "retries", label: "Retries", name: "retries", type: "number", settings: {defaultValue: 3}},
        {id: "enabled", label: "Enabled", name: "enabled", type: "boolean", settings: {defaultValue: true}},
        {id: "extra", label: "Extra", name: "extra", type: "json", settings: {defaultValue: {mode: "test"}}},
    ],
    forms: [{id: "email", name: "email", label: "Email", type: "INPUT"}],
}], routes: []};

async function open(workflow: any) {
    workflow.getElement().querySelector('button[aria-label="setting"]').click();
    await vi.waitFor(() => expect(workflow._CONFIG_EDITOR).not.toBeNull(), {timeout: 10000});
    workflow._SETTINGS_TABS.set("prop_tabSelected", "config");
    await vi.waitFor(() => expect(document.querySelector('[data-workflow-settings-window] input[name="host"]')).not.toBeNull());
    return document.querySelector<HTMLElement>('[data-workflow-settings-window]')!;
}

function edit(root: HTMLElement, name: string, value: string) {
    const input = root.querySelector<HTMLInputElement | HTMLTextAreaElement>(`[name="${name}"]`)!;
    input.value = value;
    input.dispatchEvent(new Event("input", {bubbles: true}));
}

function submit(root: HTMLElement) {
    root.querySelector("[data-workflow-settings-body] form")!.dispatchEvent(new Event("submit", {bubbles: true, cancelable: true}));
}

function choose(workflow: any, id: string) {
    const selector = workflow._CONFIG_EDITOR.selector;
    const item = selector.get("prop_list").find((entry: any) => entry.id === id);
    selector.toggle(item);
    selector.accept(new Event("click"));
}

function clickConfirm(action: string) {
    const popup = document.querySelector('[data-workflow-config-delete-window]')!;
    [...popup.querySelectorAll<HTMLButtonElement>("button")].find((button) => button.textContent?.trim() === action)!.click();
}

describe("Workflow runtime configs", () => {
    it("opens Public before Config and validates and saves workflow title and name", async () => {
        const workflow = UiCategory.UI.Contents.Workflow();
        const instance = workflow as any;
        const openPublic = async () => {
            workflow.getElement().querySelector<HTMLButtonElement>('button[aria-label="setting"]')!.click();
            await vi.waitFor(() => expect(instance._PUBLIC_FORM).not.toBeNull());
            await instance._PUBLIC_FORM._FIELD_RUNTIME_PROMISE;
            return document.querySelector<HTMLElement>("[data-workflow-public-settings]")!;
        };
        try {
            let root = await openPublic();
            expect(instance._SETTINGS_TABS.get("prop_tabs").map((tab: any) => tab.id)).toEqual(["public", "config"]);
            expect(instance._SETTINGS_TABS.get("prop_tabSelected")).toBe("public");
            expect(root.querySelector('button[type="submit"]')).toBeNull();
            const send = async () => {
                instance._SETTINGS_WINDOW._BUTTON_ACCEPT.getElement().querySelector("button").click();
                await Promise.resolve();
                await Promise.resolve();
                await Promise.resolve();
                await Promise.resolve();
            };
            edit(root, "title", "گردش‌کار سفارش‌ها");
            edit(root, "description", "توضیحات گردش‌کار\nخط دوم");
            for (const invalid of ["Order", "order name", "نام", "order-name", "order@name"]) {
                edit(root, "name", invalid);
                await send();
                expect(workflow.get("prop_workflowName")).toBe("");
                expect(workflow.get("prop_workflowTitle")).toBe("");
                expect(workflow.get("prop_workflowDescription")).toBe("");
                expect(instance._SETTINGS_WINDOW._KEYBOARD_CLOSED).toBe(false);
                expect(instance._SETTINGS_WINDOW._CLOSE_TIMEOUT_ID).toBeNull();
                expect(instance._SETTINGS_WINDOW.getElement().querySelector('[id^="component-window-structure-"]')?.classList.contains("d-none")).toBe(false);
                const errors = document.querySelector('[data-workflow-public-errors]')!;
                expect(errors.textContent).toContain("Workflow name");
                expect(errors.closest('[data-workflow-public-settings]')).toBeNull();
            }
            edit(root, "name", "order_flow_2");
            await send();
            expect(workflow.get("prop_workflowTitle")).toBe("گردش‌کار سفارش‌ها");
            expect(workflow.get("prop_workflowName")).toBe("order_flow_2");
            expect(workflow.get("prop_workflowDescription")).toBe("توضیحات گردش‌کار\nخط دوم");
            expect(instance._SETTINGS_MESSAGES.get("prop_messages")).toEqual([]);
            await vi.waitFor(() => expect(instance._SETTINGS_WINDOW.getElement().querySelector('[id^="component-window-structure-"]')?.classList.contains("d-none")).toBe(true));
            root = await openPublic();
            expect(instance._SETTINGS_MESSAGES.get("prop_messages")).toEqual([]);
            edit(root, "name", "unsaved");
            edit(root, "description", "unsaved description");
            instance._SETTINGS_WINDOW.call_close();
            root = await openPublic();
            expect(root.querySelector<HTMLInputElement>('input[name="name"]')?.value).toBe("order_flow_2");
            expect(root.querySelector<HTMLTextAreaElement>('textarea[name="description"]')?.value).toBe("توضیحات گردش‌کار\nخط دوم");
        } finally {workflow.dispose();}
    });

    it("selects a render config above the form, preserves it on reopen, and clears deleted configs", async () => {
        const configs = [
            {id: "development", title: "Development", values: {host: "localhost"}},
            {id: "production", title: "Production", values: {host: "prod.example.com"}},
        ];
        const workflow = UiCategory.UI.Contents.Workflow({prop_configs: configs});
        try {
            workflow.call_setSchema(schema);
            const button = workflow.getElement().querySelector<HTMLButtonElement>('[data-workflow-bottom-toolbar] button')!;
            button.click();
            const instance = workflow as any;
            const selector = instance._RENDER_CONFIG_SELECTOR;
            const popup = document.querySelector('[data-workflow-render-window]')!;
            expect(selector.get("prop_list")).toEqual(configs.map((config) => ({id: config.id, name: config.title})));
            expect(popup.querySelector('[data-workflow-render-config-selector]')?.nextElementSibling?.hasAttribute("data-workflow-render-form")).toBe(true);
            selector.toggle({id: "production", name: "Production"});
            selector.accept(new Event("click"));
            await vi.waitFor(() => expect(instance._RENDER_FORM).not.toBeNull());
            expect(instance._RENDER_FORM.get("prop_customFormFormOptions").prop_data).toEqual({CONFIG: configs[1]});
            expect(popup.querySelector('input[name="host"]')).toBeNull();
            instance._RENDER_FORM.get("prop_customFormFormOptions").prop_data.CONFIG.values.host = "mutated";
            expect(workflow.get("prop_configs")[1].values.host).toBe("prod.example.com");
            instance._RENDER_WINDOW.call_close();
            button.click();
            expect(selector.get("prop_value")).toEqual([{id: "production", name: "Production"}]);
            await vi.waitFor(() => expect(instance._RENDER_FORM).not.toBeNull());
            expect(instance._RENDER_FORM.get("prop_customFormFormOptions").prop_data.CONFIG.values.host).toBe("prod.example.com");
            workflow.set("prop_configs", [configs[0]]);
            expect(selector.get("prop_value")).toEqual([]);
            await vi.waitFor(() => expect(instance._RENDER_FORM).not.toBeNull());
            expect(instance._RENDER_FORM.get("prop_customFormFormOptions").prop_data).toEqual({CONFIG: null});
        } finally {workflow.dispose();}
        expect(document.querySelector('[data-workflow-render-window]')).toBeNull();
    });

    it("creates and updates typed config values, validates input, emits snapshots, and keeps schema independent", async () => {
        const confirm = vi.fn();
        const workflow = UiCategory.UI.Contents.Workflow({prop_configs: []}, {CONFIG_CONFIRM: confirm});
        try {
            workflow.call_setSchema(schema);
            const before = workflow.call_getSchema();
            const popup = await open(workflow);
            expect(popup.querySelector('input[name="email"]')).toBeNull();
            expect(popup.querySelector('[data-workflow-config-delete]')).toBeNull();
            submit(popup);
            expect(confirm).not.toHaveBeenCalled();
            expect(popup.textContent).toContain("Enter a config title");
            edit(popup, "workflow_config_title", "Development");
            edit(popup, "host", "");
            submit(popup);
            expect(confirm).not.toHaveBeenCalled();
            edit(popup, "host", "dev.example.com");
            edit(popup, "retries", "12.5");
            edit(popup, "extra", "{bad json");
            submit(popup);
            expect(confirm).not.toHaveBeenCalled();
            expect(popup.textContent).toContain("Invalid value for Extra");
            edit(popup, "extra", '{"mode":"development"}');
            submit(popup);
            expect(confirm).toHaveBeenCalledOnce();
            const config = workflow.get("prop_configs")[0];
            expect(config).toEqual({id: expect.any(String), title: "Development", values: {
                host: "dev.example.com", retries: 12.5, enabled: true, extra: {mode: "development"},
            }});
            expect(confirm.mock.calls[0][1]).toEqual({CONFIG: config, CONFIGS: [config]});
            expect(workflow.call_getSchema()).toEqual(before);
            confirm.mock.calls[0][1].CONFIG.values.host = "changed by consumer";
            expect(workflow.get("prop_configs")[0].values.host).toBe("dev.example.com");
            await vi.waitFor(() => expect(popup.querySelector<HTMLInputElement>('input[name="host"]')?.value).toBe("dev.example.com"));
            expect(popup.querySelector('[data-workflow-config-delete]')).not.toBeNull();
            edit(popup, "workflow_config_title", "Updated");
            submit(popup);
            expect(confirm).toHaveBeenCalledTimes(2);
            expect(workflow.get("prop_configs")).toHaveLength(1);
            expect(workflow.get("prop_configs")[0]).toMatchObject({id: config.id, title: "Updated"});
        } finally {workflow.dispose();}
        expect(document.querySelector('[data-workflow-settings-window]')).toBeNull();
    });

    it("selects supplied configs in ACL, discards drafts, and deletes only after confirmation", async () => {
        const initial = [{id: "production", title: "Production", values: {host: "prod.example.com", retries: 8, enabled: false, extra: {mode: "prod"}}}];
        const removed = vi.fn();
        const confirmed = vi.fn();
        const workflow = UiCategory.UI.Contents.Workflow({prop_configs: initial}, {CONFIG_DELETE: removed, CONFIG_CONFIRM: confirmed});
        try {
            workflow.call_setSchema(schema);
            const popup = await open(workflow);
            const editor = (workflow as any)._CONFIG_EDITOR;
            expect(editor.selector.get("prop_list")).toEqual([{id: expect.any(String), name: "New config"}, {id: "production", name: "Production"}]);
            choose(workflow, "production");
            await vi.waitFor(() => expect(popup.querySelector<HTMLInputElement>('input[name="host"]')?.value).toBe("prod.example.com"));
            edit(popup, "host", "unsaved.example.com");
            (workflow as any)._SETTINGS_WINDOW.call_close();
            await open(workflow);
            choose(workflow, "production");
            await vi.waitFor(() => expect(popup.querySelector<HTMLInputElement>('input[name="host"]')?.value).toBe("prod.example.com"));
            expect(workflow.get("prop_configs")).toEqual(initial);
            expect(confirmed).not.toHaveBeenCalled();
            popup.querySelector<HTMLButtonElement>('[data-workflow-config-delete] button')!.click();
            expect(document.querySelector('[data-workflow-config-delete-window]')?.textContent).toContain("Production");
            clickConfirm("Cancel");
            expect(removed).not.toHaveBeenCalled();
            expect(workflow.get("prop_configs")).toEqual(initial);
            popup.querySelector<HTMLButtonElement>('[data-workflow-config-delete] button')!.click();
            clickConfirm("Delete");
            expect(removed).toHaveBeenCalledOnce();
            expect(removed.mock.calls[0][1]).toEqual({CONFIG: initial[0], CONFIGS: []});
            expect(workflow.get("prop_configs")).toEqual([]);
            expect(initial[0].values.host).toBe("prod.example.com");
            expect(popup.querySelector('[data-workflow-config-delete]')).toBeNull();
            workflow.set("prop_configs", initial);
            expect((workflow as any)._CONFIG_EDITOR.selector.get("prop_list")).toContainEqual({id: "production", name: "Production"});
            workflow.call_setSchema({nodes: [], routes: []});
            expect(workflow.get("prop_configs")).toEqual(initial);
            await openEmpty(workflow);
            expect(popup.textContent).toContain("configure its Config fields");
            expect(popup.querySelector("[data-workflow-settings-body] form")).toBeNull();
        } finally {workflow.dispose();}
        expect(document.querySelector('[data-workflow-config-delete-window]')).toBeNull();
    });
});

async function openEmpty(workflow: any) {
    workflow.getElement().querySelector('button[aria-label="setting"]').click();
    await vi.waitFor(() => expect(workflow._CONFIG_EDITOR).not.toBeNull());
}
