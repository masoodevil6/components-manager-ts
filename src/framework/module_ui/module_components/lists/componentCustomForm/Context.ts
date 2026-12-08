import type {ComponentCustomForm} from "./ComponentCustomForm";
import type {CustomFormField} from "./Props";

export type CustomFormSetValueOptions = {emit?: boolean; event?: Event};
export type CustomFormFieldHandle = {
    readonly field: CustomFormField;
    readonly component: {
        get(name: string): any;
        set(name: string, value: any): unknown;
        getElement(): HTMLElement;
    };
    getValue(): unknown;
    setValue(value: unknown, options?: CustomFormSetValueOptions): void;
    setProps(props: Record<string, unknown>): void;
};
export type CustomFormContext = {
    readonly form: ComponentCustomForm;
    readonly fields: Readonly<Record<string, CustomFormFieldHandle | undefined>>;
};
export type CustomFormValueChange = {
    FIELD_ID: string;
    NAME: string;
    VALUE: unknown;
    PREVIOUS_VALUE: unknown;
    SOURCE: "user" | "programmatic";
    CONTEXT: CustomFormContext;
};
export type CustomFormFieldEvent = {
    FIELD_ID: string;
    NAME: string;
    EVENT: string;
    DATA: unknown;
    CONTEXT: CustomFormContext;
};
