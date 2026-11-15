import * as CoreReactive from "@/core_reactive";
import * as CoreObservable from "@/core_observable";
import * as CoreConfig from "@/core_configs";
import * as CoreLanguage from "@/core_languages";
import * as UtilConst from "@/util_consts";
import * as UtilStyle from "@/util_styles";
import {IconVariant} from "../../../module_icons/basic/enums";
import type {IconDefinition} from "../../../module_icons/basic/interface";

export interface InlineIconOptions {
    attrs?: Record<string, any>;
    attrsBind?: Record<string, any>;
    containerStyles?: any;
    structureStyles?: Record<string, any>;
    iconClass?: string[];
    iconClassBind?: any[];
    iconStyles?: any;
    iconTitle?: any;
    preventDefault?: boolean;
    onClick?: (event: Event) => void;
}

export interface InlineIconSvgOptions {
    size?: string | number;
    primaryColor?: string;
    secondaryColor?: string;
}

/** Creates a standard SVG icon from fixed values without loading the general icon factory. */
export function createInlineIconSvg(definition: IconDefinition, options: InlineIconSvgOptions = {}): CoreReactive.App {
    const sizeName = options.size ?? CoreConfig.Settings.SizeName.get();
    const primaryColor = options.primaryColor ?? UtilStyle.Css_Color(UtilConst.ColorMain.PRIMARY, UtilConst.ColorGrad.GRADE_1);
    const secondaryColor = options.secondaryColor ?? UtilStyle.Css_Color(UtilConst.ColorMain.SECONDARY, UtilConst.ColorGrad.GRADE_1);
    const content = definition.render({
        sizeName,
        primaryColor,
        secondaryColor,
        strokeWidth: UtilStyle.Css_IconStrokeWidth(sizeName, definition.viewBoxX, definition.viewBoxY),
        variant: IconVariant.DEFAULT,
    } as any);

    const svgElement = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svgElement.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    svgElement.setAttribute("role", "img");
    svgElement.setAttribute("fill", "none");
    svgElement.setAttribute("aria-label", CoreLanguage.App.translate(definition.title).get() || definition.ariaLabel || "");
    svgElement.setAttribute("viewBox", `0 0 ${definition.viewBoxX} ${definition.viewBoxY}`);
    svgElement.setAttribute("width", UtilStyle.Css_IconSize(sizeName));
    svgElement.setAttribute("height", UtilStyle.Css_IconSize(sizeName));
    svgElement.style.outline = "none";

    for (const child of content) {
        if (child && child.getElement) svgElement.appendChild(child.getElement());
    }

    return CoreReactive.App.svg({existingElement: svgElement});
}

/** Lightweight equivalent of ComponentIcon's standard hosts for internal SVGs. */
export function renderInlineIcon(icon: CoreReactive.App, options: InlineIconOptions = {}): CoreReactive.App {
    const directionRtl = CoreConfig.Settings.DirectionRtl.observable();
    const iconStylesAreObservable = CoreObservable.App.isObservable(options.iconStyles);
    const structureStylesAreObservable = CoreObservable.App.isObservable(options.structureStyles);
    const containerStylesAreObservable = CoreObservable.App.isObservable(options.containerStyles);
    const iconContent = CoreReactive.App.i({
        attrs: {"data-part-name": "part-icon"},
        attrsBind: options.iconTitle === undefined ? undefined : {title: options.iconTitle},
        styles: {
            outline: "none",
            ...(iconStylesAreObservable ? {} : options.iconStyles ?? {}),
        },
        stylesBind: iconStylesAreObservable ? options.iconStyles : undefined,
        className: options.iconClass,
        classBind: options.iconClassBind,
        on: {
            click: (event: Event) => {
                if (options.preventDefault !== false) event.preventDefault();
                options.onClick?.(event);
            },
        },
        children: [icon],
    });
    const iconStructure = CoreReactive.App.component("structure", {
        attrs: {"data-part-name": "part-structure"},
        className: ["show"],
        styles: {
            display: "block",
            width: "100%",
            ...(structureStylesAreObservable ? {} : options.structureStyles ?? {}),
        },
        stylesBind: structureStylesAreObservable ? {prop_structureStyles: options.structureStyles} : undefined,
        children: [iconContent],
    });
    return CoreReactive.App.component("icon", {
        attrs: {...options.attrs},
        attrsBind: options.attrsBind,
        styles: {
            display: "block",
            width: "100%",
            ...(containerStylesAreObservable ? {} : options.containerStyles ?? {}),
        },
        stylesBind: {
            direction: directionRtl.mapBoolean("rtl", "ltr"),
            ...(containerStylesAreObservable ? {styles: options.containerStyles} : {}),
        },
        children: [iconStructure],
    });
}
