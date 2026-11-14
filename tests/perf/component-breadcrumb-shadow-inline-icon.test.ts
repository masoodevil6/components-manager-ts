// @vitest-environment jsdom
import {afterEach, describe, expect, it, vi} from "vitest";
import "./setup";
import * as CoreConfig from "@/core_configs";
import * as CoreLanguage from "@/core_languages";
import * as UtilConst from "@/util_consts";
import {ComponentBreadcrumbShadow} from "../../src/framework/module_ui/module_components/lists/componentBreadcrumbShadow/ComponentBreadcrumbShadow";

const mounted: ComponentBreadcrumbShadow[] = [];
let originalLanguage: any;
let originalDirection: any;
let originalSize: any;

afterEach(() => {
    mounted.splice(0).forEach((component) => component.dispose());
    if (originalLanguage !== undefined) {
        CoreLanguage.App.setLocale(originalLanguage);
        originalLanguage = undefined;
    }
    if (originalDirection !== undefined) {
        CoreConfig.Settings.DirectionRtl.set(originalDirection);
        originalDirection = undefined;
    }
    if (originalSize !== undefined) {
        CoreConfig.Settings.SizeName.set(originalSize);
        originalSize = undefined;
    }
    document.body.replaceChildren();
    vi.restoreAllMocks();
});

describe("ComponentBreadcrumbShadow inline back icon", () => {
    it("keeps the standard icon hosts, reactive visibility, and BACK callback", () => {
        vi.spyOn(console, "log").mockImplementation(() => {});
        vi.spyOn(console, "debug").mockImplementation(() => {});
        const onBack = vi.fn();
        originalLanguage = CoreConfig.Settings.Language.get();
        originalDirection = CoreConfig.Settings.DirectionRtl.get();
        originalSize = CoreConfig.Settings.SizeName.get();
        CoreLanguage.App.setLocale(CoreLanguage.Locale.En);
        CoreConfig.Settings.DirectionRtl.set(false);
        const component = new ComponentBreadcrumbShadow({
            prop_hasBtnBack: true,
            prop_pageTitle: "Home",
            prop_backIconPrimaryColor: "rgb(7, 8, 9)",
        } as any, {BACK: onBack} as any);
        mounted.push(component);
        document.body.appendChild(component.getElement());

        const iconHost = component.getElement().querySelector<HTMLElement>("component-icon[data-part-name='part-component']");
        const icon = iconHost?.querySelector<HTMLElement>("i[title]");
        expect(iconHost).not.toBeNull();
        expect(iconHost?.querySelector("[data-part-name='part-structure']")).not.toBeNull();
        expect(iconHost?.querySelector("svg")).not.toBeNull();
        expect(icon?.title).toBeTruthy();
        expect(iconHost?.style.width).not.toBe("");
        expect(icon?.style.width).toBe("100%");
        expect(icon?.style.height).toBe("100%");
        expect(icon?.style.display).toBe("flex");
        expect(icon?.style.alignItems).toBe("center");
        expect(icon?.style.justifyContent).toBe("center");
        expect(icon?.style.cursor).toBe("pointer");
        const svg = iconHost?.querySelector<SVGSVGElement>("svg");
        expect(svg?.querySelector("path")?.getAttribute("d")).toBe("M14 6 L8 12 L14 18 Z");
        expect(svg?.querySelector("path")?.getAttribute("fill")).toBe("rgb(7, 8, 9)");

        CoreConfig.Settings.DirectionRtl.set(true);
        expect(iconHost?.querySelector("svg path")?.getAttribute("d")).toBe("M10 6 L16 12 L10 18 Z");

        const previousWidth = iconHost?.querySelector("svg")?.getAttribute("width");
        CoreConfig.Settings.SizeName.set(UtilConst.Sizes.L);
        expect(iconHost?.querySelector("svg")?.getAttribute("width")).not.toBe(previousWidth);

        const svgBeforeLanguageChange = iconHost?.querySelector("svg");
        CoreLanguage.App.setLocale(CoreLanguage.Locale.Fa);
        expect(iconHost?.querySelector("svg")).not.toBe(svgBeforeLanguageChange);

        icon?.click();
        expect(onBack).toHaveBeenCalledTimes(1);

        component.set("prop_hasBtnBack", false);
        expect(component.getElement().querySelector("component-icon[data-part-name='part-component']")).toBeNull();
    });
});
