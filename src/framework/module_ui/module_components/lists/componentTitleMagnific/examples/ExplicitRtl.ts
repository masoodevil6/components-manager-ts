import {ComponentExample} from "@/core_components";
import * as UiCategory from "@/ui_categories";
import * as UiIcons from "@/ui_icons";
import {Keys} from "../../../../module_categories/languages";
import {TitleMagnificDirection} from "../Props";

export const ExplicitRtlExample: ComponentExample = {
    id: "title_magnific_explicit_rtl",
    name: Keys.category.components.titleMagnific.examples.explicitRtl.name,
    description: Keys.category.components.titleMagnific.examples.explicitRtl.description,
    render: (): HTMLElement => UiCategory.UI.Contents.Titles.TitleMagnific({
        prop_title: "عنوان نمونه",
        prop_icon: UiIcons.Src.Site.Definition,
        prop_direction: TitleMagnificDirection.RTL,
    }).getElement() as HTMLElement,
};
