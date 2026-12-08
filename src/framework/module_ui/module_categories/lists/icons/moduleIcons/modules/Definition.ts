import * as UiIcons from "@/ui_icons";
import {TCategoryIconDefinition} from "../../../../basic/types/TCategoryIconDefinition";
import {TCategoryIconTotality} from "../../../../basic/types/TCategoryIconTotality";
import {CreateCategoryIcon} from "../../../../basic/methods";
import {Keys} from "../../../../languages";

export const PanelTableDiagram: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelTableDiagram.Definition);
export const PanelDatabaseCreate: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelDatabaseCreate.Definition);
export const PanelUsers: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelUsers.Definition);
export const PanelUserPosts: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelUserPosts.Definition);
export const PanelUserLogins: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelUserLogins.Definition);
export const PanelSettingLogin: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelSettingLogin.Definition);
export const PanelSettingStructure: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelSettingStructure.Definition);
export const PanelSettingLanguage: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelSettingLanguage.Definition);
export const PanelDebugLog: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelDebugLog.Definition);
export const PanelProjects: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelProjects.Definition);
export const PanelHome: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelHome.Definition);
export const PanelProjectManagers: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelProjectManagers.Definition);
export const PanelHierarchies: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelHierarchies.Definition);
export const PanelCategories: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelCategories.Definition);
export const PanelFileManager: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelFileManager.Definition);
export const PanelMusicSinger: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelMusicSinger.Definition);
export const PanelMusicMusic: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelMusicMusic.Definition);
export const PanelSitesModule: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelSitesModule.Definition);
export const PanelSeoSiteMapModule: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelSeoSiteMapModule.Definition);
export const PanelSeoSiteSeoModule: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelSeoSiteSeoModule.Definition);
export const PanelDocumentSiteUrlModule: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.PanelDocumentSiteUrlModule.Definition);
export const Site: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.Site.Definition);

export const Definition: TCategoryIconDefinition = {
    id: "ModuleIconModules",
    name: Keys.category.icons.moduleIconModules.name,
    description: Keys.category.icons.moduleIconModules.description,
    icons: [
        PanelTableDiagram,
        PanelDatabaseCreate,
        PanelUsers,
        PanelUserPosts,
        PanelUserLogins,
        PanelSettingLogin,
        PanelSettingStructure,
        PanelSettingLanguage,
        PanelDebugLog,
        PanelProjects,
        PanelHome,
        PanelProjectManagers,
        PanelHierarchies,
        PanelCategories,
        PanelFileManager,
        PanelMusicSinger,
        PanelMusicMusic,
        Site,
        PanelSitesModule,
        PanelSeoSiteMapModule,
        PanelSeoSiteSeoModule,
        PanelDocumentSiteUrlModule,
    ],
};
