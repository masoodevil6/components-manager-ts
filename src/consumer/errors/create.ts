import * as CoreConfig from "../../framework/module_core/module_configs";
import * as FrameworkLang from "../../framework/Lang";
import {FrameworkError, isFrameworkError} from "../../framework/module_core/module_errors";
import type {TranslationKey} from "../../framework/module_util/module_brands";
import type {
    ConsumerCustomErrorDefinition,
    ConsumerErrorEntryDefinition,
    ConsumerErrorFamilyDefinition,
    ConsumerErrorRegistration,
    ConsumerErrors,
} from "./types";

type CreateConsumerErrorsOptions = {
    id: string;
    assertActive: () => void;
};

type RegisteredErrorEntry = ConsumerErrorEntryDefinition & {
    namespace: string;
    familyTitleKey: TranslationKey;
};

const assertId = (value: unknown, path: string): string => {
    const id = typeof value === "string" ? value.trim() : "";
    if (!/^[A-Za-z][A-Za-z0-9._-]*$/.test(id)) throw new TypeError(`[Framework.Consumer.Errors] ${path} must be a stable identifier.`);
    return id;
};

const assertTranslationKey = (value: unknown, appId: string, path: string): asserts value is TranslationKey => {
    const metadata = typeof value === "symbol" ? FrameworkLang.App.getKeyMetadata(value as TranslationKey) : null;
    if (!metadata) throw new TypeError(`[Framework.Consumer.Errors] ${path} must be a registered translation key.`);
    if (metadata.namespace !== appId && !metadata.namespace.startsWith(`${appId}.`)) {
        throw new TypeError(`[Framework.Consumer.Errors] ${path} must belong to consumer '${appId}'.`);
    }
};

