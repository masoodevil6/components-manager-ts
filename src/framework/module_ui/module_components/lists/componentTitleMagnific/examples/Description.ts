import {ComponentExample} from "@/core_components";
import * as UiCategory from "@/ui_categories";
import * as UiIcons from "@/ui_icons";
import * as UtilStyle from "@/util_styles";
import * as UtilConst from "@/util_consts";
import {Keys} from "../../../../module_categories/languages";

export const DescriptionExample: ComponentExample = {
    id: "title_magnific_description",
    name: Keys.category.components.titleMagnific.examples.description.name,
    description: Keys.category.components.titleMagnific.examples.description.description,
    render: (): HTMLElement => UiCategory.UI.Contents.Titles.TitleMagnific({
        prop_title: "Lorem Ipsum Dolor",
        prop_icon: UiIcons.Src.Site.Definition,
        prop_description: "A short description displayed in a matching angled panel.",
        prop_descriptionWidth: UtilStyle.Css_SizeUnit(50, UtilConst.Units.PERCENT),
        prop_svgAngle: UtilStyle.Css_SizeUnit(18, UtilConst.Units.DEGREE),
        prop_descriptionBackgroundColor: UtilStyle.Css_Color(UtilConst.ColorMain.SECONDARY, UtilConst.ColorGrad.GRADE_1),
        prop_descriptionColor: UtilStyle.Css_Color(UtilConst.ColorMain.SHAN, UtilConst.ColorGrad.GRADE_1),
    }).getElement() as HTMLElement,
};
