import {CustomFormFieldType} from "../componentCustomForm/Props";
import type {CustomFormField} from "../componentCustomForm/Props";
import type {WorkflowField} from "./WorkflowSchema";

/** Adapt saved Start / Forms rows to the CustomForm runtime contract. */
export function toStartFormField(field: WorkflowField): CustomFormField {
    const settings = field.settings ?? {};
    const properties = settings.componentProperties;
    const props: Record<string, unknown> = properties && typeof properties === "object" && !Array.isArray(properties)
        ? {...properties} : {};
    const type = Object.values(CustomFormFieldType).includes(field.type as CustomFormFieldType)
        ? field.type as CustomFormFieldType : CustomFormFieldType.INPUT;
    if (type === CustomFormFieldType.INPUT && props.prop_type == null) {
        const inputTypes: Record<string, string> = {
            component_input_email: "email",
            component_input_password: "password",
            component_input_phone: "tel",
        };
        const inputType = inputTypes[field.component ?? ""];
        if (inputType) props.prop_type = inputType;
    }
    const sourceOptions = props.prop_options ?? props.prop_columns ?? settings.options;
    const options = Array.isArray(sourceOptions) ? sourceOptions.flatMap((option) => {
        if (typeof option === "string" || typeof option === "number") return [{label: String(option), value: option}];
        if (!option || typeof option !== "object" || Array.isArray(option)) return [];
        const value = option.value ?? option.id;
        return typeof value === "string" || typeof value === "number"
            ? [{label: String(option.label ?? option.name ?? option.title ?? value), value}] : [];
    }) : typeof sourceOptions === "string" ? sourceOptions.split(/\r?\n/).map((value) => value.trim())
        .filter(Boolean).map((value) => ({label: value, value})) : undefined;
    const valueKey = ["prop_value", "prop_inputValue", "prop_itemSelected", "prop_selectValue"]
        .find((key) => Object.prototype.hasOwnProperty.call(props, key));
    const value = Object.prototype.hasOwnProperty.call(settings, "defaultValue") ? settings.defaultValue
        : valueKey ? props[valueKey] : undefined;
    return {
        id: field.id,
        name: field.name,
        label: field.label,
        type,
        required: typeof settings.required === "boolean" ? settings.required
            : props.prop_required === true || props.prop_isRequired === true,
        placeholder: typeof settings.placeholder === "string" ? settings.placeholder
            : typeof props.prop_placeholder === "string" ? props.prop_placeholder : null,
        ...(value !== undefined ? {value} : {}),
        ...(options ? {options} : {}),
        props,
    };
}
