import type {TCategoryComponentDefinition} from "@/ui_categories";
import {Keys} from "../../../../../languages/keys/components/selectionCard";
import {SelectionCard} from "../../selectionCard";

export const Definition: TCategoryComponentDefinition = {
    id: "selectionCards",
    name: Keys.categoryName,
    description: Keys.categoryDescription,
    components: [SelectionCard],
};
