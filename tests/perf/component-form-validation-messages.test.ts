// @vitest-environment jsdom
import {afterEach, expect, it, vi} from "vitest";
import {Consumer} from "../../src/consumer";
import {ComponentCustomForm} from "../../src/framework/module_ui/module_components/lists/componentCustomForm/ComponentCustomForm";
import {CustomFormFieldType, CustomFormMode} from "../../src/framework/module_ui/module_components/lists/componentCustomForm/Props";

const cleanup: (() => void)[] = [];
afterEach(() => {cleanup.splice(0).reverse().forEach((dispose) => dispose()); document.body.replaceChildren();});

it("displays each field title and its errors on separate lines in ComponentMessages", async () => {
    const app = Consumer.create({id: "test.validation-message-titles"});
    let form!: ComponentCustomForm;
    app.events.run(() => {
        form = new ComponentCustomForm({
            prop_customFormMode: CustomFormMode.RUN,
            prop_customFormGroups: [{id: "g", title: "Group", fields: [
                {id: "email", name: "email", label: "ایمیل", type: CustomFormFieldType.INPUT, value: "bad",
                    validation: {rules: [{type: "email", message: "ایمیل معتبر نیست"}, {type: "minLength", params: {min: 8}, message: "حداقل ۸ حرف"}]}},
                {id: "title", name: "title", label: "عنوان", type: CustomFormFieldType.INPUT, required: true,
                    validation: {requiredMessage: "عنوان الزامی است"}},
            ]}],
            prop_customFormFormOptions: {prop_runFetch: false, prop_showErrorStepper: false},
        });
        document.body.append(form.getElement());
    });
    cleanup.push(() => {form.dispose(); app.dispose();});
    await (form as any)._VIEW_READY;
    const expected = ["ایمیل :\n- ایمیل معتبر نیست\n- حداقل ۸ حرف", "عنوان :\n- عنوان الزامی است"];
    expect((await form.fn_checkValidation()).errors).toEqual(expected);
    await app.events.run(() => form.fn_submit());
    const inner = (form as any)._FORM;
    await inner._FEEDBACK_RUNTIME_PROMISE;
    await vi.waitFor(() => {
        const messages = Array.from(form.getElement().querySelectorAll("component-messages b"));
        expect(messages.map((message) => message.textContent)).toEqual(expected);
        expect(messages.every((message) => (message as HTMLElement).style.whiteSpace === "pre-line")).toBe(true);
    });
    // Untitled legacy markers still identify their own input via its label/name.
    const marker = form.getElement().querySelector('[data-custom-form-validation="email"]')!;
    marker.textContent = JSON.stringify({validates: ["خطا"]});
    form.getElement().querySelector('input[name="email"]')!.setAttribute("aria-label", "نشانی ایمیل");
    expect((await form.fn_checkValidation()).errors[0]).toBe("نشانی ایمیل :\n- خطا");
});
