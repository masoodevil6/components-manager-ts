import * as UICategories from "@/ui_categories";
import {Keys} from "../../../../../languages";
import {TitleMagnific} from "../../titleMagnific";

export const Definition: UICategories.TCategoryComponentDefinition = {
    id: "titles",
    name: Keys.category.components.contents.titles.name,
    description: Keys.category.components.contents.titles.description,
    components: [TitleMagnific] as NonNullable<UICategories.TCategoryComponentDefinition["components"]>,
};
