// @vitest-environment jsdom
import {afterEach, describe, expect, it, vi} from "vitest";
import "./setup";
import * as CoreConfig from "@/core_configs";
import * as CoreLanguage from "@/core_languages";
import * as CoreObservable from "@/core_observable";
import * as UtilConst from "@/util_consts";
import {Component as ComponentMessages} from "../../src/framework/module_ui/module_components/lists/componentMessages/runtime";
import {MessageTypes} from "../../src/framework/module_ui/module_components/lists/componentMessages/Props";

const mounted: Array<{dispose: () => void}> = [];
let originalLanguage: any;
let originalSize: any;

afterEach(() => {
    mounted.splice(0).forEach((component) => component.dispose());
    if (originalLanguage !== undefined) {
        CoreLanguage.App.setLocale(originalLanguage);
        originalLanguage = undefined;
    }
    if (originalSize !== undefined) {
        CoreConfig.Settings.SizeName.set(originalSize);
        originalSize = undefined;
    }
    document.body.replaceChildren();
    vi.restoreAllMocks();
});

describe("ComponentMessages close icon", () => {
    it("renders string messages that already exist in an observable prop at mount", () => {
        const messages = new CoreObservable.App<string[]>(["The controller request failed."]);
        const component = new ComponentMessages({
            prop_type: MessageTypes.ERROR,
            prop_messages: messages as any,
        } as any);
        mounted.push(component);
        document.body.appendChild(component.getElement());

        const alert = component.getElement().querySelector<HTMLElement>("[role='alert']");
        expect(alert?.textContent).toContain("The controller request failed.");
    });

    it("renders string messages added through an observable prop", () => {
        const messages = new CoreObservable.App<string[]>([]);
        const component = new ComponentMessages({
            prop_type: MessageTypes.ERROR,
            prop_messages: messages as any,
        } as any);
        mounted.push(component);
        document.body.appendChild(component.getElement());

        messages.set(["The controller request failed."]);

        const alert = component.getElement().querySelector<HTMLElement>("[role='alert']");
        expect(alert?.textContent).toContain("The controller request failed.");
    });

    it("keeps the per-message close callback and removes only the selected message", () => {
        vi.spyOn(console, "log").mockImplementation(() => {});
        vi.spyOn(console, "debug").mockImplementation(() => {});
        const onClose = vi.fn();
        const component = new ComponentMessages({
            prop_type: MessageTypes.WARNING,
            prop_messages: [
                {id: "first", text: "First message"},
                {id: "second", text: "Second message"},
            ],
        } as any, {CLOSE_MESSAGE: onClose} as any);
        mounted.push(component);
        document.body.appendChild(component.getElement());

        const alerts = [...component.getElement().querySelectorAll<HTMLElement>("[role='alert']")];
        expect(alerts).toHaveLength(2);
        const firstIcon = alerts[0].querySelector<HTMLElement>("component-icon [data-part-name='part-icon']");
        const firstSvg = alerts[0].querySelector<SVGSVGElement>("svg");
        expect(firstIcon).not.toBeNull();
        expect(firstIcon?.classList.contains("cursor-pointer")).toBe(true);
        expect(firstIcon?.style.position).toBe("absolute");
        expect(firstIcon?.style.top).toBe("5px");
        expect(firstSvg).not.toBeNull();

        const warningSvg = firstSvg?.outerHTML;
        component.set("prop_type", MessageTypes.ERROR);
        expect(alerts[0].querySelector("svg")?.outerHTML).not.toBe(warningSvg);

        originalSize = CoreConfig.Settings.SizeName.get();
        const errorSvg = alerts[0].querySelector<SVGSVGElement>("svg");
        const currentWidth = errorSvg?.getAttribute("width");
        CoreConfig.Settings.SizeName.set(UtilConst.Sizes.L);
        expect(alerts[0].querySelector("svg")?.getAttribute("width")).not.toBe(currentWidth);

        originalLanguage = CoreConfig.Settings.Language.get();
        const svgBeforeLanguageChange = alerts[0].querySelector("svg");
        CoreLanguage.App.setLocale(CoreLanguage.Locale.Fa);
        expect(alerts[0].querySelector("svg")).not.toBe(svgBeforeLanguageChange);

        component.set("prop_iconColor", "rgb(7, 8, 9)");
        component.set("prop_type", MessageTypes.CUSTOM);
        expect(alerts[0].querySelector("svg path")?.getAttribute("stroke")).toBe("rgb(7, 8, 9)");

        firstIcon?.dispatchEvent(new MouseEvent("click", {bubbles: true, cancelable: true}));

        expect(onClose).toHaveBeenCalledTimes(1);
        expect(component.get("prop_messages")).toEqual([{id: "second", text: "Second message"}]);
        expect(component.getElement().querySelectorAll("[role='alert']")).toHaveLength(1);
        expect(component.getElement().querySelector("[role='alert']")?.getAttribute("data-id")).toBe("second");
    });
});
