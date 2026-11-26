import type {
    FrameworkErrorDefinitionMetadata,
    FrameworkErrorHandlingPolicy,
    FrameworkErrorHandlingResult,
    FrameworkErrorLogRecord,
    FrameworkErrorSource,
} from "./types";

export const FRAMEWORK_ERROR_BRAND = Symbol.for("component-manager.framework-error.v1");

const SECRET_FIELD = /password|token|secret|authorization|cookie|api[-_]?key/i;
const MAX_DEPTH = 6;
const MAX_ITEMS = 100;
const MAX_TEXT_LENGTH = 4000;
let occurrenceSequence = 0;

const makeOccurrenceId = (): string => {
    const randomUUID = globalThis.crypto?.randomUUID;
    if (typeof randomUUID === "function") return `err-${randomUUID.call(globalThis.crypto)}`;
    occurrenceSequence += 1;
    return `err-${Date.now().toString(36)}-${occurrenceSequence.toString(36)}`;
};

const safeText = (value: unknown): string => {
    const text = typeof value === "string" ? value : String(value ?? "");
    const bounded = text.length > MAX_TEXT_LENGTH ? `${text.slice(0, MAX_TEXT_LENGTH)}…` : text;
    return bounded.replace(
        /((?:password|token|secret|authorization|api[-_]?key)\s*[:=]\s*["']?)[^&\s,"'}]+/gi,
        "$1[REDACTED]",
    );
};

const toSafeJson = (value: unknown, depth = 0, seen = new WeakSet<object>()): unknown => {
    if (value == null || typeof value === "string" || typeof value === "boolean") return value;
    if (typeof value === "number") return Number.isFinite(value) ? value : String(value);
    if (typeof value === "bigint") return String(value);
    if (typeof value === "symbol" || typeof value === "function") return String(value);
    if (depth >= MAX_DEPTH) return "[Max depth]";

    if (typeof value === "object") {
        if (seen.has(value)) return "[Circular]";
        seen.add(value);
        if (Array.isArray(value)) {
            return value.slice(0, MAX_ITEMS).map((item) => toSafeJson(item, depth + 1, seen));
        }
        const output: Record<string, unknown> = {};
        for (const [key, child] of Object.entries(value).slice(0, MAX_ITEMS)) {
            output[key] = SECRET_FIELD.test(key) ? "[REDACTED]" : toSafeJson(child, depth + 1, seen);
        }
        return output;
    }
    return String(value);
};

const asRecord = (value: unknown): Record<string, unknown> => {
    const safeValue = toSafeJson(value);
    return safeValue && typeof safeValue === "object" && !Array.isArray(safeValue)
        ? safeValue as Record<string, unknown>
        : {};
};

const formatPresentationMessage = (metadata: FrameworkErrorDefinitionMetadata): string => {
    const description = metadata.description?.trim() || metadata.text;
    const detailParts = [
        metadata.code,
        description,
        metadata.referenceMd,
    ].filter((part): part is string => typeof part === "string" && part.trim().length > 0)
        .map((part) => part.trim());
    const lines = [metadata.title, detailParts.join(" - ")]
        .filter((part) => typeof part === "string" && part.trim().length > 0);
    return lines.join("\n");
};

/** A catalog-aware error that can be safely presented and serialized by framework boundaries. */
export class FrameworkError extends Error {
    readonly [FRAMEWORK_ERROR_BRAND] = true;
    readonly metadata: FrameworkErrorDefinitionMetadata;
    private readonly policy: FrameworkErrorHandlingPolicy;
    private readonly presentationMessage: string;
    private handledRecord: FrameworkErrorLogRecord | null = null;
    private logged = false;

    constructor(metadata: FrameworkErrorDefinitionMetadata, policy: FrameworkErrorHandlingPolicy) {
        const presentationMessage = formatPresentationMessage(metadata) || metadata.text || "An unexpected error occurred.";
        super(presentationMessage, metadata.cause instanceof Error ? {cause: metadata.cause} : undefined);
        this.name = "FrameworkError";
        this.metadata = metadata;
        this.policy = policy;
        this.presentationMessage = presentationMessage;
        Object.setPrototypeOf(this, new.target.prototype);
    }

    handle(source?: FrameworkErrorSource): FrameworkErrorHandlingResult {
        if (!this.handledRecord) {
            const exception = this.metadata.cause instanceof Error ? this.metadata.cause : this;
            this.handledRecord = {
                schemaVersion: 1,
                type: "component-manager.error",
                occurredAt: new Date().toISOString(),
                occurrenceId: makeOccurrenceId(),
                error: {
                    registered: this.metadata.registered,
                    namespace: this.metadata.namespace,
                    family: this.metadata.family,
                    id: this.metadata.id,
                    code: this.metadata.code,
                    referenceMd: this.metadata.referenceMd ?? null,
                    severity: this.metadata.severity,
                },
                message: {
                    locale: this.metadata.locale,
                    titleKey: this.metadata.titleKeyId ?? this.metadata.titleKey?.toString() ?? null,
                    messageKey: this.metadata.messageKeyId ?? this.metadata.messageKey?.toString() ?? null,
                    ...(this.metadata.descriptionKey !== undefined ? {
                        descriptionKey: this.metadata.descriptionKeyId ?? this.metadata.descriptionKey?.toString() ?? null,
                        description: this.metadata.description ?? null,
                    } : {}),
                    title: this.metadata.title,
                    text: this.metadata.text,
                },
                source: asRecord({...this.metadata.source, ...source}),
                context: asRecord(this.metadata.context),
                exception: {
                    name: safeText(exception.name || "Error"),
                    message: safeText(exception.message),
                    stack: typeof exception.stack === "string" ? safeText(exception.stack) : null,
                },
            };
        }

        if (!this.logged && this.policy.showConsole()) {
            console.error("[ComponentManager] Error", this.handledRecord);
            this.logged = true;
        }

        return {
            message: this.presentationMessage,
            showPage: this.policy.showPage(),
            record: this.handledRecord,
        };
    }
}

export const isFrameworkError = (value: unknown): value is FrameworkError =>
    Boolean(value && typeof value === "object" && (value as any)[FRAMEWORK_ERROR_BRAND] === true
        && typeof (value as any).handle === "function");

/** Handles only catalog-aware errors; ordinary errors remain the responsibility of their current boundary. */
export const handleFrameworkError = (
    value: unknown,
    source?: FrameworkErrorSource,
): FrameworkErrorHandlingResult | null => isFrameworkError(value) ? value.handle(source) : null;
