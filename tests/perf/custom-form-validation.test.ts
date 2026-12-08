// @vitest-environment jsdom
import {afterEach, describe, expect, it, vi} from "vitest";
import {Consumer} from "../../src/consumer";
import {App as Validators} from "@/util_validators";
import {ComponentCustomForm} from "../../src/framework/module_ui/module_components/lists/componentCustomForm/ComponentCustomForm";
import {CustomFormFieldType as Type, CustomFormMode} from "../../src/framework/module_ui/module_components/lists/componentCustomForm/Props";
import type {CustomFormField, CustomFormFormOptions} from "../../src/framework/module_ui/module_components/lists/componentCustomForm/Props";
import type {CustomFormValidationRule} from "../../src/framework/module_ui/module_components/lists/componentCustomForm/CustomFormValidation";
import {createCustomFormRules} from "../../src/framework/module_ui/module_components/lists/componentCustomForm/ValidationRuntime";
import {createCustomFormSchema, validateCustomFormSchema} from "../../src/framework/module_ui/module_components/lists/componentCustomForm/CustomFormSchema";

const cleanup: Array<() => void> = [];
afterEach(() => {
    cleanup.splice(0).reverse().forEach((dispose) => dispose());
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    document.body.replaceChildren();
});
const field = (patch: Partial<CustomFormField> = {}): CustomFormField => ({id: "f", name: "value", label: "Value", type: Type.INPUT, ...patch});
const schema = (item: CustomFormField) => ({version: 1 as const, groups: [{id: "g", title: "Group", canDisable: true, fields: [item]}]});
const valid = (item: CustomFormField, value: unknown) => Validators.validate("", createCustomFormRules(item, () => value)).every(([result]) => result);

let nextApp = 0;
function mount(fields: CustomFormField[], mode = CustomFormMode.RUN, options: CustomFormFormOptions = {}) {
    const app = Consumer.create({id: `test.custom-form-validation-${++nextApp}`});
    const submit = vi.fn();
    const template = vi.fn();
    const change = vi.fn();
    let form!: ComponentCustomForm;
    app.events.run(() => {
        form = new ComponentCustomForm({
            prop_customFormMode: mode,
            prop_customFormGroups: [{id: "g", title: "Group", canDisable: true, fields}],
            prop_customFormFormOptions: {prop_runFetch: false, ...options},
        }, {SUBMIT: submit, TEMPLATE_CHANGE: template, VALUE_CHANGE: change} as any);
        document.body.appendChild(form.getElement());
    });
    cleanup.push(() => {form.dispose(); app.dispose();});
    const inner = () => (form as any)._DYNAMIC_CHILDREN.find((child: any) => child?._COMPONENT_DEFINITION?.id === "component_form");
    const send = async () => {await app.events.run(() => inner().submit(new Event("submit")));};
    const input = (name: string, value: string) => {
        const control = form.getElement().querySelector<HTMLInputElement>(`input[name="${name}"]`)!;
        control.value = value;
        app.events.run(() => control.dispatchEvent(new Event("input", {bubbles: true})));
        return control;
    };
    return {app, form, root: form.getElement(), submit, template, change, inner, send, input};
}
const errors = (root: HTMLElement, id = "f"): string[] => JSON.parse(root.querySelector(`[data-custom-form-validation="${id}"]`)!.textContent!).validates;

