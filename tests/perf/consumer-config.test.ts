import {afterEach, describe, expect, it, vi} from "vitest";
import {Consumer} from "../../src/consumer";
import * as CoreConfig from "../../src/framework/module_core/module_configs";
import {CsSizes} from "../../src/framework/module_util/module_consts/sizes/CsSizes";

describe("consumer config facade", () => {
    afterEach(() => vi.resetModules());

    it("exposes typed settings, namespaced custom states, and language synchronization", () => {
        const app = Consumer.create({id: "test.consumer-config-facade"});
        const otherApp = Consumer.create({id: "test.consumer-config-isolation"});
        const originalSize = app.config.Settings.SizeName.get();
        const originalLanguage = app.config.Settings.Language.get();
        const originalDirection = app.config.Settings.DirectionRtl.get();
        const sizeChanges: string[] = [];
        const stopWatchingSize = app.config.Settings.SizeName.subscribe((size) => sizeChanges.push(size));
        const customSetting = app.config.state({name: "compactMode", default: false});
        const otherCustomSetting = otherApp.config.state({name: "compactMode", default: false});
        const compactChanges: boolean[] = [];
        const stopWatchingCompact = customSetting.subscribe((enabled) => compactChanges.push(enabled));

        try {
            app.config.Settings.SizeName.set(app.config.Sizes.L);
            expect(CoreConfig.Settings.SizeName.get()).toBe(app.config.Sizes.L);
            expect(sizeChanges).toEqual([app.config.Sizes.L]);

            customSetting.set(true);
            expect(customSetting.get()).toBe(true);
            expect(otherCustomSetting.get()).toBe(false);
            expect(compactChanges).toEqual([true]);

            app.language.setLocale(app.language.Locale.FA_IR);
            expect(app.config.Settings.Language.get().code).toBe("Fa");
            expect(app.config.Settings.DirectionRtl.get()).toBe(true);
        } finally {
            app.language.setLocale(originalLanguage);
            app.config.Settings.DirectionRtl.set(originalDirection);
            app.config.Settings.SizeName.set(originalSize);
            stopWatchingSize();
            stopWatchingCompact();
            app.dispose();
            otherApp.dispose();
        }

        expect(() => app.config.Settings.SizeName.get()).toThrow(/has been disposed/);
        expect(() => customSetting.get()).toThrow(/has been disposed/);
        expect(() => otherCustomSetting.get()).toThrow(/has been disposed/);
    });

    it("synchronizes config values and observables across independent module copies", async () => {
        const originalSize = CoreConfig.Settings.SizeName.get();
        let secondCopy: typeof CoreConfig | undefined;
        let stopWatching: (() => void) | undefined;
        const observed: unknown[] = [];

        try {
            vi.resetModules();
            secondCopy = await import("../../src/framework/module_core/module_configs");
            expect(secondCopy.Settings.SizeName.get()).toBe(originalSize);
            stopWatching = secondCopy.Settings.SizeName.observable().subscribe((value) => observed.push(value));

            CoreConfig.Settings.SizeName.set(CoreConfig.Settings.SizeName.get() === CsSizes.L ? CsSizes.S : CsSizes.L);

            expect(secondCopy.Settings.SizeName.get()).toBe(CoreConfig.Settings.SizeName.get());
            expect(observed).toEqual([CoreConfig.Settings.SizeName.get()]);
        } finally {
            stopWatching?.();
            CoreConfig.Settings.SizeName.set(originalSize);
        }
    });
});
