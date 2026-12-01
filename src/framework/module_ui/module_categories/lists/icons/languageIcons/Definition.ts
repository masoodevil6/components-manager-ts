import * as UiIcons from "@/ui_icons";
import {TCategoryIconDefinition} from "../../../basic/types/TCategoryIconDefinition";
import {TCategoryIconTotality} from "../../../basic/types/TCategoryIconTotality";
import {CreateCategoryIcon} from "../../../basic/methods";
import {Keys} from "../../../languages";

export const Persian: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.LanguagePersian.Definition);
export const English: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.LanguageEnglish.Definition);
export const Arabic: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.LanguageArabic.Definition);
export const Spanish: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.LanguageSpanish.Definition);
export const French: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.LanguageFrench.Definition);
export const Chinese: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.LanguageChinese.Definition);

export const Definition: TCategoryIconDefinition = {
    id: "LanguageIcons",
    name: Keys.category.icons.languageIcons.name,
    description: Keys.category.icons.languageIcons.description,
    icons: [Persian, English, Arabic, Spanish, French, Chinese],
};
