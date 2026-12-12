import * as UICategories from "@/ui_categories";
import {Keys} from "../../../../../languages";
import {TitleMagnific} from "../../titleMagnific";
import {TitleBar} from "../../titleBar";

export const Definition: UICategories.TCategoryComponentDefinition = {
    id: "titles",
    name: Keys.category.components.contents.titles.name,
    description: Keys.category.components.contents.titles.description,
    components: [TitleMagnific, TitleBar] as NonNullable<UICategories.TCategoryComponentDefinition["components"]>,
};
