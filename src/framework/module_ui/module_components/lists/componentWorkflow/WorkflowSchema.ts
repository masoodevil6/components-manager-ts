import type {WorkflowPaletteShape} from "./Props";
import type {InputIconValue} from "../componentInputIcon/Props";
import type {WorkflowProgress} from "./Program";

export interface WorkflowNode {
    id: string;
    type: WorkflowPaletteShape;
    /** Missing on legacy schemas; linear stages then use process. */
    stepType?: string;
    title: string;
    description?: string;
    x: number;
    y: number;
    config?: WorkflowField[];
    forms?: WorkflowField[];
    response?: WorkflowField[];
    keys?: WorkflowKeys;
    icon?: InputIconValue;
    progress?: WorkflowProgress;
}

export type WorkflowSettingValue = string | number | boolean | null | WorkflowSettingValue[] | {[key: string]: WorkflowSettingValue};

export function isWorkflowSettingValue(value: unknown, depth = 0): value is WorkflowSettingValue {
    if (depth > 50) return false;
    if (value === null || typeof value === "string" || typeof value === "boolean") return true;
    if (typeof value === "number") return Number.isFinite(value);
    if (Array.isArray(value)) return value.every((entry) => isWorkflowSettingValue(entry, depth + 1));
    return !!value && typeof value === "object" && Object.getPrototypeOf(value) === Object.prototype
        && Object.entries(value).every(([key, entry]) => !["__proto__", "prototype", "constructor"].includes(key)
            && isWorkflowSettingValue(entry, depth + 1));
}

export function validateWorkflowProgress(value: unknown): WorkflowProgress {
    if (!value || typeof value !== "object" || Array.isArray(value) || !isWorkflowSettingValue(value)) {
        throw new Error("Invalid workflow progress");
    }
    if (Object.keys(value).some((name) => !name.trim())) throw new Error("Invalid workflow progress name");
    return JSON.parse(JSON.stringify(value)) as WorkflowProgress;
}

export interface WorkflowField {
    id: string;
    label: string;
    name: string;
    type: string;
    component?: string;
    settings?: Record<string, WorkflowSettingValue>;
}

export const WORKFLOW_KEY_SECTIONS = ["warning", "error", "success"] as const;
export type WorkflowKeySection = typeof WORKFLOW_KEY_SECTIONS[number];
export interface WorkflowMessageKey {id: string; code: number; message: string}
export type WorkflowKeys = Record<WorkflowKeySection, WorkflowMessageKey[]>;

export function validateWorkflowKeys(input: unknown): WorkflowKeys {
    const fail = (): never => {throw new Error("Invalid workflow keys");};
    if (!input || typeof input !== "object" || Array.isArray(input)) fail();
    const value = input as WorkflowKeys;
    const result = {} as WorkflowKeys;
    for (const section of WORKFLOW_KEY_SECTIONS) {
        if (!Array.isArray(value[section])) fail();
        const ids = new Set<string>();
        result[section] = value[section].map((entry) => {
            if (!entry || typeof entry.id !== "string" || !entry.id.trim() || ids.has(entry.id)
                || typeof entry.code !== "number" || !Number.isFinite(entry.code)
                || typeof entry.message !== "string" || !entry.message.trim()) fail();
            ids.add(entry.id);
            return {id: entry.id, code: entry.code, message: entry.message};
        });
    }
    return result;
}

export interface WorkflowRouteCondition {
    /** Zero is reserved for the built-in unconditional route. */
    code: number;
    title: string;
}

export const WORKFLOW_ANYWAY_CONDITION: WorkflowRouteCondition = {code: 0, title: "anyway"};

export interface WorkflowRoute {
    id: string;
    source: string;
    target: string;
    condition: WorkflowRouteCondition;
}

/** Serializable workflow data, independent of the SVG rendering schemas. */
export interface WorkflowSchema {
    nodes: WorkflowNode[];
    routes: WorkflowRoute[];
}

export const WORKFLOW_SCHEMA_KIND = "workflow-schema";
export const WORKFLOW_SCHEMA_VERSION = 1;
export const WORKFLOW_SCHEMA_MAX_BYTES = 2 * 1024 * 1024;

/** Versioned export/import envelope. `workflowKey` binds the payload to a scenario (prop_key). */
export interface WorkflowSchemaEnvelope {
    kind: typeof WORKFLOW_SCHEMA_KIND;
    schemaVersion: number;
    workflowKey: string;
    payload: WorkflowSchema;
    /** Reserved for future trust/provenance verification (e.g. JWT/JWS/HMAC signature). */
    signature?: string;
}

