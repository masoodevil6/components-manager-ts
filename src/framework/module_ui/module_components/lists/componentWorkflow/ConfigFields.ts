import {CustomFormFieldType, type CustomFormField} from "../componentCustomForm/Props";
import {toStartFormField} from "./StartForm";
import type {WorkflowField} from "./WorkflowSchema";

/** Config table types use a smaller vocabulary than CustomForm. */
export function toConfigFormField(field: WorkflowField): CustomFormField {
    const types: Record<string, CustomFormFieldType> = {
        text: CustomFormFieldType.INPUT, number: CustomFormFieldType.INPUT,
        boolean: CustomFormFieldType.CHECKBOX, json: CustomFormFieldType.TEXTAREA,
        select: CustomFormFieldType.SELECT,
    };
    const components: Record<string, CustomFormFieldType> = {
        component_input_description: CustomFormFieldType.TEXTAREA,
        component_input_description_simple: CustomFormFieldType.TEXTAREA,
        component_input_check_box: CustomFormFieldType.CHECKBOX,
        component_input_agreement_check_box: CustomFormFieldType.CHECKBOX,
        component_input_radio_box: CustomFormFieldType.RADIO,
        component_input_list_selector: CustomFormFieldType.SELECT,
        component_input_select_option: CustomFormFieldType.SELECT,
        component_select_custom_simple: CustomFormFieldType.SELECT,
        component_input_acl: CustomFormFieldType.ACL,
        component_input_date: CustomFormFieldType.DATE,
        component_input_file: CustomFormFieldType.FILE,
    };
    const result = toStartFormField({...field, type: components[field.component ?? ""] ?? types[field.type] ?? field.type});
    if (field.type === "number" && result.type === CustomFormFieldType.INPUT) {
        result.props = {prop_type: "number", ...result.props};
    }
    return result;
}
