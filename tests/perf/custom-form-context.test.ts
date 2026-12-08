// @vitest-environment jsdom
import {afterEach, expect, it, vi} from "vitest";
import {Consumer} from "../../src/consumer";
import {ComponentCustomForm} from "../../src/framework/module_ui/module_components/lists/componentCustomForm/ComponentCustomForm";
import {CustomFormFieldType as Type, CustomFormMode} from "../../src/framework/module_ui/module_components/lists/componentCustomForm/Props";
import type {CustomFormField} from "../../src/framework/module_ui/module_components/lists/componentCustomForm/Props";

const cleanup: (() => void)[] = [];
afterEach(() => {cleanup.splice(0).reverse().forEach((fn) => fn()); document.body.replaceChildren();});
let nextId = 0;
async function mount(fields: CustomFormField[], methods: any = {}) {
    const app = Consumer.create({id: `test.form-context-${++nextId}`});
    let form!: ComponentCustomForm;
    app.events.run(() => {
        form = new ComponentCustomForm({prop_customFormMode: CustomFormMode.RUN,
            prop_customFormGroups: [{id: "g", title: "Group", fields}],
            prop_customFormFormOptions: {prop_runFetch: false}}, methods);
        document.body.append(form.getElement());
    });
    cleanup.push(() => {form.dispose(); app.dispose();});
    await (form as any)._VIEW_READY;
    return {app, form, context: form.call_getContext(), root: form.getElement()};
}
const field = (name: string, type = Type.INPUT, extra: Partial<CustomFormField> = {}): CustomFormField =>
    ({id: name, name, label: name, type, ...extra});

it("updates a dependent input from ACL with live context and preserves DOM, validation and submission", async () => {
    const change = vi.fn((_event, data) => {
        expect(data.CONTEXT.fields[data.NAME].getValue()).toEqual(data.VALUE);
        if (data.NAME === "acl") data.CONTEXT.fields.title.setValue("Products");
    });
    const events = vi.fn();
    const {app, form, context, root} = await mount([
        field("acl", Type.ACL, {props: {prop_type: "static", prop_list: [{id: 1, name: "Products"}]}}),
        field("title", Type.INPUT, {required: true}),
    ], {VALUE_CHANGE: change, FIELD_EVENT: events});
    const nativeForm = root.querySelector("form")!;
    const input = root.querySelector('input[name="title"]');
    const acl = context.fields.acl!.component as any;
    app.events.run(() => {acl._STAGED.set([{id: 1, name: "Products"}]); acl.accept(new Event("click"));});
    expect(change).toHaveBeenCalledTimes(1);
    expect(change.mock.calls[0][1]).toMatchObject({NAME: "acl", PREVIOUS_VALUE: [], SOURCE: "user"});
    expect(root.querySelector("form")).toBe(nativeForm);
    expect(root.querySelector('input[name="title"]')).toBe(input);
    expect(new FormData(nativeForm).get("title")).toBe("Products");
    expect((await form.fn_checkValidation()).status).toBe(true);
    expect(events.mock.calls.map((call) => call[1].EVENT)).toEqual(["CHANGE", "ACCEPT"]);
    form.set("prop_showBtnSubmit", false);
    await (form as any)._VIEW_READY;
    expect(context.fields.title!.getValue()).toBe("Products");
});

it("synchronizes auxiliary submission values across field types and keeps patches silent", async () => {
    const change = vi.fn();
    const {context, root} = await mount([
        field("text", Type.TEXTAREA), field("check", Type.CHECKBOX),
        field("radio", Type.RADIO, {options: [{label: "A", value: "a"}, {label: "B", value: "b"}]}),
        field("select", Type.SELECT, {options: [{label: "A", value: "a"}, {label: "B", value: "b"}]}),
        field("table", Type.TABLE_EDIT, {props: {prop_columns: [{id: "title", title: "Title", type: "text"}]}}),
        field("date", Type.DATE, {value: 1700000000}),
    ], {VALUE_CHANGE: change});
    const values: Record<string, unknown> = {text: "Updated", check: true, radio: "b", select: ["a", "b"],
        table: [{id: "r", title: "Row"}], date: 1700100000};
    for (const [name, value] of Object.entries(values)) context.fields[name]!.setValue(value);
    for (const [name, value] of Object.entries(values)) expect(context.fields[name]!.getValue()).toEqual(value);
    const data = new FormData(root.querySelector("form")!);
    expect(data.get("text")).toBe("Updated");
    expect(data.get("check")).toBe("true");
    expect(data.get("radio")).toBe("b");
    expect(data.get("select")).toBe("a,b");
    expect(JSON.parse(String(data.get("table")))).toEqual(values.table);
    expect(change).not.toHaveBeenCalled();
});

it("emits programmatic changes explicitly, terminates circular callbacks and invalidates stale handles", async () => {
    const change = vi.fn((_event, data) => {
        const other = data.NAME === "a" ? "b" : "a";
        data.CONTEXT.fields[other].setValue(String(data.VALUE) + "!", {emit: true});
    });
    const {app, form, context} = await mount([field("a"), field("b")], {VALUE_CHANGE: change});
    const stale = context.fields.a!;
    app.events.run(() => stale.setValue("x", {emit: true}));
    expect(change).toHaveBeenCalledTimes(2);
    expect(change.mock.calls[0][1]).toMatchObject({SOURCE: "programmatic", PREVIOUS_VALUE: null});
    stale.setProps({prop_placeholder: "New placeholder"});
    expect(stale.component.getElement().querySelector("input")?.placeholder).toBe("New placeholder");
    expect(() => stale.setProps({prop_value: "bad"})).toThrow(/setValue/);
    form.set("prop_customFormValues", {a: "reset"});
    await (form as any)._VIEW_READY;
    expect(context.fields.a!.getValue()).toBe("reset");
    expect(() => stale.setValue("stale")).toThrow(/no longer rendered/);
    form.dispose();
    expect(Object.keys(context.fields)).toEqual([]);
});

it("updates files through their validation pipeline and provides the same context to submit", async () => {
    const change = vi.fn();
    const submit = vi.fn();
    const {app, form, context} = await mount([
        field("attachment", Type.FILE, {required: true, props: {prop_accept: ".txt"}}),
    ], {VALUE_CHANGE: change, SUBMIT: submit});
    const accepted = new File(["content"], "a.txt", {type: "text/plain"});
    const rejected = new File(["content"], "a.png", {type: "image/png"});
    app.events.run(() => context.fields.attachment!.setValue([accepted, rejected]));
    expect(context.fields.attachment!.getValue()).toEqual([accepted]);
    expect(change).not.toHaveBeenCalled();
    expect((await form.fn_checkValidation()).status).toBe(true);
    await app.events.run(() => form.fn_submit());
    expect(submit.mock.calls[0][1].CONTEXT).toBe(context);
    form.set("prop_showBtnSubmit", false);
    await (form as any)._VIEW_READY;
    expect(context.fields.attachment!.getValue()).toEqual([accepted]);
    expect(change).not.toHaveBeenCalled();
    app.events.run(() => context.fields.attachment!.setValue([], {emit: true}));
    expect(change.mock.calls[0][1]).toMatchObject({VALUE: [], PREVIOUS_VALUE: [accepted], SOURCE: "programmatic"});
    expect((await form.fn_checkValidation()).status).toBe(false);
});
