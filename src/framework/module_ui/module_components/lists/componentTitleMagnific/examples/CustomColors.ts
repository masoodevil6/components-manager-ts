import {ComponentExample} from "@/core_components";
import * as UiCategory from "@/ui_categories";
import * as UiIcons from "@/ui_icons";
import * as UtilStyle from "@/util_styles";
import * as UtilConst from "@/util_consts";
import {Keys} from "../../../../module_categories/languages";

export const CustomColorsExample: ComponentExample = {
    id: "title_magnific_custom_colors",
    name: Keys.category.components.titleMagnific.examples.customColors.name,
    description: Keys.category.components.titleMagnific.examples.customColors.description,
    render: (): HTMLElement => UiCategory.UI.Contents.Titles.TitleMagnific({
        prop_title: "Lorem Ipsum Dolor",
        prop_icon: UiIcons.Src.Site.Definition,
        prop_logoBackgroundColor: UtilStyle.Css_Color(UtilConst.ColorMain.PRIMARY, UtilConst.ColorGrad.GRADE_2),
        prop_titleBackgroundColor: UtilStyle.Css_Color(UtilConst.ColorMain.SHAN, UtilConst.ColorGrad.GRADE_2),
        prop_iconColor: UtilStyle.Css_Color(UtilConst.ColorMain.SHAN, UtilConst.ColorGrad.GRADE_1),
        prop_titleColor: UtilStyle.Css_Color(UtilConst.ColorMain.PRIMARY, UtilConst.ColorGrad.GRADE_1),
    }).getElement() as HTMLElement,
};
