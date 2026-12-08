import {describe, expect, it} from "vitest";
import {createLazyIconLoader} from "../../src/framework/module_ui/module_icons/lazy/createLazyIconLoader";
import {Framework, lazyIconManifest} from "../../src/consumer/icons/framework";
import {loadLazyIcon} from "../../src/consumer/icons";
import * as UiCategories from "../../src/framework/module_ui/module_categories";

describe("lazy icon Framework API", () => {
    it("publishes the generated icon subpaths and lightweight metadata", () => {
        expect(lazyIconManifest.publicSubpathCount).toBe(213);
        expect(new Set(lazyIconManifest.icons.map(({slug}) => slug)).size).toBe(213);
        expect(lazyIconManifest.iconDefinitionCount).toBe(224);
        expect(Framework.Icons.FileApplication.info).toEqual({
            id: "fileApplication",
            name: "FileApplication",
            slug: "fileApplication",
            exportPath: "component-manager/icons/fileApplication",
            categoryPath: ["FileApplication"],
        });
        expect(Object.isFrozen(Framework.Icons.FileApplication)).toBe(true);
        expect(UiCategories.Icons.ModuleIcons.Definition.id).toBe("ModuleIcons");
        expect(UiCategories.Icons.ModuleIcons.Definition.children).toHaveLength(2);
        expect(UiCategories.Icons.ModuleIcons.Groups.Definition.icons).toHaveLength(45);
        expect(UiCategories.Icons.ModuleIcons.Modules.Definition.icons).toHaveLength(22);
        expect("Src" in Framework.Icons).toBe(false);
        expect("BySlug" in Framework.Icons).toBe(false);
    });

    it("loads only on request and shares concurrent requests across aliases", async () => {
        const direct = Framework.Icons.FileApplication.load();
        const repeated = Framework.Icons.FileApplication.load();

        expect(repeated).toBe(direct);

        const definition = await direct;
        expect(definition.viewBoxX).toBeGreaterThan(0);
        expect(typeof definition.render).toBe("function");
        expect(definition.ariaLabel).toBe("File Application");
    });

    it("exposes upload and download icons in Menu Icons and the lazy facade", async () => {
        const [upload, download] = await Promise.all([Framework.Icons.MenuUpload.load(), Framework.Icons.MenuDownload.load()]);
        expect(upload.ariaLabel).toBe("Menu Upload");
        expect(download.ariaLabel).toBe("Menu Download");
        expect(upload.viewBoxX).toBe(24);
        expect(download.viewBoxY).toBe(24);
        expect(UiCategories.Icons.Menus.Definition.icons).toContain(UiCategories.Icons.Menus.MenuUpload);
        expect(UiCategories.Icons.Menus.Definition.icons).toContain(UiCategories.Icons.Menus.MenuDownload);
    });

    it("keeps programming-language icon leaves independent and shared by aliases", () => {
        const nested = Framework.Icons.ProgrammingLanguage.Html.load();
        const namedAlias = Framework.Icons.MarkupHtml.load();

        expect(namedAlias).toBe(nested);
    });

    it("exposes icons omitted from the source barrel as direct named leaves", () => {
        expect(Framework.Icons.WebCode503.info.slug).toBe("webCode503");
    });

    it("loads FileSearch through its only named path", async () => {
        const icon = Framework.Icons.FileSearch;
        expect(icon.info.categoryPath).toEqual(["FileSearch"]);
        const definition = await icon.load();
        expect(typeof definition.render).toBe("function");
    });

    it("exposes the Site icon in the module icon category", async () => {
        const icon = await Framework.Icons.Site.load();

        expect(icon.ariaLabel).toBe("Site");
        expect(icon.viewBoxX).toBe(24);
        expect(icon.viewBoxY).toBe(24);
        expect(typeof icon.render).toBe("function");
        expect(UiCategories.Icons.ModuleIcons.Modules.Site)
            .toBe(UiCategories.Icons.ModuleIcons.Site);
        expect(UiCategories.Icons.ModuleIcons.Modules.Definition.icons)
            .toContain(UiCategories.Icons.ModuleIcons.Site);
        expect(lazyIconManifest.icons.find(({slug}) => slug === "site")?.frameworkPaths)
            .toEqual(["Framework.Icons.Site"]);
    });

    it("exposes Diagram Relations group and module icons through the public facade", async () => {
        const groupNames = [
            "PanelDatabaseModuleGroup", "PanelUserModuleGroup", "PanelSettingModuleGroup",
            "PanelDebugModuleGroup", "PanelProjectModuleGroup", "PanelHierarchyModuleGroup",
            "PanelCategoryModuleGroup", "PanelFileManagerModuleGroup", "PanelMusicModuleGroup",
            "PanelSiteModuleGroup", "PanelSitesModuleGroup", "PanelSeoGroup", "PanelDocumentModuleGroup",
        ] as const;
        const moduleNames = [
            "PanelTableDiagram", "PanelDatabaseCreate", "PanelUsers", "PanelUserPosts",
            "PanelUserLogins", "PanelSettingLogin", "PanelSettingStructure", "PanelSettingLanguage",
            "PanelDebugLog", "PanelProjects", "PanelHome", "PanelProjectManagers", "PanelHierarchies",
            "PanelCategories", "PanelFileManager", "PanelMusicSinger", "PanelMusicMusic",
            "PanelSitesModule", "PanelSeoSiteMapModule", "PanelSeoSiteSeoModule", "PanelDocumentSiteUrlModule",
        ] as const;

        for (const name of [...groupNames, ...moduleNames]) {
            const icon = Framework.Icons[name];
            const definition = await icon.load();
            expect(definition.viewBoxX).toBe(24);
            expect(definition.viewBoxY).toBe(24);
            expect(typeof definition.render).toBe("function");
            expect(lazyIconManifest.icons.find(({slug}) => slug === icon.info.slug)?.frameworkPaths)
                .toEqual([`Framework.Icons.${name}`]);
        }

        expect(UiCategories.Icons.ModuleIcons.Groups.Definition.icons)
            .toEqual(expect.arrayContaining(groupNames.map((name) => UiCategories.Icons.ModuleIcons.Groups[name])));
        expect(UiCategories.Icons.ModuleIcons.Modules.Definition.icons)
            .toHaveLength(moduleNames.length + 1);
    });

    it("places InsideError in Error Code Icons instead of Module Icons", () => {
        expect(UiCategories.Icons.WebCode.Definition.icons)
            .toContain(UiCategories.Icons.WebCode.InsideError);
        expect(UiCategories.Icons.ModuleIcons.Modules.Definition.icons)
            .not.toContain(UiCategories.Icons.WebCode.InsideError);
    });

    it("exposes menu icons including language selection in Menu Icons", async () => {
        const menuCategory = UiCategories.Icons.Menus.Definition;
        expect(menuCategory.id).toBe("MenuIcons");
        expect(menuCategory.icons).toEqual([
            UiCategories.Icons.Menus.MenuHamburger,
            UiCategories.Icons.Menus.MenuSidebar,
            UiCategories.Icons.Menus.MenuFloat,
            UiCategories.Icons.Menus.MenuNested,
            UiCategories.Icons.Menus.MenuLanguage,
            UiCategories.Icons.Menus.MenuLogout,
            UiCategories.Icons.Menus.MenuUpload,
            UiCategories.Icons.Menus.MenuDownload,
        ]);

        const [hamburger, sidebar, floating, nested, language, logout] = await Promise.all([
            Framework.Icons.MenuHamburger.load(),
            Framework.Icons.MenuSidebar.load(),
            Framework.Icons.MenuFloat.load(),
            Framework.Icons.MenuNested.load(),
            Framework.Icons.MenuLanguage.load(),
            Framework.Icons.MenuLogout.load(),
        ]);
        expect(typeof hamburger.render).toBe("function");
        expect(typeof sidebar.render).toBe("function");
        expect(typeof floating.render).toBe("function");
        expect(typeof nested.render).toBe("function");
        expect(typeof language.render).toBe("function");
        expect(typeof logout.render).toBe("function");
        expect(lazyIconManifest.icons.find(({slug}) => slug === "menuHamburger")?.frameworkPaths)
            .toEqual(["Framework.Icons.MenuHamburger"]);
        expect(lazyIconManifest.icons.find(({slug}) => slug === "menuSidebar")?.frameworkPaths)
            .toEqual(["Framework.Icons.MenuSidebar"]);
        expect(lazyIconManifest.icons.find(({slug}) => slug === "menuFloat")?.frameworkPaths)
            .toEqual(["Framework.Icons.MenuFloat"]);
        expect(lazyIconManifest.icons.find(({slug}) => slug === "menuNested")?.frameworkPaths)
            .toEqual(["Framework.Icons.MenuNested"]);
        expect(lazyIconManifest.icons.find(({slug}) => slug === "menuLanguage")?.frameworkPaths)
            .toEqual(["Framework.Icons.MenuLanguage"]);
        expect(lazyIconManifest.icons.find(({slug}) => slug === "menuLogout")?.frameworkPaths)
            .toEqual(["Framework.Icons.MenuLogout"]);
    });

    it("exposes common language icons in the Language Icons category", async () => {
        const languageCategory = UiCategories.Icons.LanguageIcons.Definition;
        const icons = [
            ["languagePersian", Framework.Icons.LanguagePersian],
            ["languageEnglish", Framework.Icons.LanguageEnglish],
            ["languageArabic", Framework.Icons.LanguageArabic],
            ["languageSpanish", Framework.Icons.LanguageSpanish],
            ["languageFrench", Framework.Icons.LanguageFrench],
            ["languageChinese", Framework.Icons.LanguageChinese],
        ] as const;

        expect(languageCategory.id).toBe("LanguageIcons");
        expect(languageCategory.icons).toEqual([
            UiCategories.Icons.LanguageIcons.Persian,
            UiCategories.Icons.LanguageIcons.English,
            UiCategories.Icons.LanguageIcons.Arabic,
            UiCategories.Icons.LanguageIcons.Spanish,
            UiCategories.Icons.LanguageIcons.French,
            UiCategories.Icons.LanguageIcons.Chinese,
        ]);

        const definitions = await Promise.all(icons.map(([, icon]) => icon.load()));
        definitions.forEach((definition) => {
            expect(definition.viewBoxX).toBe(24);
            expect(definition.viewBoxY).toBe(24);
            expect(typeof definition.render).toBe("function");
        });
        icons.forEach(([slug, icon]) => {
            expect(lazyIconManifest.icons.find((entry) => entry.slug === slug)?.frameworkPaths)
                .toEqual([`Framework.Icons.${icon.info.name}`]);
        });
    });

    it("rejects unknown runtime keys and permits a retry after a failed load", async () => {
        await expect(loadLazyIcon("not-an-icon" as never)).rejects.toThrow("Unknown icon: not-an-icon");

        let attempts = 0;
        const load = createLazyIconLoader({retryable: async () => {
            attempts += 1;
            if (attempts === 1) throw new Error("temporary icon load failure");
            return "loaded";
        }});

        await expect(load("retryable")).rejects.toThrow("temporary icon load failure");
        await expect(load("retryable")).resolves.toBe("loaded");
        expect(attempts).toBe(2);
    });
});
