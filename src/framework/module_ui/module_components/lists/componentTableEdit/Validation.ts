import {fieldValidationError} from "../../tools/validation/FieldValidation";
import type {ValidationField} from "../../tools/validation/ValidationRuntime";
import type {TableEditColumn} from "./Types";

const types: Record<string, string> = {text: "INPUT", email: "INPUT", number: "NUMBER", checkbox: "CHECKBOX", select: "RADIO", date: "DATE"};

export function tableColumnValidationError(column: TableEditColumn): string | null {
    if (column.validationType !== undefined && !Object.prototype.hasOwnProperty.call(types, column.validationType)) return "validationType";
    return column.validation === undefined ? null : fieldValidationError(column.validation, types[column.validationType ?? column.type] ?? "INPUT");
}

export function tableColumnValidationField(column: TableEditColumn): ValidationField {
    return {id: column.id, name: column.id, label: column.title, type: types[column.validationType ?? column.type] ?? "INPUT",
        required: column.required, validation: column.validation};
}
