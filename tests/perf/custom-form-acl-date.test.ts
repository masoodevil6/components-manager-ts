// @vitest-environment jsdom
import {afterEach, describe, expect, it, vi} from "vitest";
import * as CoreObservable from "@/core_observable";
import {Consumer} from "../../src/consumer";
import {ComponentCustomForm} from "../../src/framework/module_ui/module_components/lists/componentCustomForm/ComponentCustomForm";
import {CustomFormFieldType, CustomFormMode} from "../../src/framework/module_ui/module_components/lists/componentCustomForm/Props";

afterEach(() => {
    vi.restoreAllMocks();
    document.body.replaceChildren();
});

describe("CustomForm ACL and date fields", () => {
    it("renders both controls, submits their native values, and reports changes", async () => {
        const app = Consumer.create({id: "test.custom-form-acl-date-run"});
        const valueChanges: Array<{name: string; value: unknown}> = [];
        let form: ComponentCustomForm | null = null;
        const roles = [{id: "viewer", name: "Viewer"}];
        const initialDate = 1_800_000_000;

        app.events.run(() => {
            form = new ComponentCustomForm({
                prop_customFormMode: CustomFormMode.RUN,
                prop_customFormGroups: [{
                    id: "access",
                    title: "Access",
                    fields: [
                        {
                            id: "roles",
                            name: "roles",
                            label: "Roles",
                            type: CustomFormFieldType.ACL,
                            value: roles,
                            props: {
                                prop_type: "static",
                                prop_list: [{id: "viewer", name: "Viewer"}, {id: "editor", name: "Editor"}],
                            },
                        },
                        {
                            id: "effective-date",
                            name: "effectiveDate",
                            label: "Effective date",
                            type: CustomFormFieldType.DATE,
                            value: initialDate,
                            props: {prop_type: "gregorian"},
                        },
                        {
                            id: "month-start",
                            name: "monthStart",
                            label: "Month start",
                            type: CustomFormFieldType.DATE,
                            props: {prop_type: "gregorian", prop_initialValuePreset: "current-month-start"},
                        },
                    ],
                }],
            } as any, {
                VALUE_CHANGE: (_event, dataArgs) => valueChanges.push({name: dataArgs.NAME, value: dataArgs.VALUE}),
            } as any);
            document.body.appendChild(form!.getElement());
        });

        try {
            await (form as any)._FIELD_RUNTIME_PROMISE;
            const root = form!.getElement();
            const fieldChildren = (form as any)._DYNAMIC_CHILDREN as any[];
            const acl = fieldChildren.find((child) => child?._COMPONENT_DEFINITION?.id === "component_input_acl");
            const date = fieldChildren.find((child) => child?._COMPONENT_DEFINITION?.id === "component_input_date");
            expect(acl).toBeDefined();
            expect(date).toBeDefined();
            expect(root.querySelector("component-input-acl")).not.toBeNull();
            expect(root.querySelector("component-input-date")).not.toBeNull();
            await (date as any)._RUNTIME_PROMISE;
            expect(root.textContent).toContain("Effective date");
            expect((root.querySelector('input[type="hidden"][name="roles"]') as HTMLInputElement)?.value).toBe(JSON.stringify(roles));
            expect((root.querySelector('input[type="hidden"][name="effectiveDate"]') as HTMLInputElement)?.value).toBe(String(initialDate));
            const expectedMonthStart = new Date();
            expectedMonthStart.setDate(1);
            expectedMonthStart.setHours(0, 0, 0, 0);
            expect((root.querySelector('input[type="hidden"][name="monthStart"]') as HTMLInputElement)?.value)
                .toBe(String(Math.floor(expectedMonthStart.getTime() / 1000)));

            app.events.run(() => {
                acl._STAGED.set([{id: "editor", name: "Editor"}]);
                acl.accept(new Event("change"));
                date._DRAFT_DATE = new CoreObservable.App(new Date(2026, 4, 12));
                date._CALENDAR_TYPE = new CoreObservable.App("gregorian");
                date.acceptDateDraft(new Event("change"));
            });

            expect(valueChanges).toEqual([
                {name: "roles", value: [{id: "editor", name: "Editor"}]},
                {name: "effectiveDate", value: Math.floor(new Date(2026, 4, 12).getTime() / 1000)},
            ]);
            expect((root.querySelector('input[type="hidden"][name="roles"]') as HTMLInputElement)?.value).toBe(JSON.stringify([{id: "editor", name: "Editor"}]));
            expect((root.querySelector('input[type="hidden"][name="effectiveDate"]') as HTMLInputElement)?.value).toBe(String(Math.floor(new Date(2026, 4, 12).getTime() / 1000)));
        } finally {
            form?.dispose();
            app.dispose();
        }
    });

    it("exposes ACL and date controls in the edit layout and restores their field types", async () => {
        const form = new ComponentCustomForm({
            prop_customFormMode: CustomFormMode.EDIT,
            prop_customFormGroups: [],
        } as any);

        try {
            const runtime = await (form as any).loadLayoutCreatorRuntime();
            const aclType = CustomFormFieldType.ACL;
            const dateType = CustomFormFieldType.DATE;
            const aclTemplate = (form as any).createEditFieldTemplate({
                id: "roles", name: "roles", label: "Roles", type: aclType, value: [{id: "viewer", name: "Viewer"}],
                props: {prop_type: "static", prop_list: [{id: "viewer", name: "Viewer"}]},
            }, "access", runtime);
            const dateTemplate = (form as any).createEditFieldTemplate({
                id: "effective-date", name: "effectiveDate", label: "Effective date", type: dateType, value: 1_800_000_000,
                props: {prop_type: "solar"},
            }, "access", runtime);

            expect(runtime.CUSTOM_FORM_LAYOUT_ALLOWED_COMPONENTS).toContain(runtime.FieldsRuntime.ComponentInputAcl.Component);
            expect(runtime.CUSTOM_FORM_LAYOUT_ALLOWED_COMPONENTS).toContain(runtime.FieldsRuntime.ComponentInputDate.Component);
            expect(aclTemplate.componentType).toBe(runtime.FieldsRuntime.ComponentInputAcl.Component);
            expect(dateTemplate.componentType).toBe(runtime.FieldsRuntime.ComponentInputDate.Component);
            expect((form as any).createFieldFromLayoutItem({
                component: aclTemplate.componentType,
                properties: aclTemplate.properties,
                workflowChildName: "roles",
            }, 0, runtime)?.type).toBe(CustomFormFieldType.ACL);
            expect((form as any).createFieldFromLayoutItem({
                component: dateTemplate.componentType,
                properties: dateTemplate.properties,
                workflowChildName: "effective-date",
            }, 1, runtime)?.type).toBe(CustomFormFieldType.DATE);
        } finally {
            form.dispose();
        }
    });
});
