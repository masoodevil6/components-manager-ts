import {ComponentExample} from "@/core_components";
import * as UiCategory from "@/ui_categories";
import * as UiIcons from "@/ui_icons";
import * as UtilStyle from "@/util_styles";
import * as UtilConst from "@/util_consts";
import {Keys} from "../../../../module_categories/languages";

export const CustomAngleExample: ComponentExample = {
    id: "title_magnific_custom_angle",
    name: Keys.category.components.titleMagnific.examples.customAngle.name,
    description: Keys.category.components.titleMagnific.examples.customAngle.description,
    render: (): HTMLElement => UiCategory.UI.Contents.Titles.TitleMagnific({
        prop_title: "Lorem Ipsum Dolor",
        prop_icon: UiIcons.Src.Site.Definition,
        prop_svgAngle: UtilStyle.Css_SizeUnit(10, UtilConst.Units.DEGREE),
    }).getElement() as HTMLElement,
};