describe("CustomForm validation rules", () => {
    it.each([null, undefined, "", "  ", [], false].map((value) => [value]))("rejects required empty value %j", (value) => {
        expect(valid(field({required: true}), value)).toBe(false);
    });
    it.each([0, "0", true, [0], "text"].map((value) => [value]))("accepts required populated value %j", (value) => {
        expect(valid(field({required: true}), value)).toBe(true);
    });
    it.each([
        [Type.INPUT, {type: "email"}, "a@example.com", "bad"],
        [Type.INPUT, {type: "minLength", params: {min: 3}}, "abc", "ab"],
        [Type.TEXTAREA, {type: "maxLength", params: {max: 3}}, "abc", "abcd"],
        [Type.INPUT, {type: "min", params: {min: 0}}, "0", "-1"],
        [Type.INPUT, {type: "max", params: {max: 5}}, 5, "NaN"],
        [Type.CHECKBOX, {type: "accepted"}, true, false],
        [Type.SELECT, {type: "minItems", params: {min: 1}}, ["a"], []],
        [Type.ACL, {type: "maxItems", params: {max: 1}}, [{id: 1}], [{id: 1}, {id: 2}]],
        [Type.TABLE_EDIT, {type: "minItems", params: {min: 1}}, [{id: "r"}], []],
        [Type.DATE, {type: "minDate", params: {min: 100}}, 100, 99],
        [Type.DATE, {type: "maxDate", params: {max: 200}}, 200, "200"],
        [Type.FILE, {type: "maxFileSize", params: {max: 3}}, [new File(["123"], "a.txt")], [new File(["1234"], "a.txt")]],
        [Type.FILE, {type: "fileAccept", params: {accept: ".pdf,image/*"}}, [new File([], "A.PDF"), new File([], "a.png", {type: "image/png"})], [new File([], "a.txt")]],
        [Type.FILE, {type: "fileAccept", params: {accept: "application/pdf"}}, [new File([], "a", {type: "application/pdf"})], [new File([], "a.pdf", {type: "text/plain"})]],
    ] as Array<[Type, CustomFormValidationRule, unknown, unknown]>)("validates %s using %j", (type, rule, accepted, rejected) => {
        const item = field({type, validation: {rules: [rule]}});
        expect(valid(item, accepted)).toBe(true);
        expect(valid(item, rejected)).toBe(false);
    });
    it("skips format/range rules for optional empty fields and keeps required independent of enabled", () => {
        const item = field({validation: {rules: [{type: "email"}, {type: "minLength", params: {min: 5}}]}});
        expect(valid(item, " ")).toBe(true);
        expect(valid({...item, validation: {...item.validation, enabled: false}}, "bad")).toBe(true);
        expect(valid({...item, required: true, validation: {enabled: false}}, "")).toBe(false);
    });
    it("uses custom messages and replaces rule parameters", () => {
        const rules = createCustomFormRules(field({required: true, validation: {
            requiredMessage: "Required!", rules: [{type: "minLength", params: {min: 5}, message: "At least {{min}}"}],
        }}), () => "");
        expect(Validators.validate("", rules)[0]).toEqual([false, "Required!"]);
        const length = createCustomFormRules(field({validation: {rules: [{type: "minLength", params: {min: 5}, message: "At least {{min}}"}]}}), () => "a");
        expect(Validators.validate("", length)[0]).toEqual([false, "At least 5"]);
    });
});

describe("CustomForm validation schema", () => {
    it("round-trips data-only rules and custom messages through JSON", () => {
        const input = schema(field({required: true, validation: {enabled: false, requiredMessage: "Required!", rules: [{type: "minLength", params: {min: 4}, message: "Four"}]}}));
        expect(createCustomFormSchema(input.groups)).toEqual(input);
        expect(validateCustomFormSchema(JSON.parse(JSON.stringify(input)))).toEqual(input);
    });
    it.each([
        null, [], {enabled: "yes"}, {requiredMessage: 1}, {unknown: true}, {rules: {}},
        {rules: [{type: "unknown"}]}, {rules: [{type: "constructor"}]},
        {rules: [{type: "email", params: {}}]}, {rules: [{type: "email", message: 1}]},
        {rules: [{type: "minLength"}]}, {rules: [{type: "minLength", params: {min: -1}}]},
        {rules: [{type: "minLength", params: {min: 1.5}}]}, {rules: [{type: "min", params: {min: Infinity}}]},
        {rules: [{type: "min", params: {min: "1"}}]}, {rules: [{type: "max", params: {max: 1, extra: 2}}]},
        {rules: [{type: "minItems", params: {min: 1}}]},
    ])("rejects invalid rule configuration %j", (validation) => {
        const input = schema(field({validation: validation as any}));
        expect(() => validateCustomFormSchema(input)).toThrow("Invalid custom form schema");
    });
    it.each(["", "*", "pdf", "image/", ".pdf,", "image/png;script"])("rejects malformed file accept %j", (accept) => {
        expect(() => validateCustomFormSchema(schema(field({type: Type.FILE, validation: {rules: [{type: "fileAccept", params: {accept}}]}})))).toThrow();
    });
});

