// @vitest-environment jsdom
import {afterEach, describe, expect, it, vi} from "vitest";
import {Consumer} from "../../src/consumer";
import {ComponentCustomForm} from "../../src/framework/module_ui/module_components/lists/componentCustomForm/ComponentCustomForm";
import {CustomFormFieldType, CustomFormMode} from "../../src/framework/module_ui/module_components/lists/componentCustomForm/Props";
import {createCustomFormSchema, validateCustomFormSchema} from "../../src/framework/module_ui/module_components/lists/componentCustomForm/CustomFormSchema";

const schema = () => ({version: 1 as const, groups: [{id: "group-1", title: "Imported group", columns: 2 as const, canDisable: true, fields: [
    {id: "field-1", name: "title", label: "Imported title", type: CustomFormFieldType.INPUT, value: "Default", required: true},
]}]});
const cleanup: Array<() => void> = [];
function mount(mode = CustomFormMode.RUN) {
    const app = Consumer.create({id: "test.custom-form-schema"});
    let form!: ComponentCustomForm;
    const changed = vi.fn();
    app.events.run(() => {
        form = new ComponentCustomForm({prop_customFormMode: mode}, {TEMPLATE_CHANGE: changed} as any);
        document.body.appendChild(form.getElement());
    });
    cleanup.push(() => {form.dispose(); form.getElement().remove(); app.dispose();});
    return {form, app, changed};
}
function upload(form: ComponentCustomForm, text: string, name = "schema.json") {
    const input = form.getElement().querySelector<HTMLInputElement>("[data-custom-form-schema-file]")!;
    Object.defineProperty(input, "files", {configurable: true, value: [new File([text], name, {type: "application/json"})]});
    input.dispatchEvent(new Event("change", {bubbles: true}));
    return input;
}
afterEach(() => {
    cleanup.splice(0).reverse().forEach((dispose) => dispose());
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
});