const assertMarkdownReference = (value: unknown, path: string): string => {
    const reference = typeof value === "string" ? value.trim() : "";
    const markdownPath = reference.split(/[?#]/)[0] ?? "";
    if (!reference || !markdownPath.toLowerCase().endsWith(".md")) {
        throw new TypeError(`[Framework.Consumer.Errors] ${path} must be a non-empty Markdown (.md) path or URL.`);
    }
    return reference;
};

const assertErrorText = (value: unknown, path: string): string => {
    const text = typeof value === "string" ? value.trim() : "";
    if (!text) throw new TypeError(`[Framework.Consumer.Errors] ${path} must be a non-empty string.`);
    return text;
};

const getLocaleCode = (): string => String(CoreConfig.Settings.Language.get()?.code ?? "En");

const getUnknownMessage = (locale: string): {title: string; text: string} => {
    if (locale.toLowerCase().startsWith("fa")) {
        return {title: "خطای پیش‌بینی‌نشده", text: "هنگام پردازش درخواست خطایی رخ داد. شناسهٔ گزارش را برای پیگیری نگه دارید."};
    }
    return {title: "Unexpected error", text: "An error occurred while processing the request. Keep the report ID for support."};
};

const isSensitiveContextKey = (key: string): boolean => /password|token|secret|authorization|cookie|api[-_]?key/i.test(key);

/** Creates a consumer-scoped error catalog and its two presentation switches. */
export const createConsumerErrors = ({id, assertActive}: CreateConsumerErrorsOptions) => {
    const registrations = new Set<string>();
    const familiesById = new Map<string, ConsumerErrorFamilyDefinition & {namespace: string}>();
    const familiesByPrefix = new Map<string, ConsumerErrorFamilyDefinition & {namespace: string}>();
    const entriesById = new Map<string, RegisteredErrorEntry>();
    const entriesByCode = new Map<string, RegisteredErrorEntry>();
    let showConsole = true;
    let showPage = false;

    const capture = (error: unknown, source?: Record<string, unknown>): FrameworkError => {
        assertActive();
        if (isFrameworkError(error)) return error;

        const locale = getLocaleCode();
        const message = getUnknownMessage(locale);
        const cause = error instanceof Error ? error : new Error(String(error ?? "Unknown error"));
        return new FrameworkError({
            registered: false,
            namespace: null,
            family: null,
            id: null,
            code: null,
            severity: "error",
            titleKey: null,
            messageKey: null,
            referenceMd: null,
            title: message.title,
            text: message.text,
            locale,
            source,
            cause,
        }, {
            showConsole: () => showConsole,
            showPage: () => showPage,
        });
    };

    const api: ConsumerErrors = {
        register: (definition: ConsumerErrorRegistration) => {
            assertActive();
            if (!definition || typeof definition !== "object" || Array.isArray(definition)) {
                throw new TypeError("[Framework.Consumer.Errors] register expects a definition object.");
            }
            const namespace = assertId(definition.namespace, "namespace");
            const registrationKey = `${namespace}`;
            if (registrations.has(registrationKey)) {
                throw new Error(`[Framework.Consumer.Errors] namespace '${namespace}' is already registered.`);
            }
            if (!Array.isArray(definition.families) || definition.families.length === 0) {
                throw new TypeError("[Framework.Consumer.Errors] families must be a non-empty array.");
            }
            if (!Array.isArray(definition.entries) || definition.entries.length === 0) {
                throw new TypeError("[Framework.Consumer.Errors] entries must be a non-empty array.");
            }

            const stagedFamilies: Array<ConsumerErrorFamilyDefinition & {namespace: string}> = [];
            const stagedEntries: RegisteredErrorEntry[] = [];
            const familyIds = new Set<string>();
            const prefixes = new Set<string>();
            const entryIds = new Set<string>();
            const codes = new Set<string>();

            for (const [index, raw] of definition.families.entries()) {
                const path = `families[${index}]`;
                if (!raw || typeof raw !== "object" || Array.isArray(raw)) throw new TypeError(`[Framework.Consumer.Errors] ${path} must be an object.`);
                const familyId = assertId(raw.id, `${path}.id`);
                const prefix = String(raw.prefix ?? "").trim();
                if (!/^\d{3}$/.test(prefix)) {
                    throw new TypeError(`[Framework.Consumer.Errors] ${path}.prefix must be exactly three digits.`);
                }
                if (familyIds.has(familyId) || familiesById.has(`${namespace}.${familyId}`)) {
                    throw new Error(`[Framework.Consumer.Errors] family '${familyId}' is duplicated.`);
                }
                if (prefixes.has(prefix) || familiesByPrefix.has(prefix)) {
                    throw new Error(`[Framework.Consumer.Errors] prefix '${prefix}' is already assigned to an error family.`);
                }
                assertTranslationKey(raw.titleKey, id, `${path}.titleKey`);
                familyIds.add(familyId);
                prefixes.add(prefix);
                stagedFamilies.push(Object.freeze({...raw, id: familyId, prefix, namespace}));
            }

            const stagedFamilyLookup = new Map(stagedFamilies.map((family) => [family.id, family]));
            for (const [index, raw] of definition.entries.entries()) {
                const path = `entries[${index}]`;
                if (!raw || typeof raw !== "object" || Array.isArray(raw)) throw new TypeError(`[Framework.Consumer.Errors] ${path} must be an object.`);
                const entryId = assertId(raw.id, `${path}.id`);
                const familyId = String(raw.family ?? "").trim();
                const family = stagedFamilyLookup.get(familyId) ?? familiesById.get(`${namespace}.${familyId}`);
                if (!family) throw new TypeError(`[Framework.Consumer.Errors] ${path}.family must reference a registered family in this namespace.`);
                const code = String(raw.code ?? "").trim();
                if (!/^\d{6}$/.test(code) || !code.startsWith(family.prefix)) {
                    throw new TypeError(`[Framework.Consumer.Errors] ${path}.code must contain six digits and begin with family prefix '${family.prefix}'.`);
                }
                if (raw.severity !== "error" && raw.severity !== "warning") {
                    throw new TypeError(`[Framework.Consumer.Errors] ${path}.severity must be 'error' or 'warning'.`);
                }
                const fullEntryId = `${namespace}.${entryId}`;
                if (entryIds.has(fullEntryId) || entriesById.has(fullEntryId)) throw new Error(`[Framework.Consumer.Errors] error id '${entryId}' is duplicated.`);
                if ([...entriesById.values()].some((registered) => registered.id === entryId)
                    || stagedEntries.some((registered) => registered.id === entryId)) {
                    throw new Error(`[Framework.Consumer.Errors] error id '${entryId}' is ambiguous within this application.`);
                }
                if (codes.has(code) || entriesByCode.has(code)) throw new Error(`[Framework.Consumer.Errors] error code '${code}' is already registered in this application.`);
                assertTranslationKey(raw.titleKey, id, `${path}.titleKey`);
                assertTranslationKey(raw.messageKey, id, `${path}.messageKey`);
                if (raw.descriptionKey !== undefined) assertTranslationKey(raw.descriptionKey, id, `${path}.descriptionKey`);
                const referenceMd = raw.referenceMd === undefined ? undefined : assertMarkdownReference(raw.referenceMd, `${path}.referenceMd`);

                entryIds.add(fullEntryId);
                codes.add(code);
                stagedEntries.push(Object.freeze({
                    ...raw,
                    id: entryId,
                    code,
                    family: familyId,
                    referenceMd,
                    namespace: `${id}.${namespace}`,
                    familyTitleKey: family.titleKey,
                }));
            }

            // Commit only after the complete registration has passed validation.
            stagedFamilies.forEach((family) => {
                familiesById.set(`${namespace}.${family.id}`, family);
                familiesByPrefix.set(family.prefix, family);
            });
            stagedEntries.forEach((entry) => {
                entriesById.set(`${namespace}.${entry.id}`, entry);
                entriesByCode.set(entry.code, entry);
            });
            registrations.add(registrationKey);
        },
        create: (entryId, context = {}) => {
            assertActive();
            const normalizedId = String(entryId ?? "").trim();
            const entry = entriesById.get(normalizedId) ?? [...entriesById.values()].find((candidate) => candidate.id === normalizedId);
            if (!entry) throw new Error(`[Framework.Consumer.Errors] error '${normalizedId}' is not registered for application '${id}'.`);
            const locale = getLocaleCode();
            const safeParams: Record<string, unknown> = {};
            for (const [key, value] of Object.entries(context)) {
                if (isSensitiveContextKey(key)) safeParams[key] = "[REDACTED]";
                else if (value == null || ["string", "number", "boolean"].includes(typeof value)) safeParams[key] = value;
            }
            return new FrameworkError({
                registered: true,
                namespace: entry.namespace,
                family: entry.family,
                id: entry.id,
                code: entry.code,
                severity: entry.severity,
                titleKey: entry.titleKey,
                messageKey: entry.messageKey,
                descriptionKey: entry.descriptionKey ?? null,
                referenceMd: entry.referenceMd ?? null,
                titleKeyId: FrameworkLang.App.getKeyMetadata(entry.titleKey)?.id ?? null,
                messageKeyId: FrameworkLang.App.getKeyMetadata(entry.messageKey)?.id ?? null,
                descriptionKeyId: entry.descriptionKey ? FrameworkLang.App.getKeyMetadata(entry.descriptionKey)?.id ?? null : null,
                title: FrameworkLang.App.t(entry.titleKey, safeParams),
                text: FrameworkLang.App.t(entry.messageKey, safeParams),
                description: entry.descriptionKey ? FrameworkLang.App.t(entry.descriptionKey, safeParams) : null,
                locale,
                context,
            }, {
                showConsole: () => showConsole,
                showPage: () => showPage,
            });
        },
        createCustom: (definition: ConsumerCustomErrorDefinition) => {
            assertActive();
            if (!definition || typeof definition !== "object" || Array.isArray(definition)) {
                throw new TypeError("[Framework.Consumer.Errors] createCustom expects a definition object.");
            }
            const title = assertErrorText(definition.title, "title");
            const message = assertErrorText(definition.message, "message");
            const referenceMd = definition.referenceMd === undefined
                ? null
                : assertMarkdownReference(definition.referenceMd, "referenceMd");
            const context = definition.context ?? {};
            if (typeof context !== "object" || context === null || Array.isArray(context)) {
                throw new TypeError("[Framework.Consumer.Errors] context must be an object when provided.");
            }

            return new FrameworkError({
                registered: false,
                namespace: null,
                family: null,
                id: null,
                code: null,
                severity: "error",
                titleKey: null,
                messageKey: null,
                referenceMd,
                title,
                text: message,
                locale: getLocaleCode(),
                context,
                cause: definition.cause,
            }, {
                showConsole: () => showConsole,
                showPage: () => showPage,
            });
        },
        get showConsole() { return showConsole; },
        set showConsole(value: boolean) {
            assertActive();
            if (typeof value !== "boolean") throw new TypeError("[Framework.Consumer.Errors] showConsole must be a boolean.");
            showConsole = value;
        },
        get showPage() { return showPage; },
        set showPage(value: boolean) {
            assertActive();
            if (typeof value !== "boolean") throw new TypeError("[Framework.Consumer.Errors] showPage must be a boolean.");
            showPage = value;
        },
    };

    return {
        api,
        capture,
        dispose: () => {
            registrations.clear();
            familiesById.clear();
            familiesByPrefix.clear();
            entriesById.clear();
            entriesByCode.clear();
        },
    };
};
