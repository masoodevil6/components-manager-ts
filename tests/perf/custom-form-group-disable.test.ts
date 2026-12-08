// @vitest-environment jsdom
import {afterEach, describe, expect, it, vi} from "vitest";
import * as CoreObservable from "@/core_observable";
import * as CoreConfig from "@/core_configs";
import * as UtilConst from "@/util_consts";
import * as UtilStyle from "@/util_styles";
import {Consumer} from "../../src/consumer";
import {ComponentCustomForm} from "../../src/framework/module_ui/module_components/lists/componentCustomForm/ComponentCustomForm";
import {CustomFormFieldType, CustomFormMode} from "../../src/framework/module_ui/module_components/lists/componentCustomForm/Props";
import type {CustomFormGroup} from "../../src/framework/module_ui/module_components/lists/componentCustomForm/Props";

const cleanups: Array<() => void> = [];
afterEach(() => {
    cleanups.splice(0).reverse().forEach((cleanup) => cleanup());
    vi.restoreAllMocks();
    document.body.replaceChildren();
});

function createForm(groups: CustomFormGroup[] | CoreObservable.App<CustomFormGroup[]>, mode = CustomFormMode.RUN) {
    const app = Consumer.create({id: "test.custom-form-group-disable"});
    const templates: CustomFormGroup[][] = [];
    const submissions: Record<string, FormDataEntryValue>[] = [];
    let form!: ComponentCustomForm;
    app.events.run(() => {
        form = new ComponentCustomForm({
            prop_customFormMode: mode,
            prop_customFormGroups: groups,
            prop_customFormFormOptions: {prop_runFetch: false},
        }, {
            TEMPLATE_CHANGE: (_event, args) => templates.push(args.GROUPS),
            SUBMIT: (_event, args) => submissions.push(Object.fromEntries(new FormData(args.FORM!).entries())),
        });
        document.body.appendChild(form.getElement());
    });
    cleanups.push(() => { form.dispose(); app.dispose(); });
    return {app, form, root: form.getElement(), templates, submissions};
}

const field = (name: string) => ({id: name, name, label: name, type: CustomFormFieldType.INPUT, value: name});
const nativeForm = (root: HTMLElement) => root.querySelector<HTMLFormElement>("form")!;
const values = (root: HTMLElement) => Object.fromEntries(new FormData(nativeForm(root)).entries());

