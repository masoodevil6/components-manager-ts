import * as UtilConsts from "@/util_consts";
import * as UtilStyles from "@/util_styles";
import {STANDARD_STYLE_PROPERTIES} from "@/util_options_std/group/StandardStyleProperties";

const LAYOUT_ONLY_PROPERTIES = new Set(["min-height", "display", "align-items"]);

export const CSS_STYLE_PROPERTIES = Object.freeze(
    STANDARD_STYLE_PROPERTIES.filter((property) => !LAYOUT_ONLY_PROPERTIES.has(property)),
);

export const CSS_STYLE_PROPERTY_SET = new Set<string>(CSS_STYLE_PROPERTIES);
export const MARGIN_STYLE_PROPERTIES = new Set([
    "margin-top",
    "margin-right",
    "margin-bottom",
    "margin-left",
]);
export const PADDING_STYLE_PROPERTIES = new Set([
    "padding-top",
    "padding-right",
    "padding-bottom",
    "padding-left",
]);

const BORDER_RADIUS_STYLE_PROPERTIES = new Set([
    "border-top-left-radius",
    "border-top-right-radius",
    "border-bottom-right-radius",
    "border-bottom-left-radius",
]);
const SIZE_VALUES = new Set<string>(Object.values(UtilConsts.Sizes));

function toStyleProperty(property: string): string {
    return property.replace(/-([a-z])/g, (_match, letter: string) => letter.toUpperCase());
}

function cssDimensionValue(
    value: unknown,
    preset: (size: UtilConsts.Sizes) => string,
    defaultValue: string,
): string | null {
    if (value == null || value === "") return null;
    if (value === UtilConsts.Sizes.DEFAULT) return defaultValue;
    if (typeof value === "number") return UtilStyles.Css_SizeUnit(value, UtilConsts.Units.PEXEL);
    if (typeof value === "string" && SIZE_VALUES.has(value)) return preset(value as UtilConsts.Sizes);
    return String(value);
}

/** Convert standardized style editor values without importing its editor components. */
export function createCssStyles(values: Record<string, any> | null | undefined): Record<string, string> {
    const styles: Record<string, string> = {};
    for (const [property, value] of Object.entries(values ?? {})) {
        if (!CSS_STYLE_PROPERTY_SET.has(property) || value == null || value === "") continue;

        let cssValue: string | null = null;
        if (MARGIN_STYLE_PROPERTIES.has(property)) {
            cssValue = cssDimensionValue(value, UtilStyles.Css_Margin, "0px");
        } else if (PADDING_STYLE_PROPERTIES.has(property)) {
            cssValue = cssDimensionValue(value, UtilStyles.Css_Padding, "0px");
        } else if (BORDER_RADIUS_STYLE_PROPERTIES.has(property)) {
            cssValue = cssDimensionValue(value, UtilStyles.Css_BorderRadius, "0px");
        } else if (property === "height" || property === "width") {
            cssValue = cssDimensionValue(value, UtilStyles.Css_Height, "auto");
        } else if (property === "font-size") {
            cssValue = cssDimensionValue(value, UtilStyles.Css_FontSize, "inherit");
        } else if (property === "line-height") {
            cssValue = cssDimensionValue(value, UtilStyles.Css_Height, "normal");
        } else {
            cssValue = String(value);
        }

        if (cssValue != null && cssValue !== "") styles[toStyleProperty(property)] = cssValue;
    }
    return styles;
}

/** Render margin values on the wrapper while leaving other component styles intact. */
export function createMarginCssStyles(values: Record<string, any> | null | undefined): Record<string, string> {
    const styles: Record<string, string> = {};
    for (const property of MARGIN_STYLE_PROPERTIES) {
        const styleName = toStyleProperty(property);
        styles[styleName] = createCssStyles({[property]: values?.[property]})[styleName] ?? "";
    }
    return styles;
}
