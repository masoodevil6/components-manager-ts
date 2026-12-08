// @vitest-environment jsdom
import {afterEach, describe, expect, it, vi} from "vitest";
import * as CoreEvent from "@/core_event";
import * as Core from "@/core";
import * as CoreReactive from "@/core_reactive";
import * as CoreObservable from "@/core_observable";
import {runComponentScenario} from "../../src/framework/module_performance/core/ComponentScenario";
import {Consumer} from "../../src/consumer";
import {ComponentCustomForm} from "../../src/framework/module_ui/module_components/lists/componentCustomForm/ComponentCustomForm";
import {CustomFormFieldType, CustomFormMode} from "../../src/framework/module_ui/module_components/lists/componentCustomForm/Props";
import {ComponentCodeMirror} from "../../src/framework/module_ui/module_components/lists/componentCodeMirror/ComponentCodeMirror";
import {customFormPerformanceScenarios} from "../../src/framework/module_ui/module_components/lists/componentCustomForm/performance";
import {
    Get_ComponentWorkflowChildren,
    Get_ComponentWorkflowMetadata,
} from "../../src/framework/module_core/module_components/tools/workflow/ComponentWorkflowComposition";

afterEach(() => {
    vi.restoreAllMocks();
    document.body.replaceChildren();
    document.getElementById("component-loading-styles")?.remove();
});

async function waitForEditControls(form: ComponentCustomForm): Promise<void> {
    const layoutCreatorRuntime = (form as any)._LAYOUT_CREATOR_RUNTIME_PROMISE as Promise<unknown> | null;
    if (layoutCreatorRuntime) await layoutCreatorRuntime;
    const layouts = () => ((form as any)._DYNAMIC_CHILDREN ?? [])
        .filter((child: any) => Array.isArray(child?._COLUMN_CREATORS));
    await Promise.all(layouts()
        .map((layout: any) => layout._ELEMENT_CREATOR_RUNTIME_PROMISE)
        .filter((promise: unknown): promise is Promise<unknown> => Boolean(promise)));
    const creators = layouts().flatMap((layout: any) => [
        layout._MAIN_ELEMENT_CREATOR,
        ...(layout._COLUMN_CREATORS ?? []),
    ]).filter(Boolean);
    await Promise.all(creators
        .map((creator: any) => creator._EDIT_RUNTIME_PROMISE)
        .filter((promise: unknown): promise is Promise<unknown> => Boolean(promise)));
}