export interface WorkflowSchemaImportOptions {
    /** Expected scenario key (component prop_key). When provided, envelope.workflowKey must match. */
    expectedWorkflowKey?: string | null;
    /**
     * Allow legacy unkeyed payloads ({nodes,routes}) that predate envelope/key checks.
     * Default: true (backward compatibility for existing exported schemas).
     */
    allowLegacy?: boolean;
    /**
     * Optional future trust verifier (e.g. JWT/JWS/HMAC). Not used by default.
     * Return true when signature/proof is valid for the envelope.
     * Keep this synchronous for current call sites; async verification can be added
     * by introducing an async import path later.
     */
    verifyTrust?: (envelope: WorkflowSchemaEnvelope) => boolean;
}

function isWorkflowSchemaEnvelope(input: unknown): input is WorkflowSchemaEnvelope {
    if (!input || typeof input !== "object" || Array.isArray(input)) return false;
    const value = input as Record<string, unknown>;
    return value.kind === WORKFLOW_SCHEMA_KIND
        && typeof value.schemaVersion === "number"
        && typeof value.workflowKey === "string"
        && "payload" in value;
}

export function createWorkflowSchemaEnvelope(schema: WorkflowSchema, workflowKey: string): WorkflowSchemaEnvelope {
    const key = typeof workflowKey === "string" ? workflowKey.trim() : "";
    if (!key) throw new Error("Invalid workflow key");
    return {
        kind: WORKFLOW_SCHEMA_KIND,
        schemaVersion: WORKFLOW_SCHEMA_VERSION,
        workflowKey: key,
        payload: JSON.parse(JSON.stringify(validateWorkflowSchema(schema))) as WorkflowSchema,
    };
}

export class WorkflowSchemaValidationError extends Error {
    readonly code: "invalid" | "key_mismatch" | "untrusted";
    constructor(code: "invalid" | "key_mismatch" | "untrusted" = "invalid") {
        super(code);
        this.name = "WorkflowSchemaValidationError";
        this.code = code;
    }
}

export function parseWorkflowSchemaInput(input: unknown, options: WorkflowSchemaImportOptions = {}): WorkflowSchema {
    const fail = (code: "invalid" | "key_mismatch" | "untrusted" = "invalid"): never => {throw new WorkflowSchemaValidationError(code);};
    const expected = typeof options.expectedWorkflowKey === "string" ? options.expectedWorkflowKey.trim() : "";
    const allowLegacy = options.allowLegacy !== false;
    let schemaInput: unknown = input;

    // New exports are versioned envelopes keyed by scenario (prop_key).
    // Legacy payloads ({nodes,routes}) remain accepted for backward compatibility with
    // thousands of pre-envelope exports; they are still structurally validated.
    if (isWorkflowSchemaEnvelope(input)) {
        if (input.schemaVersion !== WORKFLOW_SCHEMA_VERSION) fail("invalid");
        const workflowKey = input.workflowKey.trim();
        if (!workflowKey) fail("invalid");
        if (expected && workflowKey !== expected) fail("key_mismatch");
        if (options.verifyTrust) {
            const trusted = options.verifyTrust(input);
            // keep sync return type; async verifiers are intentionally unsupported here.
            if (trusted !== true) fail("untrusted");
        }
        schemaInput = input.payload;
    } else {
        // Legacy/unkeyed payload path: structural validation only.
        // (No workflowKey/JWT existed in old exports.)
        if (!allowLegacy) fail("invalid");
        schemaInput = input;
    }

    try {
        return validateWorkflowSchema(schemaInput);
    } catch {
        fail("invalid");
    }
}

