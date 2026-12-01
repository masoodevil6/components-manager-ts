import * as UiIcons from "@/ui_icons";
import {TCategoryIconDefinition} from "../../../../basic/types/TCategoryIconDefinition";
import {TCategoryIconTotality} from "../../../../basic/types/TCategoryIconTotality";
import {CreateCategoryIcon} from "../../../../basic/methods";
import {Keys} from "../../../../languages";

export const PanelDatabaseModuleGroup: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelDatabaseModuleGroup.Definition);
export const PanelUserModuleGroup: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelUserModuleGroup.Definition);
export const PanelSettingModuleGroup: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelSettingModuleGroup.Definition);
export const PanelDebugModuleGroup: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelDebugModuleGroup.Definition);
export const PanelProjectModuleGroup: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelProjectModuleGroup.Definition);
export const PanelHierarchyModuleGroup: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelHierarchyModuleGroup.Definition);
export const PanelCategoryModuleGroup: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelCategoryModuleGroup.Definition);
export const PanelFileManagerModuleGroup: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelFileManagerModuleGroup.Definition);
export const PanelMusicModuleGroup: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelMusicModuleGroup.Definition);
export const PanelSiteModuleGroup: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelSiteModuleGroup.Definition);
export const PanelSitesModuleGroup: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelSitesModuleGroup.Definition);
export const PanelSeoGroup: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelSeoGroup.Definition);
export const PanelDocumentModuleGroup: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelDocumentModuleGroup.Definition);

export const Definition: TCategoryIconDefinition = {
    id: "ModuleIconGroups",
    name: Keys.category.icons.moduleIconGroups.name,
    description: Keys.category.icons.moduleIconGroups.description,
    icons: [
        PanelDatabaseModuleGroup,
        PanelUserModuleGroup,
        PanelSettingModuleGroup,
        PanelDebugModuleGroup,
        PanelProjectModuleGroup,
        PanelHierarchyModuleGroup,
        PanelCategoryModuleGroup,
        PanelFileManagerModuleGroup,
        PanelMusicModuleGroup,
        PanelSiteModuleGroup,
        PanelSitesModuleGroup,
        PanelSeoGroup,
        PanelDocumentModuleGroup,
    ],
};
