// @vitest-environment jsdom
import {describe, expect, it, vi} from "vitest";
import {Consumer} from "../../src/consumer";
import {ComponentCustomForm} from "../../src/framework/module_ui/module_components/lists/componentCustomForm/ComponentCustomForm";
import {CustomFormMode, CustomFormFieldType} from "../../src/framework/module_ui/module_components/lists/componentCustomForm/Props";

describe("CustomForm parent submission", () => {
    it("returns all field errors even when submission displays the first error", async () => {
        const app = Consumer.create({id: "test.custom-form-check-all-errors"});
        let form!: ComponentCustomForm;
        app.events.run(() => {
            form = new ComponentCustomForm({prop_customFormMode: CustomFormMode.RUN,
                prop_customFormGroups: [{id: "g", title: "Group", showHeader: false, fields: [
                    {id: "first", name: "first", label: "First", type: CustomFormFieldType.INPUT, required: true},
                    {id: "second", name: "second", label: "Second", type: CustomFormFieldType.INPUT, required: true},
                ]}], prop_customFormFormOptions: {prop_showErrorStepper: true}});
            document.body.appendChild(form.getElement());
        });
        try {
            expect(await form.fn_checkValidation()).toEqual({status: false,
                errors: [expect.stringContaining("First"), expect.stringContaining("Second")]});
        } finally {form.dispose(); form.getElement().remove(); app.dispose();}
    });

    it("omits the submit control, waits for rendering, validates, and submits current values", async () => {
        const app = Consumer.create({id: "test.custom-form-parent-submit"});
        const submitted = vi.fn();
        let form!: ComponentCustomForm;
        app.events.run(() => {
            form = new ComponentCustomForm({
                prop_customFormMode: CustomFormMode.RUN,
                prop_showBtnSubmit: false,
                prop_customFormGroups: [{id: "g", title: "Public", showHeader: false, fields: [
                    {id: "name", name: "name", label: "Name", type: CustomFormFieldType.INPUT,
                        required: true, validation: {rules: [{type: "lowercaseIdentifier"}]}},
                ]}],
                prop_customFormFormOptions: {prop_runFetch: false},
            }, {SUBMIT: submitted});
            document.body.appendChild(form.getElement());
        });
        try {
            const validation = await form.fn_checkValidation();
            expect(validation.status).toBe(false);
            expect(validation.errors).toEqual([expect.stringContaining("Name")]);
            expect(submitted).not.toHaveBeenCalled();
            await form.fn_submit();
            expect(submitted).not.toHaveBeenCalled();
            expect(form.getElement().querySelector('button[type="submit"]')).toBeNull();
            const inner = (form as any)._FORM;
            expect(inner._CHILDREN.some((child: any) => child?._COMPONENT_DEFINITION?.id === "component_button")).toBe(false);
            const input = form.getElement().querySelector<HTMLInputElement>('input[name="name"]')!;
            const edit = (value: string) => app.events.run(() => {
                input.value = value;
                input.dispatchEvent(new Event("input", {bubbles: true}));
            });
            edit("Invalid Name");
            expect((await form.fn_checkValidation()).status).toBe(false);
            await form.fn_submit();
            expect(submitted).not.toHaveBeenCalled();
            edit("valid_name");
            expect(await form.fn_checkValidation()).toEqual({status: true, errors: []});
            expect(submitted).not.toHaveBeenCalled();
            const event = new Event("parent-submit");
            await form.fn_submit(event);
            expect(submitted).toHaveBeenCalledOnce();
            expect(submitted.mock.calls[0][0]).toBe(event);
            expect(new FormData(submitted.mock.calls[0][1].FORM).get("name")).toBe("valid_name");
            app.events.run(() => form.set("prop_showBtnSubmit", true));
            await vi.waitFor(() => expect(form.getElement().querySelector('button[type="submit"]')).not.toBeNull());
            expect(form.getElement().querySelector<HTMLInputElement>('input[name="name"]')?.value).toBe("valid_name");
            form.dispose();
            expect(await form.fn_checkValidation()).toEqual({status: false, errors: [expect.any(String)]});
            await form.fn_submit();
            expect(submitted).toHaveBeenCalledOnce();
        } finally {form.dispose(); form.getElement().remove(); app.dispose();}
    });

    it("creates the submit button by default and awaits the controller request", async () => {
        const app = Consumer.create({id: "test.custom-form-submit-controller"});
        let complete!: (value: any) => void;
        const response = new Promise<any>((resolve) => {complete = resolve;});
        const controller = vi.fn(() => response);
        let form!: ComponentCustomForm;
        app.events.run(() => {
            form = new ComponentCustomForm({prop_customFormMode: CustomFormMode.RUN,
                prop_customFormFormOptions: {prop_controller: controller}});
            document.body.appendChild(form.getElement());
        });
        try {
            expect(await form.fn_checkValidation()).toEqual({status: true, errors: []});
            expect(controller).not.toHaveBeenCalled();
            let finished = false;
            const pending = form.fn_submit().then(() => {finished = true;});
            await vi.waitFor(() => expect(controller).toHaveBeenCalledOnce());
            expect(form.get("prop_showBtnSubmit")).toBe(true);
            expect(form.getElement().querySelector('button[type="submit"]')).not.toBeNull();
            expect(finished).toBe(false);
            complete({});
            await pending;
            expect(finished).toBe(true);
        } finally {form.dispose(); form.getElement().remove(); app.dispose();}
    });
});