export function validateWorkflowSchema(input: unknown): WorkflowSchema {
    const fail = (): never => {throw new Error("Invalid workflow schema");};
    if (!input || typeof input !== "object" || Array.isArray(input)) fail();
    const value = input as WorkflowSchema;
    if (!Array.isArray(value.nodes) || !Array.isArray(value.routes)) fail();
    const ids = new Set<string>();
    let starts = 0;
    const nodes = value.nodes.map((node) => {
        if (!node || typeof node.id !== "string" || !node.id.trim() || ids.has(node.id)
            || !["start", "linear", "end"].includes(node.type) || typeof node.title !== "string"
            || typeof node.x !== "number" || !Number.isFinite(node.x) || node.x < 0
            || typeof node.y !== "number" || !Number.isFinite(node.y) || node.y < 0) fail();
        ids.add(node.id);
        if (node.description !== undefined && typeof node.description !== "string") fail();
        if (node.stepType !== undefined && (typeof node.stepType !== "string" || !node.stepType.trim()
            || ["__proto__", "prototype", "constructor", "linear"].includes(node.stepType)
            || (node.type === "linear" ? ["start", "end"].includes(node.stepType) : node.stepType !== node.type))) fail();
        if (node.type === "start" && ++starts > 1) fail();
        const fields = (value: unknown): WorkflowField[] | undefined => {
            if (value === undefined) return undefined;
            if (!Array.isArray(value)) fail();
            const fieldIds = new Set<string>();
            const names = new Set<string>();
            return (value as unknown[]).map((field) => {
                if (!field || typeof field !== "object" || Array.isArray(field)) fail();
                const candidate = field as WorkflowField;
                if (typeof candidate.id !== "string" || !candidate.id.trim() || fieldIds.has(candidate.id)
                    || typeof candidate.label !== "string" || typeof candidate.name !== "string" || !candidate.name.trim()
                    || names.has(candidate.name) || typeof candidate.type !== "string" || !candidate.type.trim()) fail();
                fieldIds.add(candidate.id);
                names.add(candidate.name);
                if (candidate.component !== undefined && (typeof candidate.component !== "string" || !candidate.component.trim())) fail();
                let settings: WorkflowField["settings"];
                if (candidate.settings !== undefined) {
                    if (!candidate.settings || typeof candidate.settings !== "object" || Array.isArray(candidate.settings)) fail();
                    settings = {};
                    for (const [setting, settingValue] of Object.entries(candidate.settings)) {
                        if (["__proto__", "prototype", "constructor"].includes(setting) || !isWorkflowSettingValue(settingValue)) fail();
                        settings[setting] = JSON.parse(JSON.stringify(settingValue));
                    }
                }
                return {id: candidate.id, label: candidate.label, name: candidate.name, type: candidate.type,
                    ...(candidate.component !== undefined ? {component: candidate.component} : {}),
                    ...(settings && Object.keys(settings).length ? {settings} : {})};
            });
        };
        const config = fields(node.config);
        const forms = fields(node.forms);
        const response = fields(node.response);
        const keys = node.keys === undefined ? undefined : validateWorkflowKeys(node.keys);
        const progress = node.progress === undefined ? undefined : validateWorkflowProgress(node.progress);
        if (keys && node.type !== "start") fail();
        let icon: InputIconValue | undefined;
        if (node.icon !== undefined) {
            const candidate = node.icon;
            if (!candidate || typeof candidate !== "object" || Array.isArray(candidate)
                || typeof candidate.icon !== "string" || !/^[a-zA-Z][a-zA-Z0-9]*$/.test(candidate.icon)
                || typeof candidate.size !== "number" || !Number.isFinite(candidate.size) || candidate.size < 8 || candidate.size > 128) fail();
            for (const color of [candidate.primaryColor, candidate.secondaryColor, candidate.color]) {
                if (color !== undefined && color !== null && typeof color !== "string") fail();
            }
            icon = {icon: candidate.icon, size: candidate.size,
                ...(candidate.primaryColor !== undefined ? {primaryColor: candidate.primaryColor} : {}),
                ...(candidate.secondaryColor !== undefined ? {secondaryColor: candidate.secondaryColor} : {}),
                ...(candidate.color !== undefined ? {color: candidate.color} : {})};
        }
        return {
            id: node.id, type: node.type, title: node.title, x: node.x, y: node.y,
            ...(node.description !== undefined ? {description: node.description} : {}),
            ...(node.stepType !== undefined ? {stepType: node.stepType} : {}),
            ...(config ? {config} : {}),
            ...(forms ? {forms} : {}),
            ...(response ? {response} : {}),
            ...(keys ? {keys} : {}),
            ...(icon ? {icon} : {}),
            ...(progress !== undefined ? {progress} : {}),
        };
    });
    const routeIds = new Set<string>();
    const pairs = new Set<string>();
    const routes = value.routes.map((route) => {
        if (!route || typeof route.id !== "string" || !route.id.trim() || routeIds.has(route.id)
            || !ids.has(route.source) || !ids.has(route.target) || route.source === route.target) fail();
        // Legacy graphs had unconditional connections without a condition field.
        const condition = route.condition === undefined ? {...WORKFLOW_ANYWAY_CONDITION} : route.condition;
        if (!condition || typeof condition !== "object" || Array.isArray(condition)
            || !Number.isSafeInteger(condition.code) || typeof condition.title !== "string" || !condition.title.trim()) fail();
        const pair = JSON.stringify([route.source, route.target, condition.code]);
        if (pairs.has(pair)) fail();
        pairs.add(pair);
        routeIds.add(route.id);
        return {id: route.id, source: route.source, target: route.target,
            condition: condition.code === 0 ? {...WORKFLOW_ANYWAY_CONDITION} : {code: condition.code, title: condition.title}};
    });
    return {nodes, routes};
}
