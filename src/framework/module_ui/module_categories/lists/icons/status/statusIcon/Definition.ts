import * as UiIcons from "@/ui_icons";
import {TCategoryIconDefinition} from "../../../../basic/types/TCategoryIconDefinition";
import {TCategoryIconTotality} from "../../../../basic/types/TCategoryIconTotality";
import {CreateCategoryIcon} from "../../../../basic/methods";
import {Keys} from "../../../../languages";

export const Checked: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.StatusChecked.Definition);
export const Unchecked: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.StatusUnchecked.Definition);

export const Definition: TCategoryIconDefinition = {
    id: "StatusIcon",
    name: Keys.category.icons.statusIcon.name,
    description: Keys.category.icons.statusIcon.description,
    icons: [Checked, Unchecked],
};