describe("CustomForm group disabling", () => {
    it("spaces the rendered group body using the reactive configured size", async () => {
        const size = CoreConfig.Settings.SizeName.observable();
        const previous = size.get();
        const {form, root} = createForm([{id: "filters", title: "Filters", fields: [field("query")]}]);
        try {
            await (form as any)._FIELD_RUNTIME_PROMISE;
            const body = root.querySelector<HTMLElement>('[data-custom-form-group-body="filters"]')!;
            expect(body.style.marginTop).toBe(UtilStyle.Css_Margin(size.get()));
            size.set(UtilConst.Sizes.XL);
            expect(body.style.marginTop).toBe(UtilStyle.Css_Margin(UtilConst.Sizes.XL));
        } finally {size.set(previous);}
    });

    it("keeps legacy groups enabled without loading a checkbox runtime", async () => {
        const {form, root} = createForm([{id: "legacy", title: "Legacy", bodyIsOpen: false, fields: [field("query")]}]);
        await (form as any)._FIELD_RUNTIME_PROMISE;

        expect(values(root)).toEqual({query: "query"});
        expect(root.querySelector<HTMLFieldSetElement>("fieldset")?.disabled).toBe(false);
        expect(root.querySelector("[data-custom-form-group-disable]")).toBeNull();
        expect((form as any)._FIELD_RUNTIME.ComponentInputCheckBox).toBeUndefined();
    });

    it("excludes every disabled field type and its validators even when canDisable is false", async () => {
        const {app, form, root, submissions} = createForm([
            {id: "active", title: "Active", fields: [field("active")]},
            {
                id: "disabled", title: "Disabled", disable: true, canDisable: false,
                fields: [
                    {...field("required"), value: "", required: true},
                    {...field("description"), type: CustomFormFieldType.TEXTAREA},
                    {...field("flag"), type: CustomFormFieldType.CHECKBOX, value: true},
                    {...field("choice"), type: CustomFormFieldType.RADIO, value: "a", options: [{label: "A", value: "a"}]},
                    {...field("selection"), type: CustomFormFieldType.SELECT, value: ["a"], options: [{label: "A", value: "a"}]},
                    {...field("roles"), type: CustomFormFieldType.ACL, value: [{id: "a", name: "A"}], props: {prop_type: "static", prop_list: [{id: "a", name: "A"}]}},
                    {...field("date"), type: CustomFormFieldType.DATE, value: 1_800_000_000},
                ],
            },
        ]);
        await (form as any)._FIELD_RUNTIME_PROMISE;
        const date = (form as any)._DYNAMIC_CHILDREN.find((child: any) => child?._COMPONENT_DEFINITION?.id === "component_input_date");
        await date?._RUNTIME_PROMISE;

        const body = root.querySelector<HTMLFieldSetElement>('[data-custom-form-group-body="disabled"]')!;
        expect(body.disabled).toBe(true);
        expect(body.hasAttribute("inert")).toBe(true);
        expect(body.style.opacity).toBe("0.5");
        expect(body.querySelectorAll('input[type="hidden"]').length).toBeGreaterThanOrEqual(5);
        expect(root.querySelector("[data-custom-form-group-disable]")).toBeNull();
        expect(nativeForm(root).checkValidity()).toBe(true);
        expect(values(root)).toEqual({active: "active"});

        const validator = document.createElement("script");
        validator.className = "component-validate";
        validator.type = "application/json";
        validator.textContent = JSON.stringify({title: "Disabled field", validates: ["Invalid"]});
        body.appendChild(validator);
        const innerForm = (form as any)._DYNAMIC_CHILDREN.find((child: any) => child?._COMPONENT_DEFINITION?.id === "component_form");
        app.events.run(() => { void innerForm.submit(new Event("submit")); });
        expect(submissions).toEqual([{active: "active"}]);
    });

    it("toggles in place before the title, preserves input values and collapse state, and emits the template", async () => {
        const {app, form, root, templates} = createForm([
            {id: "filters", title: "Filters", canDisable: true, disable: true, fields: [field("query")]},
            {id: "other", title: "Other", fields: [field("other")]},
        ]);
        await (form as any)._FIELD_RUNTIME_PROMISE;
        const body = root.querySelector<HTMLFieldSetElement>('[data-custom-form-group-body="filters"]')!;
        const toggle = root.querySelector<HTMLElement>('[data-custom-form-group-disable="filters"] [role="checkbox"]')!;
        const collapse = root.querySelector("component-collapse-line")!;
        const collapseButton = collapse.querySelector<HTMLButtonElement>("button[aria-expanded]")!;
        const input = body.querySelector<HTMLInputElement>('input[name="query"]')!;
        expect(toggle).not.toBeNull();
        expect(toggle.closest("button")).toBeNull();
        const checkbox = toggle.closest<HTMLElement>("[data-custom-form-group-disable]")!;
        expect(checkbox.style.width).toBe("auto");
        expect(checkbox.style.flexShrink).toBe("0");
        expect(checkbox.querySelector<HTMLElement>('[data-part-name="part-component-structure"]')?.style.width).toBe("auto");
        expect(checkbox.parentElement?.style.flexShrink).toBe("0");
        expect(checkbox.querySelector('[data-part-name="part-main-title"]')?.classList.contains("d-none")).toBe(true);
        expect(checkbox.querySelector('[data-part-name="part-main-title"]')?.textContent).toBe("");
        expect(toggle.compareDocumentPosition(collapseButton) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        expect(toggle.getAttribute("aria-checked")).toBe("false");
        expect(values(root)).toEqual({other: "other"});

        app.events.run(() => toggle.click());
        expect(body.disabled).toBe(false);
        expect(body.hasAttribute("inert")).toBe(false);
        expect(toggle.getAttribute("aria-checked")).toBe("true");
        input.value = "changed query";
        app.events.run(() => input.dispatchEvent(new Event("input", {bubbles: true})));
        app.events.run(() => collapseButton.click());
        const expanded = collapseButton.getAttribute("aria-expanded");
        app.events.run(() => toggle.click());
        expect(body.disabled).toBe(true);
        expect(toggle.getAttribute("aria-checked")).toBe("false");
        expect(values(root)).toEqual({other: "other"});
        expect(templates[templates.length - 1]?.[0].disable).toBe(true);
        expect(templates[templates.length - 1]?.[0].canDisable).toBe(true);
        expect(collapseButton.getAttribute("aria-expanded")).toBe(expanded);

        app.events.run(() => toggle.dispatchEvent(new KeyboardEvent("keydown", {key: " ", bubbles: true})));
        expect(body.disabled).toBe(false);
        expect(toggle.getAttribute("aria-checked")).toBe("true");
        expect(body.style.opacity).toBe("1");
        expect(root.querySelector('input[name="query"]')).toBe(input);
        expect(values(root)).toEqual({query: "changed query", other: "other"});
        expect(templates).toHaveLength(3);
        expect(templates[templates.length - 1]?.[0].disable).toBe(false);
        expect(collapseButton.getAttribute("aria-expanded")).toBe(expanded);
    });

    it("keeps field-specific disabled states when the group is enabled again", async () => {
        const {app, form, root} = createForm([{
            id: "filters", title: "Filters", canDisable: true,
            fields: [field("query"), {...field("locked"), props: {prop_isDisable: true}}],
        }]);
        await (form as any)._FIELD_RUNTIME_PROMISE;
        const locked = root.querySelector<HTMLInputElement>('input[name="locked"]')!;
        const toggle = root.querySelector<HTMLElement>('[data-custom-form-group-disable] [role="checkbox"]')!;
        expect(locked.disabled).toBe(true);
        expect(toggle.getAttribute("aria-checked")).toBe("true");
        app.events.run(() => toggle.click());
        app.events.run(() => toggle.click());
        expect(locked.disabled).toBe(true);
        expect(values(root)).toEqual({query: "query"});
    });

    it("restores custom validation when a disabled group is enabled again", async () => {
        const {app, form, root, submissions} = createForm([
            {id: "filters", title: "Filters", canDisable: true, fields: [field("query")]},
        ]);
        await (form as any)._FIELD_RUNTIME_PROMISE;
        const body = root.querySelector<HTMLFieldSetElement>("fieldset")!;
        const toggle = root.querySelector<HTMLElement>('[data-custom-form-group-disable] [role="checkbox"]')!;
        const validator = document.createElement("script");
        validator.className = "component-validate";
        validator.type = "application/json";
        validator.textContent = JSON.stringify({title: "Query", validates: ["Invalid"]});
        body.appendChild(validator);
        const innerForm = (form as any)._DYNAMIC_CHILDREN.find((child: any) => child?._COMPONENT_DEFINITION?.id === "component_form");
        app.events.run(() => { void innerForm.submit(new Event("submit")); });
        expect(submissions).toEqual([]);
        app.events.run(() => toggle.click());
        app.events.run(() => { void innerForm.submit(new Event("submit")); });
        expect(submissions).toEqual([{}]);
        app.events.run(() => toggle.click());
        app.events.run(() => { void innerForm.submit(new Event("submit")); });
        expect(submissions).toHaveLength(1);
        await innerForm._FEEDBACK_RUNTIME_PROMISE;
    });

    it("edits canDisable alongside the title without disabling the template editor", async () => {
        const {app, form, root, templates} = createForm([
            {id: "filters", title: "Filters", disable: true, fields: [field("query")]},
        ], CustomFormMode.EDIT);
        await (form as any)._LAYOUT_CREATOR_RUNTIME_PROMISE;
        const toggle = root.querySelector<HTMLElement>('[data-custom-form-group-can-disable="filters"] [role="checkbox"]')!;
        const title = root.querySelector<HTMLInputElement>('input[name="custom-form-group-title-filters"]')!;
        const collapse = (form as any)._DYNAMIC_CHILDREN.find((child: any) => child?._COMPONENT_DEFINITION?.id === "component_collapse");
        expect(toggle).not.toBeNull();
        expect(toggle.closest("[data-custom-form-group-can-disable]")?.parentElement?.contains(title)).toBe(true);
        expect(toggle.compareDocumentPosition(title) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        const checkbox = toggle.closest<HTMLElement>("[data-custom-form-group-can-disable]")!;
        expect(checkbox.querySelector('[data-part-name="part-main-title"]')?.classList.contains("d-none")).toBe(true);
        expect(checkbox.querySelector('[data-part-name="part-main-title"]')?.textContent).toBe("");
        expect(checkbox.style.flexShrink).toBe("0");
        expect(title.closest<HTMLElement>("component-input")?.style.flexGrow).toBe("1");
        expect(toggle.getAttribute("aria-checked")).toBe("false");
        expect(root.querySelector("fieldset[disabled]")).toBeNull();
        const expanded = collapse.get("prop_collapseBodyIsOpen");
        app.events.run(() => toggle.click());
        expect(templates[templates.length - 1]?.[0]).toMatchObject({canDisable: true, disable: true, title: "Filters"});
        expect(root.querySelector('input[name="custom-form-group-title-filters"]')).toBe(title);
        expect(collapse.get("prop_collapseBodyIsOpen")).toBe(expanded);
        app.events.run(() => toggle.click());
        expect(templates[templates.length - 1]?.[0].canDisable).toBe(false);
    });

    it("applies reactive template updates and loads toggles even without checkbox fields", async () => {
        const groups = new CoreObservable.App<CustomFormGroup[]>([{id: "filters", title: "Filters", fields: [field("query")]}]);
        const {app, form, root} = createForm(groups);
        await (form as any)._FIELD_RUNTIME_PROMISE;
        app.events.run(() => groups.set([{...groups.get()[0], disable: true, canDisable: true}]));
        await (form as any)._FIELD_RUNTIME_PROMISE;

        expect(root.querySelector('[data-custom-form-group-disable="filters"]')).not.toBeNull();
        expect(values(root)).toEqual({});
        expect((form as any)._FIELD_RUNTIME.ComponentInputCheckBox).toBeDefined();
        expect((form as any)._LAYOUT_CREATOR_RUNTIME_PROMISE).toBeNull();
    });
});
