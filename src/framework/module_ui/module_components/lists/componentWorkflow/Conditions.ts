/** A response field's type, nested object, or array item model. */
export type WorkflowResponseModel = "string" | "integer" | "number" | "boolean" | "null"
    | {type: "array"; items: WorkflowResponseModel}
    | {[field: string]: WorkflowResponseModel};

export interface WorkflowCondition {
    /** Stable server result code; unique within a step type. */
    code: number;
    /** Display label for this possible result. */
    title: string;
    /** Expected data structure for this result; null means no data. */
    data: {[field: string]: WorkflowResponseModel} | null;
}

function isResponseModel(value: unknown, depth = 0): value is WorkflowResponseModel {
    if (depth > 50) return false;
    if (typeof value === "string") return ["string", "integer", "number", "boolean", "null"].includes(value);
    if (!value || typeof value !== "object" || Object.getPrototypeOf(value) !== Object.prototype) return false;
    const fields = value as Record<string, unknown>;
    if (fields.type === "array") {
        return Object.keys(fields).length === 2 && Object.prototype.hasOwnProperty.call(fields, "items")
            && isResponseModel(fields.items, depth + 1);
    }
    return Object.entries(fields).every(([key, model]) => !!key.trim()
        && !["__proto__", "prototype", "constructor"].includes(key) && isResponseModel(model, depth + 1));
}

export function validateWorkflowConditions(input: unknown): void {
    const fail = (): never => {throw new Error("Invalid or duplicate workflow condition");};
    if (!Array.isArray(input)) fail();
    const codes = new Set<number>();
    for (const condition of input as WorkflowCondition[]) {
        if (!condition || !Number.isSafeInteger(condition.code) || condition.code === 0 || codes.has(condition.code)
            || typeof condition.title !== "string" || !condition.title.trim()) fail();
        codes.add(condition.code);
        const data: unknown = condition.data;
        if (data !== null && (!data || typeof data !== "object"
            || (data as Record<string, unknown>).type === "array" || !isResponseModel(data))) fail();
    }
}
