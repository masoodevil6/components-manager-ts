import type {TranslationKey} from "@/util_brands";

export type FrameworkErrorSeverity = "error" | "warning";

export type FrameworkErrorSource = Readonly<Record<string, unknown>>;

export type FrameworkErrorLogRecord = {
    schemaVersion: 1;
    type: "component-manager.error";
    occurredAt: string;
    occurrenceId: string;
    error: {
        registered: boolean;
        namespace: string | null;
        family: string | null;
        id: string | null;
        code: string | null;
        referenceMd: string | null;
        severity: FrameworkErrorSeverity;
    };
    message: {
        locale: string;
        titleKey: string | null;
        messageKey: string | null;
        descriptionKey?: string | null;
        title: string;
        text: string;
        description?: string | null;
    };
    source: Record<string, unknown>;
    context: Record<string, unknown>;
    exception: {
        name: string;
        message: string;
        stack: string | null;
    };
};

export type FrameworkErrorDefinitionMetadata = {
    registered: boolean;
    namespace: string | null;
    family: string | null;
    id: string | null;
    code: string | null;
    severity: FrameworkErrorSeverity;
    titleKey: TranslationKey | null;
    messageKey: TranslationKey | null;
    descriptionKey?: TranslationKey | null;
    referenceMd?: string | null;
    titleKeyId?: string | null;
    messageKeyId?: string | null;
    descriptionKeyId?: string | null;
    title: string;
    text: string;
    description?: string | null;
    locale: string;
    context?: Record<string, unknown>;
    source?: FrameworkErrorSource;
    cause?: unknown;
};

export type FrameworkErrorHandlingPolicy = {
    showConsole: () => boolean;
    showPage: () => boolean;
};

export type FrameworkErrorHandlingResult = {
    message: string;
    showPage: boolean;
    record: FrameworkErrorLogRecord;
};
