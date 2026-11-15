import * as CoreReactive from "@/core_reactive";
import * as CoreObservable from "@/core_observable";
import * as CoreConfig from "@/core_configs";
import * as UtilConst from "@/util_consts";
import * as UtilStyle from "@/util_styles";
import type {IconDefinition} from "../../../module_icons/basic/interface/IIconDefinition";
import type {IconOptions} from "../../../module_icons/basic/interface/IIconOptions";

/** Minimal icon renderer used by text-labelled buttons with on-demand icon definitions. */
export function CreateIcon(
    definition: IconDefinition | CoreObservable.App<IconDefinition>,
    options: IconOptions = {},
): CoreReactive.App {
    const scope = options.scope ?? new CoreObservable.Scope();
    const sizeName = options.size ?? CoreConfig.Settings.SizeName.observable();
    const primaryColor = options.primaryColor ?? UtilStyle.Css_Color(UtilConst.ColorMain.PRIMARY, UtilConst.ColorGrad.GRADE_1);
    const secondaryColor = options.secondaryColor ?? UtilStyle.Css_Color(UtilConst.ColorMain.SECONDARY, UtilConst.ColorGrad.GRADE_1);
    const strokeWidth = options.strokeWidth ?? CoreObservable.App.computed(
        (size: string | number, icon: IconDefinition) => UtilStyle.Css_IconStrokeWidth(size, icon.viewBoxX, icon.viewBoxY),
        [sizeName, definition],
        scope,
    );
    const content = CoreObservable.App.computed(
        (icon: IconDefinition) => icon.render({
            sizeName,
            primaryColor,
            secondaryColor,
            strokeWidth,
            variant: "default",
            scope,
        } as any),
        [definition, sizeName, primaryColor, secondaryColor, strokeWidth],
        scope,
    );

    return CoreReactive.App.svg({
        attrs: {
            xmlns: "http://www.w3.org/2000/svg",
            role: "img",
            fill: "none",
        },
        attrsBind: {
            "aria-label": CoreObservable.App.computed((icon: IconDefinition) => icon.ariaLabel ?? "", [definition], scope),
            viewBox: CoreObservable.App.computed((icon: IconDefinition) => `0 0 ${icon.viewBoxX} ${icon.viewBoxY}`, [definition], scope),
            width: CoreObservable.App.computed((size: string | number) => UtilStyle.Css_IconSize(size), [sizeName], scope),
            height: CoreObservable.App.computed((size: string | number) => UtilStyle.Css_IconSize(size), [sizeName], scope),
        },
        styles: {outline: "none"},
        children: content,
    });
}
