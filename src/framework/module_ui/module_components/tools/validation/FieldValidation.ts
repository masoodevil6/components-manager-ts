const FieldTypes = {INPUT: "INPUT", TEXTAREA: "TEXTAREA", SELECT: "SELECT", ACL: "ACL", FILE: "FILE", TABLE_EDIT: "TABLE_EDIT", CHECKBOX: "CHECKBOX", DATE: "DATE"} as const;

type Message = {message?: string};
export type FieldValidationRule = Message & (
    | {type: "email" | "accepted" | "lowercaseIdentifier"}
    | {type: "minLength" | "min" | "minItems" | "minDate"; params: {min: number}}
    | {type: "maxLength" | "max" | "maxItems" | "maxDate" | "maxFileSize"; params: {max: number}}
    | {type: "fileAccept"; params: {accept: string}}
);

export type FieldValidation = {
    /** Disables configured rules only; field.required remains independent. Defaults to true. */
    enabled?: boolean;
    requiredMessage?: string;
    rules?: FieldValidationRule[];
};

const text = [FieldTypes.INPUT, FieldTypes.TEXTAREA];
const collections = [FieldTypes.SELECT, FieldTypes.ACL, FieldTypes.FILE, FieldTypes.TABLE_EDIT];

/** Shared by schema validation, the editor and the runtime adapter. */
export const FIELD_VALIDATION_RULES = {
    email: {fields: text, parameter: null},
    lowercaseIdentifier: {fields: text, parameter: null},
    minLength: {fields: text, parameter: "min"},
    maxLength: {fields: text, parameter: "max"},
    min: {fields: [FieldTypes.INPUT, "NUMBER"], parameter: "min"},
    max: {fields: [FieldTypes.INPUT, "NUMBER"], parameter: "max"},
    accepted: {fields: [FieldTypes.CHECKBOX], parameter: null},
    minItems: {fields: collections, parameter: "min"},
    maxItems: {fields: collections, parameter: "max"},
    minDate: {fields: [FieldTypes.DATE], parameter: "min"},
    maxDate: {fields: [FieldTypes.DATE], parameter: "max"},
    maxFileSize: {fields: [FieldTypes.FILE], parameter: "max"},
    fileAccept: {fields: [FieldTypes.FILE], parameter: "accept"},
} as const;

export type FieldValidationRuleType = keyof typeof FIELD_VALIDATION_RULES;

const record = (value: unknown): value is Record<string, unknown> => value !== null && typeof value === "object" && !Array.isArray(value)
    && (Object.getPrototypeOf(value) === Object.prototype || Object.getPrototypeOf(value) === null);

/** Return the failing path without mutating or compiling the imported document. */
export function fieldValidationError(value: unknown, fieldType: string): string | null {
    if (!record(value) || Object.keys(value).some((key) => !["enabled", "requiredMessage", "rules"].includes(key))) return "validation";
    if (value.enabled !== undefined && typeof value.enabled !== "boolean") return "validation.enabled";
    if (value.requiredMessage !== undefined && typeof value.requiredMessage !== "string") return "validation.requiredMessage";
    if (value.rules === undefined) return null;
    if (!Array.isArray(value.rules)) return "validation.rules";
    for (const [index, rule] of value.rules.entries()) {
        const path = `validation.rules[${index}]`;
        if (!record(rule) || typeof rule.type !== "string" || !Object.prototype.hasOwnProperty.call(FIELD_VALIDATION_RULES, rule.type)) return path;
        const definition = FIELD_VALIDATION_RULES[rule.type as FieldValidationRuleType];
        if (!(definition.fields as readonly string[]).includes(fieldType)) return `${path}.type`;
        if (Object.keys(rule).some((key) => !["type", "message", "params"].includes(key))) return path;
        if (rule.message !== undefined && typeof rule.message !== "string") return `${path}.message`;
        const parameter = definition.parameter;
        if (parameter === null) {
            if (rule.params !== undefined) return `${path}.params`;
            continue;
        }
        if (!record(rule.params) || Object.keys(rule.params).length !== 1 || !Object.prototype.hasOwnProperty.call(rule.params, parameter)) return `${path}.params`;
        const argument = rule.params[parameter];
        if (parameter === "accept") {
            if (typeof argument !== "string" || !argument.trim() || argument.split(",").some((item) =>
                !/^(\.[a-z0-9][a-z0-9._+-]*|[a-z0-9!#$&^_.+-]+\/(?:[a-z0-9!#$&^_.+-]+|\*))$/i.test(item.trim()))) return `${path}.params.accept`;
        } else {
            if (typeof argument !== "number" || !Number.isFinite(argument)) return `${path}.params.${parameter}`;
            if (["minLength", "maxLength", "minItems", "maxItems", "maxFileSize"].includes(rule.type)
                && (!Number.isInteger(argument) || argument < 0)) return `${path}.params.${parameter}`;
        }
    }
    return null;
}
