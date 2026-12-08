import * as UiIcons from "@/ui_icons";
import {TCategoryIconDefinition} from "../../../basic/types/TCategoryIconDefinition";
import {TCategoryIconTotality} from "../../../basic/types/TCategoryIconTotality";
import {CreateCategoryIcon} from "../../../basic/methods";
import {Keys} from "../../../languages";

export const MenuHamburger: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.MenuHamburger.Definition);
export const MenuSidebar: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.MenuSidebar.Definition);
export const MenuFloat: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.MenuFloat.Definition);
export const MenuNested: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.MenuNested.Definition);
export const MenuLanguage: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.MenuLanguage.Definition);
export const MenuLogout: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.MenuLogout.Definition);
export const MenuUpload: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.MenuUpload.Definition);
export const MenuDownload: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.MenuDownload.Definition);

export const Definition: TCategoryIconDefinition = {
    id: "MenuIcons",
    name: Keys.category.icons.menuIcons.name,
    description: Keys.category.icons.menuIcons.description,
    icons: [MenuHamburger, MenuSidebar, MenuFloat, MenuNested, MenuLanguage, MenuLogout, MenuUpload, MenuDownload],
};
