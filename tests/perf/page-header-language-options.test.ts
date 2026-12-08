import {afterEach, describe, expect, it} from "vitest";
import * as CoreConfig from "@/core_configs";
import * as CoreLanguage from "@/core_languages";
import {headerPublic} from "@/ui_controller/module_requests/module_static/v1/HeaderPublic";
import {pageFormat} from "@/ui_controller/module_requests/module_static/v1/MyPagePageFormat";

describe("page header language options", () => {
    const originalLocale = CoreConfig.Settings.Language.get();

    afterEach(() => {
        CoreLanguage.setLocale(originalLocale);
    });

    it("adds Persian and English under Language in the shared page format header", () => {
        const response = pageFormat({headerOptionsList: [{id: "custom", title: "Custom"}]});
        const options = response.data.headerOptionsList as Array<{id: string; children?: Array<{id: string; action?: string}>}>;
        const language = options.find(({id}) => id === "language");

        expect(language?.children?.map(({id, action}) => [id, action])).toEqual([
            ["language-fa", "set-locale-fa"],
            ["language-en", "set-locale-en"],
        ]);
        expect(options.some(({id}) => id === "custom")).toBe(true);

        const selectOption = response.data.headerMethods.SELECT_OPTION;
        selectOption.call({}, {} as Event, {NAME: "set-locale-fa"});
        expect(CoreConfig.Settings.Language.get().code).toBe(CoreLanguage.Locale.FA_IR.code);
        expect(CoreConfig.Settings.DirectionRtl.get()).toBe(true);

        selectOption.call({}, {} as Event, {NAME: "set-locale-en"});
        expect(CoreConfig.Settings.Language.get().code).toBe(CoreLanguage.Locale.EN_US.code);
        expect(CoreConfig.Settings.DirectionRtl.get()).toBe(false);
    });

    it("exposes the same language selector through HeaderPublic", () => {
        const response = headerPublic({optionsList: [{id: "help", title: "Help"}]});
        const language = (response.data.optionsList as Array<{id: string; children?: Array<{id: string}>}>)
            .find(({id}) => id === "language");

        expect(language?.children?.map(({id}) => id)).toEqual(["language-fa", "language-en"]);
        response.data.methods.SELECT_OPTION.call({}, {} as Event, {NAME: "set-locale-fa"});
        expect(CoreConfig.Settings.Language.get().code).toBe(CoreLanguage.Locale.FA_IR.code);
        expect(CoreConfig.Settings.DirectionRtl.get()).toBe(true);
    });
});