describe("CustomForm JSON schema", () => {
    it("exports independent versioned JSON including all supported field types", () => {
        const document = schema();
        document.groups[0].fields = Object.values(CustomFormFieldType).map((type, index) => ({
            id: `f-${index}`, name: `n-${index}`, label: type, type, value: "", required: false,
        }));
        const output = createCustomFormSchema(document.groups);
        expect(output).toEqual(document);
        output.groups[0].title = "Changed";
        expect(document.groups[0].title).toBe("Imported group");
        expect(validateCustomFormSchema(JSON.parse(JSON.stringify(document)))).toEqual(document);
    });

    it.each([
        {version: 2, groups: []},
        {version: 1, groups: "invalid"},
        {version: 1, groups: [{id: "g", title: "G", fields: [{id: "f", name: "n", label: "N", type: "INVALID"}]}]},
        {version: 1, groups: [{id: "g", title: "G", fields: [], columns: 5}]},
        {version: 1, groups: [schema().groups[0], schema().groups[0]]},
        JSON.parse('{"version":1,"groups":[],"__proto__":{"polluted":true}}'),
    ])("rejects malformed or unsafe schemas", (value) => {
        expect(() => validateCustomFormSchema(value)).toThrow("Invalid custom form schema");
    });

    it("renders an uploaded schema, reports template change, and clears old values", async () => {
        const {form, app, changed} = mount();
        app.events.run(() => form.set("prop_customFormValues", {title: "Old value"}));
        const input = upload(form, JSON.stringify(schema()));
        await vi.waitFor(() => expect(form.call_getSchema()).toEqual(schema()));
        await vi.waitFor(() => expect(form.getElement().querySelector<HTMLInputElement>('input[name="title"]')?.value).toBe("Default"));
        expect(input.value).toBe("");
        expect(changed).toHaveBeenCalledTimes(1);
        expect(form.get("prop_customFormValues")).toEqual({});
        expect(form.getElement().querySelector("[data-custom-form-schema-error]")?.textContent).toBe("");
    });

    it("leaves the existing schema unchanged for invalid JSON and shows an accessible error", async () => {
        const {form, app} = mount();
        app.events.run(() => form.call_setSchema(schema()));
        upload(form, "{invalid json");
        await vi.waitFor(() => expect(form.getElement().querySelector('[role="alert"]')?.textContent).toContain("Invalid"));
        expect(form.call_getSchema()).toEqual(schema());
        expect(() => form.call_setSchema({version: 9, groups: []})).toThrow();
        expect(form.call_getSchema()).toEqual(schema());
        upload(form, JSON.stringify({version: 1, groups: []}));
        await vi.waitFor(() => expect(form.call_getSchema().groups).toEqual([]));
        expect(form.getElement().querySelector('[role="alert"]')?.textContent).toBe("");
    });

    it("renders imported groups in EDIT mode and round-trips the editor schema", async () => {
        const {form, app} = mount(CustomFormMode.EDIT);
        app.events.run(() => form.call_setSchema(schema()));
        await (form as any)._LAYOUT_CREATOR_RUNTIME_PROMISE;
        expect(form.getElement().querySelector('[data-mode="EDIT"]')).not.toBeNull();
        expect(form.getElement().querySelector('[data-layout-creator-loading]')).toBeNull();
        await vi.waitFor(() => expect(form.getElement().querySelector<HTMLInputElement>('input[name="title"]')?.value).toBe("Default"));
        expect(validateCustomFormSchema(JSON.parse(JSON.stringify(form.call_getSchema())))).toEqual(form.call_getSchema());
    });

    it("rejects oversized and non-JSON files before reading them", () => {
        const {form, app} = mount();
        app.events.run(() => form.call_setSchema(schema()));
        const read = vi.spyOn(FileReader.prototype, "readAsText");
        upload(form, JSON.stringify(schema()), "schema.txt");
        expect(read).not.toHaveBeenCalled();
        upload(form, " ".repeat(2 * 1024 * 1024 + 1));
        expect(read).not.toHaveBeenCalled();
        expect(form.call_getSchema()).toEqual(schema());
        expect(form.getElement().querySelector('[role="alert"]')?.textContent).toContain("Invalid");
    });

    it("downloads JSON through the header and opens the file picker through upload", async () => {
        const {form, app} = mount(CustomFormMode.EDIT);
        app.events.run(() => form.call_setSchema(schema()));
        const createObjectURL = vi.fn((_blob: Blob) => "blob:test-schema");
        const revokeObjectURL = vi.fn();
        vi.stubGlobal("URL", class extends URL {
            static createObjectURL = createObjectURL;
            static revokeObjectURL = revokeObjectURL;
        });
        const linkClick = vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(function (this: HTMLAnchorElement) {
            expect(this.download).toBe("custom-form-schema.json");
            expect(this.href).toBe("blob:test-schema");
        });
        const root = form.getElement();
        const download = root.querySelector<HTMLButtonElement>('[data-custom-form-schema-action="download"]')!;
        const upload = root.querySelector<HTMLButtonElement>('[data-custom-form-schema-action="upload"]')!;
        expect(download.hidden).toBe(true);
        expect(upload.hidden).toBe(true);
        expect(download.style.display).toBe("none");
        expect(upload.style.display).toBe("none");
        download.click();
        expect(linkClick).toHaveBeenCalledTimes(1);
        const blob = createObjectURL.mock.calls[0][0] as unknown as Blob;
        const text = await new Promise<string>((resolve) => {
            const reader = new FileReader();
            reader.onload = () => resolve(String(reader.result));
            reader.readAsText(blob);
        });
        expect(JSON.parse(text)).toEqual(schema());
        await vi.waitFor(() => expect(revokeObjectURL).toHaveBeenCalledWith("blob:test-schema"));
        const input = root.querySelector<HTMLInputElement>("[data-custom-form-schema-file]")!;
        const picker = vi.spyOn(input, "click");
        upload.click();
        expect(picker).toHaveBeenCalledTimes(1);
        expect(root.querySelectorAll("[data-custom-form-header] button svg")).toHaveLength(2);
    });
});
