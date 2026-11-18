import type * as FrameworkLang from "../../framework/Lang";
import type {
    DefinedTranslationKeys,
    TranslationCatalogDefinition,
    TranslationKeyDefinitions,
    TranslationPack,
} from "../../framework/module_core/module_languages/type";
import type {TranslationKey} from "../../framework/module_util/module_brands";

export interface ConsumerLanguage {
    readonly Locale: typeof FrameworkLang.Locale;
    defineKeys<const T extends TranslationKeyDefinitions>(namespace: string, definitions: T): DefinedTranslationKeys<T>;
    registerLocale(locale: Parameters<typeof FrameworkLang.registerLocale>[0]): ReturnType<typeof FrameworkLang.registerLocale>;
    registerCatalog(catalog: TranslationCatalogDefinition): ReturnType<typeof FrameworkLang.registerCatalog>;
    registerPack(pack: TranslationPack): void;
    registerPacks(packs: readonly TranslationPack[]): void;
    t(key: TranslationKey, params?: Record<string, unknown>): string;
    setLocale(locale: Parameters<typeof FrameworkLang.setLocale>[0]): void;
    listLocales: typeof FrameworkLang.listLocales;
}
