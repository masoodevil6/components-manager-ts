import type {FieldValidation} from "../../tools/validation/FieldValidation";
export type {FieldValidation as TableEditValidation, FieldValidationRule as TableEditValidationRule} from "../../tools/validation/FieldValidation";

export type TableEditValue = string | number | boolean | null;
export type TableEditRow = {id: string} & Record<string, TableEditValue>;

/** Serializable column configuration; custom editor implementations live in a separate registry. */
export type TableEditColumn = {
    id: string;
    title: string;
    type: string;
    width?: number;
    defaultValue?: TableEditValue;
    readOnly?: boolean;
    required?: boolean;
    validation?: FieldValidation;
    /** Validation semantics for a custom editor; defaults to text. */
    validationType?: "text" | "number" | "email" | "checkbox" | "select" | "date";
    min?: number;
    max?: number;
    options?: Array<{id: string | number; name: string}>;
    props?: Record<string, unknown>;
};

export type TableEditError = {rowId: string; columnId: string; message: string};
export type TableEditValidationResult = {status: boolean; errors: string[]};
export type TableEditEditor = {
    getElement(): HTMLElement;
    setValue(value: TableEditValue): void;
    dispose(): void;
};
export type TableEditEditorContext = {
    rowId: string;
    column: TableEditColumn;
    value: TableEditValue;
    disabled: boolean;
    onChange(value: TableEditValue, event?: Event): void;
};
export type TableEditEditorFactory = (context: TableEditEditorContext) => TableEditEditor;
export type TableEditEditorRegistry = Record<string, TableEditEditorFactory>;