describe("CustomForm validation integration", () => {
    it("shows live positioned rules on focus, switches fields and disposes the popup", async () => {
        const {form, root, input} = mount([
            field({required: true, validation: {rules: [{type: "email", message: "Bad email"}]}}),
            field({id: "notes", name: "notes", type: Type.TEXTAREA, required: true}),
        ]);
        await (form as any)._FIELD_RUNTIME_PROMISE;
        expect(document.querySelector("[data-custom-form-validation-popup]")).toBeNull();
        expect(root.querySelector("[data-custom-form-validation-messages]")!.classList.contains("visually-hidden")).toBe(true);
        const control = root.querySelector<HTMLInputElement>('input[name="value"]')!;
        control.focus();
        await vi.waitFor(() => expect(document.querySelector('[data-custom-form-validation-popup="f"] component-validate')?.textContent).toContain("Bad email"));
        const marker = () => JSON.parse(document.querySelector('[data-custom-form-validation-popup="f"] script.component-validate')!.textContent!).validates;
        input("value", "bad");
        expect(Object.values(marker())).toEqual(["Bad email"]);
        input("value", "a@example.com");
        expect(marker()).toEqual({});
        const notes = root.querySelector<HTMLTextAreaElement>('textarea[name="notes"]')!;
        notes.focus();
        await vi.waitFor(() => expect(document.querySelector('[data-custom-form-validation-popup="notes"]')).not.toBeNull());
        expect(document.querySelectorAll("[data-custom-form-validation-popup]")).toHaveLength(1);
        expect(document.querySelector('[data-custom-form-validation-popup="f"]')).toBeNull();
        notes.blur();
        expect(document.querySelector("[data-custom-form-validation-popup]")).toBeNull();
        control.focus();
        await vi.waitFor(() => expect(document.querySelector("[data-custom-form-validation-popup]")).not.toBeNull());
        form.dispose();
        expect(document.querySelector("[data-custom-form-validation-popup]")).toBeNull();
    });

    it("keeps table cell and collection validation popups separate", async () => {
        const {form, root} = mount([field({type: Type.TABLE_EDIT, value: [{id: "r", title: "bad"}],
            validation: {rules: [{type: "minItems", params: {min: 2}, message: "Two rows"}]},
            props: {prop_viewMode: "table", prop_columns: [{id: "title", title: "Email", type: "text",
                validation: {rules: [{type: "email", message: "Bad cell"}]}}]},
        })]);
        await (form as any)._FIELD_RUNTIME_PROMISE;
        root.querySelector<HTMLInputElement>('[data-table-edit-column="title"] input')!.focus();
        await vi.waitFor(() => expect(document.querySelector("[data-table-edit-validation-popup]")?.textContent).toContain("Bad cell"));
        expect(document.querySelector("[data-custom-form-validation-popup]")).toBeNull();
        root.querySelector<HTMLElement>("[data-table-edit-add]")!.focus();
        await vi.waitFor(() => expect(document.querySelector("[data-custom-form-validation-popup]")?.textContent).toContain("Two rows"));
        expect(document.querySelector("[data-table-edit-validation-popup]")).toBeNull();
    });

    it.each([Type.CHECKBOX, Type.RADIO, Type.SELECT, Type.ACL, Type.DATE, Type.FILE])(
        "shows positioned required validation for %s", async (type) => {
            const {form, root} = mount([field({type, required: true, options: [{label: "A", value: "a"}]})]);
            await (form as any)._FIELD_RUNTIME_PROMISE;
            const fieldRoot = root.querySelector('[data-custom-form-validation="f"]')!.parentElement!;
            // Composite fields use clickable sections, and ACL's text input is disabled.
            // Exercise the field's delegated focus handler without assuming a native input.
            const control = fieldRoot;
            control.dispatchEvent(new FocusEvent("focusin", {bubbles: true}));
            await vi.waitFor(() => expect(document.querySelector('[data-custom-form-validation-popup="f"] component-validate')).not.toBeNull());
            expect(document.querySelector<HTMLElement>('[data-custom-form-validation-popup="f"] [data-part-name="part-position"]')!.style.zIndex).toBe("302");
            control.dispatchEvent(new FocusEvent("focusout", {bubbles: true}));
            expect(document.querySelector("[data-custom-form-validation-popup]")).toBeNull();
        });

    it("keeps cell feedback invalid when collection rules pass and blocks submit until corrected", async () => {
        const {app, form, root, send, submit} = mount([field({type: Type.TABLE_EDIT, value: [{id: "r", title: "bad"}],
            validation: {rules: [{type: "minItems", params: {min: 1}}]},
            props: {prop_viewMode: "table", prop_columns: [{id: "title", title: "Email", type: "email", required: true,
                validation: {rules: [{type: "email", message: "Invalid cell"}]}}]},
        })]);
        await (form as any)._FIELD_RUNTIME_PROMISE;
        expect(root.querySelector('[data-table-edit-column="title"] input')!.getAttribute("aria-invalid")).toBe("true");
        await send();
        expect(submit).not.toHaveBeenCalled();
        const control = root.querySelector<HTMLInputElement>('[data-table-edit-column="title"] input')!;
        control.value = "a@example.com";
        app.events.run(() => control.dispatchEvent(new Event("input", {bubbles: true})));
        await send();
        expect(submit).toHaveBeenCalledTimes(1);
    });

    it("rejects invalid imported column validation before replacing the form", async () => {
        const {app, form} = mount([field({value: "original"})]);
        await (form as any)._FIELD_RUNTIME_PROMISE;
        const before = form.call_getSchema();
        expect(() => app.events.run(() => form.call_setSchema(schema(field({type: Type.TABLE_EDIT,
            props: {prop_columns: [{id: "x", title: "X", type: "number", validation: {rules: [{type: "email"}]}}]},
        }))))).toThrow("props.prop_columns[0].validation.rules[0].type");
        expect(form.call_getSchema()).toEqual(before);
    });

    it("blocks table cell errors without collection rules and skips disabled table groups", async () => {
        const {app, form, root, send, submit} = mount([field({type: Type.TABLE_EDIT, value: [{id: "r", title: ""}],
            props: {prop_viewMode: "table", prop_columns: [{id: "title", title: "Title", type: "text", required: true, validation: {requiredMessage: "Required cell"}}]},
        })]);
        await (form as any)._FIELD_RUNTIME_PROMISE;
        const exported = form.call_getSchema();
        expect(validateCustomFormSchema(JSON.parse(JSON.stringify(exported)))).toEqual(exported);
        await send();
        expect(submit).not.toHaveBeenCalled();
        const toggle = root.querySelector<HTMLElement>('[data-custom-form-group-disable] [role="checkbox"]')!;
        app.events.run(() => toggle.click());
        await send();
        expect(submit).toHaveBeenCalledTimes(1);
        app.events.run(() => toggle.click());
        await send();
        expect(submit).toHaveBeenCalledTimes(1);
    });

    it("blocks immediate submit, updates accessible feedback before VALUE_CHANGE, then submits valid values", async () => {
        const {form, root, send, input, submit, change} = mount([field({required: true, validation: {
            requiredMessage: "Required value", rules: [{type: "email", message: "Bad email"}],
        }})]);
        await (form as any)._FIELD_RUNTIME_PROMISE;
        expect(errors(root)).toEqual(["Required value"]);
        await send();
        expect(submit).not.toHaveBeenCalled();
        const control = input("value", "bad");
        expect(change).toHaveBeenCalledTimes(1);
        expect(errors(root)).toEqual(["Bad email"]);
        expect(control.getAttribute("aria-invalid")).toBe("true");
        expect(control.getAttribute("aria-describedby")).toContain(root.querySelector("[data-custom-form-validation-messages]")!.id);
        input("value", "a@example.com");
        expect(errors(root)).toEqual([]);
        expect(control.getAttribute("aria-invalid")).toBe("false");
        await send();
        expect(submit).toHaveBeenCalledTimes(1);
        expect(new FormData(submit.mock.calls[0][1].FORM).get("value")).toBe("a@example.com");
    });
    it("gates controller requests using the same validation markers", async () => {
        const controller = vi.fn(() => ({status: true, messages: [], data: {}}));
        const {form, send, input} = mount([field({required: true})], CustomFormMode.RUN, {prop_controller: controller as any});
        await (form as any)._FIELD_RUNTIME_PROMISE;
        await send();
        expect(controller).not.toHaveBeenCalled();
        input("value", "ready");
        await send();
        expect(controller).toHaveBeenCalledTimes(1);
    });
    it("gates automatic fetch before the network request", async () => {
        const fetch = vi.fn();
        vi.stubGlobal("fetch", fetch);
        const {form, send} = mount([field({required: true})], CustomFormMode.RUN, {prop_runFetch: true, prop_url: "/api/form"});
        await (form as any)._FIELD_RUNTIME_PROMISE;
        await send();
        expect(fetch).not.toHaveBeenCalled();
    });
    it("skips disabled groups and restores validation on re-enable", async () => {
        const {app, form, root, send, submit} = mount([field({validation: {rules: [{type: "email", message: "Invalid"}]}, value: "bad"})]);
        await (form as any)._FIELD_RUNTIME_PROMISE;
        const toggle = root.querySelector<HTMLElement>('[data-custom-form-group-disable] [role="checkbox"]')!;
        await send();
        expect(submit).not.toHaveBeenCalled();
        app.events.run(() => toggle.click());
        await send();
        expect(submit).toHaveBeenCalledTimes(1);
        app.events.run(() => toggle.click());
        await send();
        expect(submit).toHaveBeenCalledTimes(1);
    });
    it("uses the actual preset date and observes changes to child values", async () => {
        const {app, form, root} = mount([field({type: Type.DATE, required: true, props: {prop_initialValuePreset: "today"}, validation: {rules: [{type: "minDate", params: {min: 0}}]}})]);
        await (form as any)._FIELD_RUNTIME_PROMISE;
        expect(errors(root)).toEqual([]);
        const date = (form as any)._DYNAMIC_CHILDREN.find((child: any) => child?._COMPONENT_DEFINITION?.id === "component_input_date");
        app.events.run(() => date.set("prop_status", false));
        expect(errors(root)).toHaveLength(1);
    });
    it("revalidates checkbox, selector, table and file values without string conversion", async () => {
        const fields = [
            field({id: "flag", name: "flag", type: Type.CHECKBOX, validation: {rules: [{type: "accepted", message: "Accept"}]}}),
            field({id: "select", name: "select", type: Type.SELECT, options: [{label: "A", value: "a"}], validation: {rules: [{type: "minItems", params: {min: 1}, message: "Select"}]}}),
            field({id: "table", name: "table", type: Type.TABLE_EDIT, props: {prop_columns: [{id: "title", title: "Title", type: "text"}]}, validation: {rules: [{type: "minItems", params: {min: 1}, message: "Row"}]}}),
            field({id: "file", name: "file", type: Type.FILE, required: true, validation: {rules: [{type: "maxFileSize", params: {max: 2}, message: "Large"}]}}),
        ];
        const {app, form, root} = mount(fields);
        await (form as any)._FIELD_RUNTIME_PROMISE;
        for (const id of ["flag", "select", "table", "file"]) expect(errors(root, id)).toHaveLength(1);
        const children = (form as any)._DYNAMIC_CHILDREN;
        app.events.run(() => children.find((child: any) => child?._COMPONENT_DEFINITION?.id === "component_input_check_box").set("prop_value", true));
        // Composite controls report their typed values through the normal field event path.
        app.events.run(() => {
            for (const [index, value] of [[1, ["a"]], [2, [{id: "r"}]], [3, [new File(["123"], "a.txt")]]] as const) {
                (form as any).reportValue(fields[index], fields[index].name, value, new Event("change"));
            }
        });
        expect(errors(root, "flag")).toEqual([]);
        expect(errors(root, "select")).toEqual([]);
        expect(errors(root, "table")).toEqual([]);
        expect(errors(root, "file")).toEqual(["Large"]);
    });
    it("does not mount validators for legacy fields without validation", async () => {
        const {form, root} = mount([field()]);
        await (form as any)._FIELD_RUNTIME_PROMISE;
        expect(root.querySelector("[data-custom-form-validation]")).toBeNull();
        expect((form as any)._VALIDATION_RUNTIME).toBeNull();
    });
    it("keeps table submission data synchronized with validated row edits", async () => {
        const {app, form, root} = mount([field({type: Type.TABLE_EDIT, value: [{id: "r", title: "Before"}],
            props: {prop_columns: [{id: "title", title: "Title", type: "text"}], prop_viewMode: "table"},
            validation: {rules: [{type: "minItems", params: {min: 1}}]},
        })]);
        await (form as any)._FIELD_RUNTIME_PROMISE;
        const input = root.querySelector<HTMLInputElement>('[data-table-edit-column="title"] input')!;
        input.value = "After";
        app.events.run(() => input.dispatchEvent(new Event("input", {bubbles: true})));
        expect(new FormData(root.querySelector("form")!).get("value")).toBe(JSON.stringify([{id: "r", title: "After"}]));
        expect(errors(root)).toEqual([]);
        const table = (form as any)._DYNAMIC_CHILDREN.find((child: any) => child?._COMPONENT_DEFINITION?.id === "component_table_edit");
        app.events.run(() => table.call_deleteRow("r"));
        expect(errors(root)).toHaveLength(1);
        app.events.run(() => table.call_addRow({id: "next", title: "Next"}));
        expect(errors(root)).toEqual([]);
    });
    it("validates selected native files and clears stale errors when the selection changes", async () => {
        const {app, form, root} = mount([field({type: Type.FILE, required: true, validation: {rules: [
            {type: "maxFileSize", params: {max: 2}, message: "Too large"},
            {type: "fileAccept", params: {accept: ".pdf"}, message: "PDF only"},
        ]}})]);
        await (form as any)._FIELD_RUNTIME_PROMISE;
        const input = root.querySelector<HTMLInputElement>('input[type="file"][name="value"]')!;
        const select = (files: File[]) => {
            Object.defineProperty(input, "files", {configurable: true, value: files});
            app.events.run(() => input.dispatchEvent(new Event("change", {bubbles: true})));
        };
        select([new File(["123"], "a.txt")]);
        expect(errors(root)).toEqual(["Too large", "PDF only"]);
        select([new File(["12"], "a.pdf")]);
        expect(errors(root)).toEqual([]);
    });
    it("rejects an invalid imported validation without replacing the current form", async () => {
        const {app, form, root} = mount([field({value: "original"})]);
        await (form as any)._FIELD_RUNTIME_PROMISE;
        const before = form.call_getSchema();
        expect(() => app.events.run(() => form.call_setSchema(schema(field({validation: {rules: [{type: "unknown"} as any]}}))))).toThrow();
        expect(form.call_getSchema()).toEqual(before);
        expect(root.querySelector<HTMLInputElement>('input[name="value"]')!.value).toBe("original");
    });
});

