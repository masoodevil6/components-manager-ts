import * as CoreReactive   from "@/core_reactive";
import * as UtilBrands     from "@/util_brands";
/// ----------------------------------------
import {IconRenderContext} from "./index"

export interface IIconDefinition {

    title:         UtilBrands.TranslationKey;
    description?:  UtilBrands.TranslationKey;
    /** Stable text fallback for assistive technology when a split package cannot resolve the translation key. */
    ariaLabel?:    string;

    viewBoxX:      number;
    viewBoxY:      number;

    render(
        context: IconRenderContext
    ): CoreReactive.App[];

}
