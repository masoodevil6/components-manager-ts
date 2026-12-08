import {Keys} from "../../../module_categories/languages/keys/components/fetch";
import type {CustomFormGroup} from "./Props";
import type {CustomFormContext, CustomFormValueChange, CustomFormFieldEvent} from "./Context";
import type {
    ExtractMethodsType,
    ExtractMethodsComponentArgs,
    ExtractMethodsDataArgs,
    ExtractMethodsConfigType,
} from "../../tools/type/TypeHelpers";

const translation = Keys.category.components.fetch.form.customForm.methods;

export const Methods = {
    TEMPLATE_CHANGE: {
        name: "fn_onTemplateChange",
        description: translation.templateChange.description,
        args: {},
        dataArgs: {} as {GROUPS: CustomFormGroup[]; CONTEXT: CustomFormContext},
    },
    VALUE_CHANGE: {
        name: "fn_onValueChange",
        description: translation.valueChange.description,
        args: {},
        dataArgs: {} as CustomFormValueChange,
    },
    FIELD_EVENT: {
        name: "fn_onFieldEvent",
        description: "Field event with the live custom form context",
        args: {},
        dataArgs: {} as CustomFormFieldEvent,
    },
    SUBMIT: {
        name: "fn_onSubmit",
        description: translation.submit.description,
        args: {},
        dataArgs: {} as {URL: string; FORM: HTMLFormElement | null; EXTRA_DATA: unknown; CONTEXT: CustomFormContext},
    },
    GET_RESPONSE: {
        name: "fn_onGetResponse",
        description: translation.getResponse.description,
        args: {},
        dataArgs: {} as {PROMISE: Promise<unknown>; CONTEXT: CustomFormContext},
    },
    RESPONSE: {
        name: "fn_onResponse",
        description: translation.response.description,
        args: {},
        dataArgs: {} as {RESULT_EXP: unknown; RESPONSE: unknown; CONTEXT: CustomFormContext},
    },
} as const;

export type MethodsType = ExtractMethodsType<typeof Methods>;
export type MethodsComponentArgs = ExtractMethodsComponentArgs<typeof Methods>;
export type MethodsDataArgs = ExtractMethodsDataArgs<typeof Methods>;
export type MethodsConfigType<TThis = any> = ExtractMethodsConfigType<typeof Methods, TThis>;
