import * as UICategories from "@/ui_categories";
import {Keys} from "../../../../../languages";
import {PageNumber} from "../../pageNumber";
import {PageData} from "../../pageData";

export const Definition: UICategories.TCategoryComponentDefinition = {
    id: "pageInit",
    name: Keys.category.components.contents.pageInit.name,
    description: Keys.category.components.contents.pageInit.description,
    components: [PageNumber, PageData] as NonNullable<UICategories.TCategoryComponentDefinition["components"]>,
};
