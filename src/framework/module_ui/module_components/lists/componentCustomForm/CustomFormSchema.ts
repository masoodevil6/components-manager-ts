import {CustomFormFieldType} from "./Props";
import type {CustomFormGroup} from "./Props";
import {LayoutColumn} from "../componentLayout/Props";
import {customFormValidationError} from "./CustomFormValidation";
import {tableColumnValidationError} from "../componentTableEdit/Validation";

export type CustomFormSchema = {version: 1; groups: CustomFormGroup[]};
export const CUSTOM_FORM_SCHEMA_MAX_BYTES = 2 * 1024 * 1024;

const record = (value: unknown): value is Record<string, any> => value !== null && typeof value === "object" && !Array.isArray(value)
    && (Object.getPrototypeOf(value) === Object.prototype || Object.getPrototypeOf(value) === null);
const fail = (path: string): never => {throw new Error(`Invalid custom form schema: ${path}`);};
const text = (value: unknown, path: string, nonempty = false) => {
    if (typeof value !== "string" || (nonempty && !value.trim())) fail(path);
};

/** Validate the entire document before applying any changes to the form. */
export function validateCustomFormSchema(input: unknown): CustomFormSchema {
    const visit = (value: unknown, path: string, depth = 0): void => {
        if (depth > 40) fail(path);
        if (value === null || typeof value === "string" || typeof value === "boolean") return;
        if (typeof value === "number" && Number.isFinite(value)) return;
        if (Array.isArray(value)) {value.forEach((item, index) => visit(item, `${path}[${index}]`, depth + 1)); return;}
        if (!record(value)) fail(path);
        for (const [key, item] of Object.entries(value as Record<string, unknown>)) {
            if (["__proto__", "prototype", "constructor"].includes(key)) fail(`${path}.${key}`);
            visit(item, `${path}.${key}`, depth + 1);
        }
    };
    visit(input, "schema");
    if (!record(input) || input.version !== 1 || !Array.isArray(input.groups)) fail("version/groups");
    const schema = input as Record<string, any>;
    if (Object.keys(schema).some((key) => !["version", "groups"].includes(key))) fail("schema keys");
    const groupIds = new Set<string>();
    const fieldIds = new Set<string>();
    const names = new Set<string>();
    for (const [index, group] of schema.groups.entries()) {
        const path = `groups[${index}]`;
        if (!record(group) || !Array.isArray(group.fields)) fail(path);
        text(group.id, `${path}.id`, true);
        text(group.title, `${path}.title`);
        if (groupIds.has(group.id)) fail(`${path}.id (duplicate)`);
        groupIds.add(group.id);
        for (const key of ["bodyIsOpen", "showHeader", "canDisable", "disable"]) {
            if (group[key] !== undefined && typeof group[key] !== "boolean") fail(`${path}.${key}`);
        }
        if (group.columns !== undefined && ![1, 2, 3, 4].includes(group.columns)) fail(`${path}.columns`);
        for (const [fieldIndex, field] of group.fields.entries()) {
            const fieldPath = `${path}.fields[${fieldIndex}]`;
            if (!record(field)) fail(fieldPath);
            for (const key of ["id", "name", "label"]) text(field[key], `${fieldPath}.${key}`, key !== "label");
            if (fieldIds.has(field.id) || names.has(field.name)) fail(`${fieldPath} (duplicate id/name)`);
            fieldIds.add(field.id);
            names.add(field.name);
            if (!Object.values(CustomFormFieldType).includes(field.type)) fail(`${fieldPath}.type`);
            if (field.required !== undefined && typeof field.required !== "boolean") fail(`${fieldPath}.required`);
            if (field.validation !== undefined) {
                const error = customFormValidationError(field.validation, field.type);
                if (error) fail(`${fieldPath}.${error}`);
            }
            if (field.placeholder != null) text(field.placeholder, `${fieldPath}.placeholder`);
            if (field.col != null && !Object.values(LayoutColumn).includes(field.col)) fail(`${fieldPath}.col`);
            if (field.options !== undefined) {
                if (!Array.isArray(field.options)) fail(`${fieldPath}.options`);
                for (const option of field.options) {
                    if (!record(option) || typeof option.label !== "string" || !["string", "number"].includes(typeof option.value)) fail(`${fieldPath}.options`);
                }
            }
            if (field.props !== undefined) {
                if (!record(field.props)) fail(`${fieldPath}.props`);
                if (field.type === CustomFormFieldType.TABLE_EDIT && field.props.prop_columns !== undefined) {
                    if (!Array.isArray(field.props.prop_columns)) fail(`${fieldPath}.props.prop_columns`);
                    for (const [index, column] of field.props.prop_columns.entries()) {
                        const path = `${fieldPath}.props.prop_columns[${index}]`;
                        if (!record(column)) fail(path);
                        const error = tableColumnValidationError(column as any);
                        if (error) fail(`${path}.${error}`);
                    }
                }
                for (const key of Object.keys(field.props)) {
                    if ((!key.startsWith("prop_") && !["styles", "classList"].includes(key)) || /^prop_.*icon/i.test(key)
                        || ["prop_content", "prop_body", "prop_header", "prop_footer", "prop_controller"].includes(key)) fail(`${fieldPath}.props.${key}`);
                }
            }
        }
    }
    return JSON.parse(JSON.stringify(input)) as CustomFormSchema;
}

/** Omit runtime-only renderables and callbacks; the file contains only form data. */
export function createCustomFormSchema(groups: CustomFormGroup[]): CustomFormSchema {
    const json = JSON.stringify({version: 1, groups}, (key, value) => {
        if (typeof value === "function" || typeof value === "symbol" || /^prop_.*icon/i.test(key)) return undefined;
        if (["prop_content", "prop_body", "prop_header", "prop_footer", "prop_controller"].includes(key)) return undefined;
        if (value && typeof value === "object" && !Array.isArray(value) && !record(value)) return undefined;
        return value;
    });
    return validateCustomFormSchema(JSON.parse(json));
}