describe("CustomForm validation editor", () => {
    it("edits rules, required and messages, preserves them across layout edits and runs the exported schema", async () => {
        const {app, form, root, template} = mount([field({required: true})], CustomFormMode.EDIT);
        await (form as any)._LAYOUT_CREATOR_RUNTIME_PROMISE;
        const panel = root.querySelector<HTMLElement>('[data-custom-form-validation-field="f"]')!;
        const setting = (name: string) => panel.querySelector<HTMLInputElement>(`[data-validation-setting="${name}"]`)!;
        const change = (name: string, value: string | boolean) => {
            const control = setting(name);
            if (typeof value === "boolean") control.checked = value;
            else control.value = value;
            app.events.run(() => control.dispatchEvent(new Event("change", {bubbles: true})));
        };
        change("requiredMessage", "Please fill this");
        app.events.run(() => panel.querySelector<HTMLButtonElement>('[data-validation-action="add"]')!.click());
        change("type", "minLength");
        change("min", "4");
        change("message", "At least {{min}}");
        change("enabled", false);
        expect(form.call_getSchema().groups[0].fields[0]).toMatchObject({required: true, validation: {
            enabled: false, requiredMessage: "Please fill this", rules: [{type: "minLength", params: {min: 4}, message: "At least {{min}}"}],
        }});
        expect(panel.querySelector<HTMLFieldSetElement>("fieldset")!.disabled).toBe(true);
        change("enabled", true);
        expect(template).toHaveBeenCalled();
        const runtime = (form as any)._LAYOUT_CREATOR_RUNTIME;
        app.events.run(() => (form as any).updateGroupFieldsFromLayout("g", [{
            component: runtime.ComponentInput.Component, properties: {prop_name: "value", prop_labelTitle: "Renamed", prop_value: "abc"}, workflowChildName: "f", col: null,
        }], new Event("layout"), runtime));
        const exported = form.call_getSchema();
        expect(exported.groups[0].fields[0]).toMatchObject({label: "Renamed", required: true, validation: {enabled: true, rules: [{type: "minLength", params: {min: 4}}]}});
        const run = mount([], CustomFormMode.RUN);
        run.app.events.run(() => run.form.call_setSchema(exported));
        await (run.form as any)._FIELD_RUNTIME_PROMISE;
        expect(errors(run.root)).toEqual(["At least 4"]);
        await run.send();
        expect(run.submit).not.toHaveBeenCalled();
        run.input("value", "abcd");
        await run.send();
        expect(run.submit).toHaveBeenCalledTimes(1);
        const current = root.querySelector<HTMLElement>('[data-custom-form-validation-field="f"]')!;
        app.events.run(() => current.querySelector<HTMLButtonElement>('[data-validation-action="remove"]')!.click());
        expect(form.call_getSchema().groups[0].fields[0].validation?.rules).toEqual([]);
    });
    it("offers only rules compatible with the field type and rejects invalid numeric parameters", async () => {
        const {app, form, root} = mount([field({type: Type.FILE})], CustomFormMode.EDIT);
        await (form as any)._LAYOUT_CREATOR_RUNTIME_PROMISE;
        const panel = root.querySelector<HTMLElement>('[data-custom-form-validation-field="f"]')!;
        app.events.run(() => panel.querySelector<HTMLButtonElement>('[data-validation-action="add"]')!.click());
        expect(Array.from(panel.querySelectorAll("option"), (option) => option.value)).toEqual(["minItems", "maxItems", "maxFileSize", "fileAccept"]);
        const minimum = panel.querySelector<HTMLInputElement>('[data-validation-setting="min"]')!;
        minimum.value = "-1";
        app.events.run(() => minimum.dispatchEvent(new Event("change", {bubbles: true})));
        expect((form.call_getSchema().groups[0].fields[0].validation!.rules![0] as any).params.min).toBe(1);
        expect(minimum.getAttribute("aria-invalid")).toBe("true");
    });
    it("supports required-only radio fields without offering unsupported rules", async () => {
        const {app, form, root} = mount([field({type: Type.RADIO})], CustomFormMode.EDIT);
        await (form as any)._LAYOUT_CREATOR_RUNTIME_PROMISE;
        const panel = root.querySelector<HTMLElement>('[data-custom-form-validation-field="f"]')!;
        expect(panel.querySelector<HTMLButtonElement>('[data-validation-action="add"]')!.disabled).toBe(true);
        const required = panel.querySelector<HTMLInputElement>('[data-validation-setting="required"]')!;
        required.checked = true;
        app.events.run(() => required.dispatchEvent(new Event("change", {bubbles: true})));
        expect(form.call_getSchema().groups[0].fields[0].required).toBe(true);
    });
});
