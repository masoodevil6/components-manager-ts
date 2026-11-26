import type {TranslationKey} from "../../framework/module_util/module_brands";
import type {FrameworkError} from "../../framework/module_core/module_errors";

export type ConsumerErrorFamilyDefinition = {
    id: string;
    /** Three-digit error family prefix. No numeric prefix range is reserved by the consumer API. */
    prefix: string;
    titleKey: TranslationKey;
};

export type ConsumerErrorEntryDefinition = {
    id: string;
    code: string;
    family: string;
    severity: "error" | "warning";
    titleKey: TranslationKey;
    messageKey: TranslationKey;
    descriptionKey?: TranslationKey;
    /** Consumer-owned Markdown troubleshooting reference, included in error metadata and logs. */
    referenceMd?: string;
};

export type ConsumerErrorRegistration = {
    namespace: string;
    families: readonly ConsumerErrorFamilyDefinition[];
    entries: readonly ConsumerErrorEntryDefinition[];
};

/** Ad hoc consumer error that uses the standard logging and page-presentation pipeline without a catalog code. */
export type ConsumerCustomErrorDefinition = {
    title: string;
    message: string;
    referenceMd?: string;
    context?: Record<string, unknown>;
    cause?: unknown;
};

export interface ConsumerErrors {
    register(definition: ConsumerErrorRegistration): void;
    create(id: string, context?: Record<string, unknown>): FrameworkError;
    createCustom(definition: ConsumerCustomErrorDefinition): FrameworkError;
    showConsole: boolean;
    showPage: boolean;
}
