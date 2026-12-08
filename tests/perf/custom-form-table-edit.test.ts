// @vitest-environment jsdom
import {afterEach, describe, expect, it, vi} from "vitest";
import {Consumer} from "../../src/consumer";
import {ComponentCustomForm} from "../../src/framework/module_ui/module_components/lists/componentCustomForm/ComponentCustomForm";
import {CustomFormFieldType, CustomFormMode} from "../../src/framework/module_ui/module_components/lists/componentCustomForm/Props";
import type {CustomFormField} from "../../src/framework/module_ui/module_components/lists/componentCustomForm/Props";
import type {ComponentTableEdit} from "../../src/framework/module_ui/module_components/lists/componentTableEdit/ComponentTableEdit";

const cleanups: Array<() => void> = [];
afterEach(() => {
    cleanups.splice(0).reverse().forEach((cleanup) => cleanup());
    document.body.replaceChildren();
});
const field: CustomFormField = {
    id: "items", name: "items", label: "Order items", type: CustomFormFieldType.TABLE_EDIT,
    value: [{id: "first", product: "Book"}],
    props: {
        prop_columns: [{id: "product", title: "Product", type: "text"}, {id: "quantity", title: "Quantity", type: "number", defaultValue: 1}],
        prop_viewMode: "table",
    },
};
function create(mode = CustomFormMode.RUN, values: Record<string, unknown> = {}, disable = false) {
    const app = Consumer.create({id: "test.custom-form-table-edit"});
    const changed = vi.fn();
    const submitted = vi.fn();
    let form!: ComponentCustomForm;
    app.events.run(() => {
        form = new ComponentCustomForm({
            prop_customFormMode: mode,
            prop_customFormValues: values,
            prop_customFormGroups: [{id: "order", title: "Order", canDisable: true, disable, fields: [field]}],
        }, {VALUE_CHANGE: changed, SUBMIT: submitted});
        document.body.appendChild(form.getElement());
    });
    cleanups.push(() => {form.dispose(); app.dispose();});
    return {app, form, changed, submitted, root: form.getElement()};
}
const rows = (root: HTMLElement) => new FormData(root.querySelector("form")!).get("items");

describe("CustomForm editable table fields", () => {
    it("renders typed rows, submits JSON, and reports cell and row changes", async () => {
        const {app, form, root, changed, submitted} = create();
        await (form as any)._FIELD_RUNTIME_PROMISE;
        const children = (form as any)._DYNAMIC_CHILDREN as any[];
        const table = children.find((child) => child?._COMPONENT_DEFINITION?.id === "component_table_edit") as ComponentTableEdit;
        expect(table).toBeDefined();
        expect(root.querySelector("component-table-edit")?.getAttribute("aria-label")).toBe("Order items");
        expect(rows(root)).toBe(JSON.stringify([{id: "first", product: "Book", quantity: 1}]));
        const input = root.querySelector<HTMLInputElement>('[data-table-edit-column="product"] input')!;
        input.value = "Pen";
        app.events.run(() => input.dispatchEvent(new Event("input", {bubbles: true})));
        expect(changed.mock.calls.at(-1)?.[1]).toMatchObject({FIELD_ID: "items", NAME: "items", VALUE: [{id: "first", product: "Pen", quantity: 1}]});
        expect(JSON.parse(String(rows(root)))[0].product).toBe("Pen");
        app.events.run(() => {table.call_addRow({id: "second", product: "Paper", quantity: 2});});
        expect(JSON.parse(String(rows(root)))).toHaveLength(2);
        app.events.run(() => {table.call_deleteRow("first");});
        expect(JSON.parse(String(rows(root)))).toEqual([{id: "second", product: "Paper", quantity: 2}]);
        const innerForm = children.find((child) => child?._COMPONENT_DEFINITION?.id === "component_form");
        await app.events.run(() => innerForm.submit(new Event("submit")));
        expect(submitted).toHaveBeenCalledOnce();
        expect(new FormData(submitted.mock.calls[0][1].FORM).get("items")).toBe(rows(root));
    });

    it("uses supplied form values and restores rows when values change externally", async () => {
        const {app, form, root} = create(CustomFormMode.RUN, {items: [{id: "override", product: "Pencil", quantity: 3}]});
        await (form as any)._FIELD_RUNTIME_PROMISE;
        expect(JSON.parse(String(rows(root)))).toEqual([{id: "override", product: "Pencil", quantity: 3}]);
        app.events.run(() => form.set("prop_customFormValues", {items: []}));
        await (form as any)._FIELD_RUNTIME_PROMISE;
        expect(rows(root)).toBe("[]");
    });

    it("excludes table data from disabled groups and restores it when enabled", async () => {
        const {app, form, root} = create(CustomFormMode.RUN, {}, true);
        await (form as any)._FIELD_RUNTIME_PROMISE;
        expect(rows(root)).toBeNull();
        const toggle = root.querySelector<HTMLElement>('[data-custom-form-group-disable] [role="checkbox"]')!;
        app.events.run(() => toggle.click());
        expect(JSON.parse(String(rows(root)))).toEqual([{id: "first", product: "Book", quantity: 1}]);
    });

    it("allows the table in the editor and preserves its schema and data", async () => {
        const {form, root} = create(CustomFormMode.EDIT);
        const runtime = await (form as any).loadLayoutCreatorRuntime();
        expect(runtime.CUSTOM_FORM_LAYOUT_ALLOWED_COMPONENTS).toContain(runtime.FieldsRuntime.ComponentTableEdit.Component);
        await vi.waitFor(() => expect(root.querySelector("component-table-edit")).not.toBeNull());
        const template = (form as any).createEditFieldTemplate(field, "order", runtime);
        expect(template.componentType).toBe(runtime.FieldsRuntime.ComponentTableEdit.Component);
        const restored = (form as any).createFieldFromLayoutItem({component: template.componentType, properties: template.properties, workflowChildName: "items"}, 0, runtime);
        expect(restored).toMatchObject({type: CustomFormFieldType.TABLE_EDIT, name: "items", label: "Order items", value: field.value, props: {prop_columns: field.props!.prop_columns}, options: []});
        const schema = JSON.parse(JSON.stringify(form.call_getSchema()));
        form.call_setSchema(schema);
        expect(form.call_getSchema()).toEqual(schema);
        expect(schema.groups[0].fields[0].type).toBe("TABLE_EDIT");
    });
});
