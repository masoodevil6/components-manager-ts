import {describe, expect, it} from "vitest";
import {createLazyIconLoader} from "../../src/framework/module_ui/module_icons/lazy/createLazyIconLoader";
import {Framework, lazyIconManifest} from "../../src/consumer/icons/framework";
import {loadLazyIcon} from "../../src/consumer/icons";

describe("lazy icon Framework API", () => {
    it("publishes the generated icon subpaths and lightweight metadata", () => {
        expect(lazyIconManifest.publicSubpathCount).toBe(128);
        expect(new Set(lazyIconManifest.icons.map(({slug}) => slug)).size).toBe(128);
        expect(lazyIconManifest.iconDefinitionCount).toBe(139);
        expect(Framework.Icons.FileApplication.info).toEqual({
            id: "fileApplication",
            name: "FileApplication",
            slug: "fileApplication",
            exportPath: "component-manager/icons/fileApplication",
            categoryPath: ["FileApplication"],
        });
        expect(Object.isFrozen(Framework.Icons.FileApplication)).toBe(true);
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
