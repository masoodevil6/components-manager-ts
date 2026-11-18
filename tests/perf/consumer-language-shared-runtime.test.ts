import {afterEach, describe, expect, it, vi} from "vitest";
import {Consumer} from "../../src/consumer";
import * as FrameworkLang from "../../src/framework/Lang";

describe("consumer language shared runtime", () => {
    afterEach(() => vi.resetModules());

    it("shares consumer translations and locale changes across independent bundle copies", async () => {
        const app = Consumer.create({id: "test.consumer-language-shared-runtime"});
        const originalLocale = FrameworkLang.Locale.En;
        const keys = app.language.defineKeys("runtime", {greeting: "greeting"});
        app.language.registerLocale(app.language.Locale.EN_US);
        app.language.registerLocale(app.language.Locale.FA_IR);
        app.language.registerPacks([
            {id: "en", locale: app.language.Locale.EN_US, entries: [[keys.greeting, "Hello"]]},
            {id: "fa", locale: app.language.Locale.FA_IR, entries: [[keys.greeting, "سلام"]]},
        ]);

        try {
            // A separately bundled lazy entry gets its own module state and ConfigApp.
            vi.resetModules();
            const separateLanguage = await import("../../src/framework/Lang");
            const separateConfig = await import("../../src/framework/module_core/module_configs");
            separateLanguage.App.initialize({}, separateLanguage.Locale.EN_US);
            separateLanguage.App.registerLocale(separateLanguage.Locale.FA_IR);

            const translation = separateLanguage.App.translate(keys.greeting);
            app.language.setLocale(app.language.Locale.EN_US);
            expect(translation.get()).toBe("Hello");

            app.language.setLocale(app.language.Locale.FA_IR);
            expect(translation.get()).toBe("سلام");
            expect(separateLanguage.App.t(keys.greeting)).toBe("سلام");
            expect(separateConfig.Settings.Language.get().code).toBe("Fa");
            expect(separateConfig.Settings.DirectionRtl.get()).toBe(true);
        } finally {
            app.language.setLocale(originalLocale);
            app.dispose();
        }
    });
});
