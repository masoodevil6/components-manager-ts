import * as CoreReactive from "@/core_reactive";
import * as CoreObservable from "@/core_observable";
import {ComponentExample} from "@/core_components";
import * as UiCategory from "@/ui_categories";
import {Keys} from "../../../../module_categories/languages";
import type {JsonValue} from "../../componentJsonTree/Types";
import {CustomFormFieldType, CustomFormMode} from "../Props";

export const Validation: ComponentExample = {
    id: "custom_form_validation",
    name: Keys.category.components.fetch.form.customForm.examples.validation.name,
    description: Keys.category.components.fetch.form.customForm.examples.validation.description,
    render(): HTMLElement {
        const submitted = new CoreObservable.App<JsonValue | undefined>(undefined);
        const form = UiCategory.UI.Fetch.CustomForm({
            prop_customFormMode: CustomFormMode.RUN,
            prop_customFormGroups: [{
                id: "registration",
                title: "ثبت‌نام با اعتبارسنجی",
                columns: 2,
                fields: [{
                    id: "username", name: "username", label: "نام کاربری", type: CustomFormFieldType.INPUT,
                    required: true, placeholder: "مثلاً user_123",
                    validation: {
                        requiredMessage: "نام کاربری را وارد کنید.",
                        rules: [
                            {type: "lowercaseIdentifier", message: "فقط حروف کوچک انگلیسی، عدد و زیرخط مجاز است."},
                            {type: "minLength", params: {min: 3}, message: "نام کاربری باید حداقل {{min}} نویسه باشد."},
                            {type: "maxLength", params: {max: 20}, message: "نام کاربری باید حداکثر {{max}} نویسه باشد."},
                        ],
                    },
                }, {
                    id: "email", name: "email", label: "ایمیل", type: CustomFormFieldType.INPUT,
                    required: true, placeholder: "name@example.com", props: {prop_type: "email"},
                    validation: {
                        requiredMessage: "ایمیل را وارد کنید.",
                        rules: [{type: "email", message: "آدرس ایمیل معتبر وارد کنید."}],
                    },
                }, {
                    id: "age", name: "age", label: "سن", type: CustomFormFieldType.INPUT,
                    required: true, placeholder: "۱۸ تا ۹۹", props: {prop_type: "number"},
                    validation: {
                        requiredMessage: "سن را وارد کنید.",
                        rules: [
                            {type: "min", params: {min: 18}, message: "سن باید حداقل {{min}} سال باشد."},
                            {type: "max", params: {max: 99}, message: "سن باید حداکثر {{max}} سال باشد."},
                        ],
                    },
                }, {
                    id: "terms", name: "terms", label: "قوانین را می‌پذیرم", type: CustomFormFieldType.CHECKBOX,
                    value: false,
                    validation: {rules: [{type: "accepted", message: "برای ثبت‌نام باید قوانین را بپذیرید."}]},
                }],
            }],
            prop_customFormFormOptions: {prop_runFetch: false, prop_btnSubmit: {prop_title: "اعتبارسنجی و ثبت‌نام"}},
        }, {
            SUBMIT: (_event, args) => submitted.set(Object.fromEntries(new FormData(args.FORM!).entries()) as JsonValue),
        });
        const result = UiCategory.UI.Tools.DataType.JsonTree({
            prop_data: submitted,
            prop_initialExpandDepth: 2,
            prop_emptyText: "پس از تکمیل صحیح فیلدها و ارسال فرم، دادهٔ ارسالی اینجا نمایش داده می‌شود.",
        });
        return CoreReactive.App.section({
            className: ["d-flex", "flex-column", "gap-2"],
            children: [
                CoreReactive.App.p({children: ["روی هر فیلد تمرکز کنید تا پیام‌های اعتبارسنجی را ببینید. تا رفع همهٔ خطاها، فرم ارسال نمی‌شود."]}),
                form.getReactiveElement(),
                result.getReactiveElement(),
            ],
        }).getElement() as HTMLElement;
    },
};
