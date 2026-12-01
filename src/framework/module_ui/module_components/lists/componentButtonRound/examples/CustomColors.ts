import {ComponentExample} from "@/core_components";
import * as UiCategory from "@/ui_categories";
import * as UiIcons from "@/ui_icons";
import * as UtilConst from "@/util_consts";
import * as UtilStyle from "@/util_styles";
import {Keys} from "../../../../module_categories/languages";

export const CustomColorsExample: ComponentExample = {
    id: "button_round_custom_colors",
    name: Keys.category.components.buttonRound.examples.customColors.name,
    description: Keys.category.components.buttonRound.examples.customColors.description,
    render: (): HTMLElement => UiCategory.UI.Fetch.Inputs.V1.ButtonRound({
        prop_btnTitle: "Open site",
        prop_btnIcon: UiIcons.Src.Site.Definition,
        prop_btnIconBackgroundColor: UtilStyle.Css_Color(UtilConst.ColorMain.SECONDARY, UtilConst.ColorGrad.GRADE_1),
        prop_btnIconBackgroundColor_hover: UtilStyle.Css_Color(UtilConst.ColorMain.SECONDARY, UtilConst.ColorGrad.GRADE_3),
        prop_btnIconBorderColor: UtilStyle.Css_Color(UtilConst.ColorMain.SECONDARY, UtilConst.ColorGrad.GRADE_2),
        prop_btnIconBorderColor_hover: UtilStyle.Css_Color(UtilConst.ColorMain.SECONDARY, UtilConst.ColorGrad.GRADE_5),
        prop_btnIconColor: UtilStyle.Css_Color(UtilConst.ColorMain.SHAN, UtilConst.ColorGrad.GRADE_1),
        prop_btnTitleColor: UtilStyle.Css_Color(UtilConst.ColorMain.SECONDARY, UtilConst.ColorGrad.GRADE_5),
        prop_btnTitleColor_hover: UtilStyle.Css_Color(UtilConst.ColorMain.PRIMARY, UtilConst.ColorGrad.GRADE_1),
    }).getElement() as HTMLElement,
};
