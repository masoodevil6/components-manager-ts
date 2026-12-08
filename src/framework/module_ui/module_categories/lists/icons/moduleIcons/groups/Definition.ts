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
export const PanelDatabaseModule: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelDatabaseModule.Definition);
export const PanelTable: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelTable.Definition);
export const PanelTableColumn: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelTableColumn.Definition);
export const PanelTableColumnRelation: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelTableColumnRelation.Definition);
export const PanelTableColumnValue: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelTableColumnValue.Definition);
export const PanelUserStatus: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelUserStatus.Definition);
export const PanelUserRemote: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelUserRemote.Definition);
export const PanelUserPost: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelUserPost.Definition);
export const PanelUserPostUser: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelUserPostUser.Definition);
export const PanelUserLoginHistory: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelUserLoginHistory.Definition);
export const PanelUserLoginRemote: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelUserLoginRemote.Definition);
export const PanelSettingLoginRule: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelSettingLoginRule.Definition);
export const PanelSettingLoginPriority: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelSettingLoginPriority.Definition);
export const PanelSettingModules: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelSettingModules.Definition);
export const PanelSettingCustomForm: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelSettingCustomForm.Definition);
export const PanelSettingLanguageKeys: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelSettingLanguageKeys.Definition);
export const PanelDebugLogList: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelDebugLogList.Definition);
export const PanelProjectModule: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelProjectModule.Definition);
export const PanelProjectUser: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelProjectUser.Definition);
export const PanelProjectModules: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelProjectModules.Definition);
export const PanelProjectManagerLog: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelProjectManagerLog.Definition);
export const PanelHierarchy: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelHierarchy.Definition);
export const PanelHierarchyUser: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelHierarchyUser.Definition);
export const PanelHierarchyPassword: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelHierarchyPassword.Definition);
export const PanelHierarchyModules: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelHierarchyModules.Definition);
export const PanelCategory: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelCategory.Definition);
export const PanelFileUser: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelFileUser.Definition);
export const PanelMusicSingerPage: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelMusicSingerPage.Definition);
export const PanelMusicMusicPage: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelMusicMusicPage.Definition);
export const PanelSiteUrlPattern: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelSiteUrlPattern.Definition);
export const PanelSiteRelease: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelSiteRelease.Definition);
export const PanelSiteUrl: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelSiteUrl.Definition);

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
        PanelDatabaseModule,
        PanelTable,
        PanelTableColumn,
        PanelTableColumnRelation,
        PanelTableColumnValue,
        PanelUserStatus,
        PanelUserRemote,
        PanelUserPost,
        PanelUserPostUser,
        PanelUserLoginHistory,
        PanelUserLoginRemote,
        PanelSettingLoginRule,
        PanelSettingLoginPriority,
        PanelSettingModules,
        PanelSettingCustomForm,
        PanelSettingLanguageKeys,
        PanelDebugLogList,
        PanelProjectModule,
        PanelProjectUser,
        PanelProjectModules,
        PanelProjectManagerLog,
        PanelHierarchy,
        PanelHierarchyUser,
        PanelHierarchyPassword,
        PanelHierarchyModules,
        PanelCategory,
        PanelFileUser,
        PanelMusicSingerPage,
        PanelMusicMusicPage,
        PanelSiteUrlPattern,
        PanelSiteRelease,
        PanelSiteUrl,
    ],
};
