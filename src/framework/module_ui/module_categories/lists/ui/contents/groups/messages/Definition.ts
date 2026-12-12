import * as UICategories from "@/ui_categories";
import {Keys} from "../../../../../languages";
import {Messages} from "../../../simples/messages";
import {MessagePosition} from "../../messagePosition";

export const Definition: UICategories.TCategoryComponentDefinition = {
    id: "messages",
    name: Keys.category.components.contents.messages.name,
    description: Keys.category.components.contents.messages.description,
    components: [Messages, MessagePosition] as NonNullable<UICategories.TCategoryComponentDefinition["components"]>,
};
