import type * as UtilBrands from "@/util_brands";
import type {
    TRegisteredTranslationCatalog,
    TTranslationKeyMetadata,
} from "../type/TLanguageRegistration";

type TTranslationKey = UtilBrands.TranslationKey;
type TLanguageDefinition = {
    code: string;
    name: string;
    directionRtl: boolean;
};

/**
 * State shared by independently bundled Framework entry points in one JS realm.
 * Built-in dictionaries deliberately stay local to each entry point because
 * their Symbol keys are created independently by separate package builds.
 */
export type TClLanguageRuntime = {
    version: 1;
    locales: Map<string, TLanguageDefinition>;
    activeLocaleCode: string | null;
    customKeys: Map<string, TTranslationKey>;
    keyMetadata: Map<TTranslationKey, TTranslationKeyMetadata>;
    knownKeys: Set<TTranslationKey>;
    translations: Map<string, Map<TTranslationKey, string>>;
    registeredPackIds: Set<string>;
    packKeys: Map<string, Set<TTranslationKey>>;
    catalogs: Map<string, TRegisteredTranslationCatalog>;
    listeners: Set<() => void>;
    revision: number;
};

const RUNTIME_KEY = Symbol.for("component-manager.language.runtime.v1");

const createRuntime = (): TClLanguageRuntime => ({
    version: 1,
    locales: new Map(),
    activeLocaleCode: null,
    customKeys: new Map(),
    keyMetadata: new Map(),
    knownKeys: new Set(),
    translations: new Map(),
    registeredPackIds: new Set(),
    packKeys: new Map(),
    catalogs: new Map(),
    listeners: new Set(),
    revision: 0,
});

/** Returns the realm-wide language registry shared by root, consumer, and lazy bundles. */
export const getClLanguageRuntime = (): TClLanguageRuntime => {
    const globalRegistry = globalThis as typeof globalThis & Record<PropertyKey, unknown>;
    const existing = globalRegistry[RUNTIME_KEY] as TClLanguageRuntime | undefined;
    if (existing) {
        if (existing.version !== 1) {
            throw new Error("[Framework.Lang] An incompatible shared language runtime is already installed.");
        }
        return existing;
    }

    const runtime = createRuntime();
    Object.defineProperty(globalThis, RUNTIME_KEY, {
        configurable: false,
        enumerable: false,
        writable: false,
        value: runtime,
    });
    return runtime;
};

/** Notify every bundled language facade so its own observables can refresh. */
export const notifyClLanguageRuntime = (runtime: TClLanguageRuntime): void => {
    runtime.revision += 1;
    for (const listener of Array.from(runtime.listeners)) listener();
};
