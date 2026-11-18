import * as FrameworkLang from "../../framework/Lang";
import type {TranslationPack} from "../../framework/module_core/module_languages/type";
import type {ConsumerLanguage} from "./types";

type CreateConsumerLanguageOptions = {
    id: string;
    assertActive: () => void;
};

/** Creates the language facade scoped to one consumer application. */
export const createConsumerLanguage = ({id, assertActive}: CreateConsumerLanguageOptions) => {
    const api: ConsumerLanguage = {
        Locale: FrameworkLang.Locale,
        defineKeys: (namespace, definitions) => {
            assertActive();
            const local = String(namespace ?? "").trim();
            if (!local) throw new Error("[Framework.Consumer] language namespace cannot be empty.");
            const fullNamespace = local === id || local.startsWith(`${id}.`) ? local : `${id}.${local}`;
            return FrameworkLang.defineKeys(fullNamespace, definitions);
        },
        registerLocale: (locale) => {
            assertActive();
            return FrameworkLang.registerLocale(locale);
        },
        registerCatalog: (catalog) => {
            assertActive();
            const catalogId = catalog?.id?.trim();
            if (!catalogId) throw new Error("[Framework.Consumer] catalog id cannot be empty.");
            return FrameworkLang.registerCatalog({...catalog, id: catalogId.startsWith(`${id}.`) ? catalogId : `${id}.${catalogId}`});
        },
        registerPack: (pack) => api.registerPacks([pack]),
        registerPacks: (packs) => {
            assertActive();
            if (!Array.isArray(packs)) throw new Error("[Framework.Consumer] packs must be an array.");
            const staged = packs.map((pack) => {
                const packId = String(pack?.id ?? "").trim();
                if (!packId) throw new Error("[Framework.Consumer] pack id cannot be empty.");
                for (const [key] of pack.entries ?? []) {
                    const metadata = FrameworkLang.getKeyMetadata(key);
                    if (!metadata || !(metadata.namespace === id || metadata.namespace.startsWith(`${id}.`))) {
                        throw new Error(`[Framework.Consumer] pack '${packId}' may only provide keys defined by application '${id}'.`);
                    }
                }
                return {...pack, id: packId.startsWith(`${id}.`) ? packId : `${id}.packs.${packId}`};
            });
            FrameworkLang.registerPacks(staged as TranslationPack[]);
        },
        t: (key, params) => FrameworkLang.t(key, params),
        setLocale: (locale) => FrameworkLang.setLocale(locale),
        listLocales: () => FrameworkLang.listLocales(),
    };

    return {
        api,
        dispose: () => FrameworkLang.unregisterNamespace(id),
    };
};