describe("CustomForm performance scenarios", () => {
    it("renders lazy run fields in the consumer's event runtime", async () => {
        const app = Consumer.create({id: "test.custom-form-consumer-runtime"});
        let form: ComponentCustomForm | null = null;

        app.events.run(() => {
            form = new ComponentCustomForm({
                prop_customFormMode: CustomFormMode.RUN,
                prop_customFormGroups: [{
                    id: "consumer-run-group",
                    title: "Consumer run group",
                    fields: [{id: "name", name: "name", label: "Name", type: CustomFormFieldType.INPUT}],
                }],
            } as any);
            document.body.appendChild(form.getElement());
        });

        try {
            await (form as any)._FIELD_RUNTIME_PROMISE;

            const ownerWorkflow = form!.getComponentWorkflow();
            const children = Get_ComponentWorkflowChildren(ownerWorkflow);
            expect(form!.getElement().querySelector('input[name="name"]')).not.toBeNull();
            expect(form!.getElement().querySelector("component-form")).not.toBeNull();
            expect(form!.getElement().querySelector("component-collapse-line")).not.toBeNull();
            expect(form!.getElement().querySelector("[data-field-runtime-loading]")).toBeNull();
            expect(children.length).toBeGreaterThan(0);
            for (const [, child] of children) {
                expect(CoreEvent.getDispatcherFor(child)).toBe(CoreEvent.getDispatcherFor(ownerWorkflow));
            }
        } finally {
            form?.dispose();
            app.dispose();
        }
    });

    it("renders lazy edit groups in the consumer's event runtime", async () => {
        const app = Consumer.create({id: "test.custom-form-consumer-edit-runtime"});
        let form: ComponentCustomForm | null = null;

        app.events.run(() => {
            form = new ComponentCustomForm({
                prop_customFormMode: CustomFormMode.EDIT,
                prop_customFormGroups: [{
                    id: "consumer-edit-group",
                    title: "Consumer edit group",
                    fields: [{id: "name", name: "name", label: "Name", type: CustomFormFieldType.INPUT}],
                }],
            } as any);
            document.body.appendChild(form.getElement());
        });

        try {
            await waitForEditControls(form!);

            const ownerWorkflow = form!.getComponentWorkflow();
            const dispatcher = CoreEvent.getDispatcherFor(ownerWorkflow);
            let titleInputWorkflow: CoreEvent.TStepRef | null = null;
            const inspectChildren = (workflow: CoreEvent.TStepRef): void => {
                for (const [, child] of Get_ComponentWorkflowChildren(workflow)) {
                    expect(CoreEvent.getDispatcherFor(child)).toBe(dispatcher);
                    const metadata = Get_ComponentWorkflowMetadata(child);
                    if (metadata?.component?.name === "componentInput"
                        && metadata.childName?.includes(Core.Dictionary.WorkflowNodeNames.customFormGroupTitle)) {
                        titleInputWorkflow = child;
                    }
                    inspectChildren(child);
                }
            };

            expect(form!.getElement().querySelector("[data-layout-creator-loading]")).toBeNull();
            expect(form!.getElement().querySelector('input[name="name"]')).not.toBeNull();
            inspectChildren(ownerWorkflow);
            expect(titleInputWorkflow).not.toBeNull();
            const componentAncestors: string[] = [];
            let ancestor = (titleInputWorkflow as any)?.getParent();
            while (ancestor) {
                const metadata = Get_ComponentWorkflowMetadata(ancestor);
                if (metadata?.kind === "component" && metadata.component?.name) {
                    componentAncestors.push(metadata.component.name);
                }
                ancestor = ancestor.getParent();
            }
            expect(componentAncestors).toContain("componentCollapse");
        } finally {
            form?.dispose();
            app.dispose();
        }
    });

    it("runs CodeMirror output in the editor's consumer event runtime", async () => {
        const app = Consumer.create({id: "test.custom-form-code-mirror-runtime"});
        let codeMirror: ComponentCodeMirror | null = null;
        let form: ComponentCustomForm | null = null;

        app.events.run(() => {
            codeMirror = new ComponentCodeMirror({
                prop_canRun: true,
                prop_value: "render custom form",
                prop_run: () => {
                    const submittedData = new CoreObservable.App(undefined);
                    const result = CoreReactive.App.div({attrs: {"data-test-result": "true"}});
                    submittedData.subscribe((value) => result.getElement().textContent = JSON.stringify(value));
                    form = new ComponentCustomForm({
                        prop_customFormMode: CustomFormMode.RUN,
                        prop_customFormGroups: [
                            {
                                id: "code-mirror-account",
                                title: "Account details",
                                fields: [{id: "name", name: "name", label: "Name", type: CustomFormFieldType.INPUT}],
                            },
                            {
                                id: "code-mirror-preferences",
                                title: "Preferences",
                                fields: [{id: "about", name: "about", label: "About", type: CustomFormFieldType.TEXTAREA}],
                            },
                        ],
                    } as any);
                    return CoreReactive.App.div({
                        children: [form, result],
                    }).getElement();
                },
            } as any);
            document.body.appendChild(codeMirror.getElement());
        });

        try {
            codeMirror!.run();
            await (form as any)._FIELD_RUNTIME_PROMISE;

            const editorWorkflow = codeMirror!.getComponentWorkflow();
            const formWorkflow = form!.getComponentWorkflow();
            expect(CoreEvent.getDispatcherFor(formWorkflow)).toBe(CoreEvent.getDispatcherFor(editorWorkflow));
            expect(Get_ComponentWorkflowChildren(editorWorkflow).some(([, child]) => child.identity === formWorkflow.identity)).toBe(true);
            expect(form!.getElement().querySelector('input[name="name"]')).not.toBeNull();
            expect(form!.getElement().querySelector("component-collapse-line")).not.toBeNull();
            expect(codeMirror!.getElement().querySelector("[data-test-result='true']")).not.toBeNull();
            expect(form!.getElement().querySelector("[data-field-runtime-loading]")).toBeNull();
        } finally {
            codeMirror?.dispose();
            form?.dispose();
            app.dispose();
        }
    });

    it("loads run controls without loading editor layout support", async () => {
        const loadLayoutCreatorRuntime = vi.spyOn(ComponentCustomForm.prototype as any, "loadLayoutCreatorRuntime");
        const form = new ComponentCustomForm({
            prop_customFormMode: CustomFormMode.RUN,
            prop_customFormGroups: [{
                id: "run-group",
                title: "Run group",
                fields: [{id: "name", name: "name", label: "Name", type: CustomFormFieldType.INPUT}],
            }],
        } as any);

        try {
            const element = form.getElement();
            expect(loadLayoutCreatorRuntime).not.toHaveBeenCalled();
            expect((form as any)._LAYOUT_CREATOR_RUNTIME_PROMISE).toBeNull();
            expect(element.querySelector("[data-field-runtime-loading]")).not.toBeNull();
            await (form as any)._FIELD_RUNTIME_PROMISE;
            expect(element.querySelector('input[name="name"]')).not.toBeNull();
            expect((form as any)._FIELD_RUNTIME.ComponentInputDescription).toBeUndefined();
            expect((form as any)._FIELD_RUNTIME.ComponentInputCheckBox).toBeUndefined();
            expect((form as any)._FIELD_RUNTIME.ComponentInputRadioBox).toBeUndefined();
            expect((form as any)._FIELD_RUNTIME.ComponentInputListSelector).toBeUndefined();
            expect(element.querySelector("[data-layout-creator-loading]")).toBeNull();
            expect(element.querySelector("[data-field-runtime-loading]")).toBeNull();
        } finally {
            form.dispose();
        }
    });

    it("loads field controls in run mode through the deferred runtime", async () => {
        const loadFieldRuntime = vi.spyOn(ComponentCustomForm.prototype as any, "loadFieldRuntime");
        const form = new ComponentCustomForm({
            prop_customFormMode: CustomFormMode.RUN,
            prop_customFormGroups: [{
                id: "run-group",
                title: "Run group",
                fields: [{id: "about", name: "about", label: "About", type: CustomFormFieldType.TEXTAREA}],
            }],
        } as any);

        try {
            expect(loadFieldRuntime).toHaveBeenCalledOnce();
            await (form as any)._FIELD_RUNTIME_PROMISE;
            expect((form as any)._FIELD_RUNTIME).not.toBeNull();
            expect((form as any)._FIELD_RUNTIME.ComponentInputDescription).toBeDefined();
            expect((form as any)._FIELD_RUNTIME.ComponentInputCheckBox).toBeUndefined();
            expect((form as any)._FIELD_RUNTIME.ComponentInputRadioBox).toBeUndefined();
            expect((form as any)._FIELD_RUNTIME.ComponentInputListSelector).toBeUndefined();
            expect(form.getElement().querySelector("textarea")).not.toBeNull();
            expect(form.getElement().querySelector("[data-field-runtime-loading]")).toBeNull();
        } finally {
            form.dispose();
        }
    });

    it("loads only the optional controls used by run fields", async () => {
        const form = new ComponentCustomForm({
            prop_customFormMode: CustomFormMode.RUN,
            prop_customFormGroups: [{
                id: "run-group",
                title: "Run group",
                fields: [
                    {id: "active", name: "active", label: "Active", type: CustomFormFieldType.CHECKBOX},
                    {id: "topics", name: "topics", label: "Topics", type: CustomFormFieldType.SELECT, options: [{label: "First", value: "first"}]},
                ],
            }],
        } as any);

        try {
            await (form as any)._FIELD_RUNTIME_PROMISE;
            const runtime = (form as any)._FIELD_RUNTIME;
            expect(runtime.ComponentInputCheckBox).toBeDefined();
            expect(runtime.ComponentInputListSelector).toBeDefined();
            expect(runtime.ComponentInputDescription).toBeUndefined();
            expect(runtime.ComponentInputRadioBox).toBeUndefined();
            expect(form.getElement().querySelectorAll("input").length).toBeGreaterThan(0);
            expect(form.getElement().querySelector("component-input-list-selector")).not.toBeNull();
        } finally {
            form.dispose();
        }
    });

    it("renders the add-group icon without loading a ComponentIcon wrapper", async () => {
        const form = new ComponentCustomForm({
            prop_customFormMode: CustomFormMode.EDIT,
            prop_customFormGroups: [],
        } as any);

        try {
            const root = form.getElement();
            document.body.appendChild(root);
            await (form as any)._LAYOUT_CREATOR_RUNTIME_PROMISE;

            const addGroup = root.querySelector('[data-mode="EDIT"] [role="button"]');
            const svg = addGroup?.querySelector<SVGSVGElement>("svg");
            expect(addGroup).not.toBeNull();
            expect(svg).not.toBeNull();
            expect(svg?.getAttribute("viewBox")).toBe("0 0 24 24");
            expect(svg?.getAttribute("width")).toBe("20px");
            expect(addGroup?.querySelector("component-icon")).toBeNull();
            expect(addGroup?.querySelector('i[title]')).not.toBeNull();
        } finally {
            form.dispose();
        }
    });

    it("loads the group-delete confirmation only when deletion is requested", async () => {
        const form = new ComponentCustomForm({
            prop_customFormMode: CustomFormMode.EDIT,
            prop_customFormGroups: [{id: "group", title: "Group", fields: []}],
        } as any);

        try {
            expect((form as any)._DELETE_CONFIRM).toBeNull();
            (form as any).confirmRemoveGroup("group", new Event("click"));
            const loading = (form as any)._DELETE_CONFIRM_LOADING as Promise<void>;
            expect(loading).toBeInstanceOf(Promise);
            await loading;
            expect((form as any)._DELETE_CONFIRM).not.toBeNull();
            expect((form as any)._DELETE_CONFIRM_ELEMENT).not.toBeNull();
        } finally {
            form.dispose();
        }
    });

    it("loads the group settings dialog only when it is requested", async () => {
        const form = new ComponentCustomForm({
            prop_customFormMode: CustomFormMode.EDIT,
            prop_customFormGroups: [],
        } as any);

        try {
            expect((form as any)._GROUP_SETTINGS_WINDOWS.size).toBe(0);
            (form as any).openGroupSettingsWindow(null, new Event("click"));
            expect((form as any)._GROUP_SETTINGS_WINDOW_LOADS.has("new-group")).toBe(true);

            for (let attempt = 0; attempt < 100 && (form as any)._GROUP_SETTINGS_WINDOW_LOADS.has("new-group"); attempt++) {
                await new Promise((resolve) => setTimeout(resolve, 0));
            }

            expect((form as any)._GROUP_SETTINGS_WINDOW_LOADS.has("new-group")).toBe(false);
            expect((form as any)._GROUP_SETTINGS_WINDOWS.has("new-group")).toBe(true);
            expect(document.body.childElementCount).toBeGreaterThan(0);
        } finally {
            form.dispose();
        }
    });

    it("creates edit controls from lightweight templates for each supported field type", async () => {
        const loadLayoutCreatorRuntime = vi.spyOn(ComponentCustomForm.prototype as any, "loadLayoutCreatorRuntime");
        const options = [{label: "First", value: "first"}, {label: "Second", value: "second"}];
        const form = new ComponentCustomForm({
            prop_customFormMode: CustomFormMode.EDIT,
            prop_customFormGroups: [{
                id: "mixed",
                title: "Mixed fields",
                fields: [
                    {id: "name", name: "name", label: "Name", type: CustomFormFieldType.INPUT},
                    {id: "about", name: "about", label: "About", type: CustomFormFieldType.TEXTAREA},
                    {id: "active", name: "active", label: "Active", type: CustomFormFieldType.CHECKBOX},
                    {id: "contact", name: "contact", label: "Contact", type: CustomFormFieldType.RADIO, options},
                    {id: "topic", name: "topic", label: "Topic", type: CustomFormFieldType.SELECT, options},
                ],
            }],
        } as any);
        const root = form.getElement();
        document.body.appendChild(root);
        await waitForEditControls(form);

        expect(loadLayoutCreatorRuntime).toHaveBeenCalled();
        expect((form as any)._LAYOUT_CREATOR_RUNTIME).not.toBeNull();
        expect(root.querySelector("[data-layout-creator-loading]")).toBeNull();
        const text = root.textContent ?? "";
        expect((root.querySelector('input[name="custom-form-group-title-mixed"]') as HTMLInputElement)?.value).toBe("Mixed fields");
        expect(text.includes("Name")).toBe(true);
        expect(text.includes("About")).toBe(true);
        expect(text.includes("Active")).toBe(true);
        expect(text.includes("First")).toBe(true);
        expect(text.includes("Second")).toBe(true);
        expect(root.querySelector("textarea")).not.toBeNull();
        form.dispose();
    });

    it.each(customFormPerformanceScenarios)("runs and cleans up $id", async (scenario) => {
        const host = document.createElement("div");
        document.body.appendChild(host);
        const progress: number[] = [];

        try {
            const result = await runComponentScenario(scenario, host, 5, 2, (done) => progress.push(done));
            expect(progress).toEqual([1, 2]);
            expect(result).toMatchObject({scenarioId: scenario.id, iterations: 2, inputNodes: 5, maxNodes: null, maxDepth: null, truncated: null});
            expect(result.visibleNodes).toBeGreaterThanOrEqual(5);
            expect(result.domElements).toBeGreaterThan(result.visibleNodes ?? 0);
            expect(result.createP95Ms).toBeGreaterThanOrEqual(result.createMedianMs);
            expect(document.querySelectorAll("#component-loading-styles").length).toBeLessThanOrEqual(1);
            expect(host.childElementCount).toBe(0);
        } finally {
            host.remove();
        }
    });
});
