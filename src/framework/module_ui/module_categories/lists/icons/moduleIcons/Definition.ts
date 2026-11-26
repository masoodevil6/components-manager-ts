import * as UiIcons from "@/ui_icons";
import {TCategoryIconDefinition} from "../../../basic/types/TCategoryIconDefinition";
import {TCategoryIconTotality} from "../../../basic/types/TCategoryIconTotality";
import {CreateCategoryIcon} from "../../../basic/methods";
import {Keys} from "../../../languages";

export const Site: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.Site.Definition);
export const InsideError: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.InsideError.Definition);

export const Definition: TCategoryIconDefinition = {
    id: "ModuleIcons",
    name: Keys.category.icons.moduleIcons.name,
    description: Keys.category.icons.moduleIcons.description,
    icons: [Site, InsideError],
};
