import {ComponentExample} from "@/core_components";
import * as UiCategory from "@/ui_categories";
import * as UiIcons from "@/ui_icons";
import {Keys} from "../../../../module_categories/languages";

export const DefaultExample: ComponentExample = {
    id: "title_magnific_default",
    name: Keys.category.components.titleMagnific.examples.default.name,
    description: Keys.category.components.titleMagnific.examples.default.description,
    render: (): HTMLElement => UiCategory.UI.Contents.Titles.TitleMagnific({
        prop_title: "Lorem Ipsum Dolor",
        prop_icon: UiIcons.Src.Site.Definition,
    }).getElement() as HTMLElement,
};
