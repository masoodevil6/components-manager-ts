import {describe, expect, it} from "vitest";
import * as Language from "../../src/framework/Lang";
import * as CoreConfig from "@/core_configs";
import {CreateTranslationKey} from "../../src/framework/module_util/module_brands";

describe("snapshot translation", () => {
    it("reads current text, interpolation, fallback and updates without subscribing", () => {
        const initialLanguage = CoreConfig.Settings.Language.get();
        const key = CreateTranslationKey();
        const missing = CreateTranslationKey();
        const fallback = CreateTranslationKey();
        Language.App.initialize({
            [Language.Locale.EN_US.code]: new Map([[key, "Hello {{name}}"], [fallback, "Fallback"]]),
            [Language.Locale.FA_IR.code]: new Map([[key, "سلام {{name}}"]]),
        }, Language.Locale.EN_US);
        Language.registerLocale(Language.Locale.FA_IR);
        const subscribers = () => (CoreConfig.Settings.Language.observable() as any)._subscribers.size;
        try {
            Language.App.setLanguage(Language.Locale.EN_US);
            const before = subscribers();
            for (let i = 0; i < 200; i++) expect(Language.App.t(key, {name: "Ava"})).toBe("Hello Ava");
            expect(subscribers()).toBe(before);
            Language.App.setLanguage(Language.Locale.FA_IR);
            expect(Language.App.t(key, {name: "Ava"})).toBe("سلام Ava");
            expect(Language.App.t(fallback)).toBe("Fallback");
            expect(Language.App.t(missing)).toBe("");
            Language.App.registerDictionary({[Language.Locale.FA_IR.code]: new Map([[key, "درود {{name}}"]])});
            expect(Language.App.t(key, {name: "Ava"})).toBe("درود Ava");
            expect(subscribers()).toBe(before);
        } finally {
            CoreConfig.Settings.Language.set(initialLanguage);
        }
    });
});
