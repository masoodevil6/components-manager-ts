# Groups

این مجموعه نمادهای گروه‌بندی ماژول‌های پنل را فراهم می‌کند.

آیکون‌های صفحه‌های داخلی ماژول‌ها هم در همین زیرگروه ثبت شده‌اند تا مصرف‌کننده بتواند برای دکمهٔ هر صفحه، آیکون مستقل و هماهنگ با بقیهٔ آیکون‌های ماژول داشته باشد. نام export هر ردیف همان نامی است که از `Framework.Icons` قابل بارگذاری است.

این آیکون‌ها زیر دستهٔ `Module Icons` و زیرگروه `Groups` ثبت شده‌اند. هر آیکون هم از facade عمومی قابل بارگذاری است و هم مسیر lazy مستقل دارد.

| شناسهٔ Diagram Relations | Export | مسیر lazy |
|---|---|---|
| _PANEL_DATABASE_MODULE_GROUP | PanelDatabaseModuleGroup | `component-manager/icons/panelDatabaseModuleGroup` |
| _PANEL_USER_MODULE_GROUP | PanelUserModuleGroup | `component-manager/icons/panelUserModuleGroup` |
| _PANEL_SETTING_MODULE_GROUP | PanelSettingModuleGroup | `component-manager/icons/panelSettingModuleGroup` |
| _PANEL_DEBUG_MODULE_GROUP | PanelDebugModuleGroup | `component-manager/icons/panelDebugModuleGroup` |
| _PANEL_PROJECT_MODULE_GROUP | PanelProjectModuleGroup | `component-manager/icons/panelProjectModuleGroup` |
| _PANEL_HIERARCHY_MODULE_GROUP | PanelHierarchyModuleGroup | `component-manager/icons/panelHierarchyModuleGroup` |
| _PANEL_CATEGORY_MODULE_GROUP | PanelCategoryModuleGroup | `component-manager/icons/panelCategoryModuleGroup` |
| _PANEL_FILE_MANAGER_MODULE_GROUP | PanelFileManagerModuleGroup | `component-manager/icons/panelFileManagerModuleGroup` |
| _PANEL_MUSIC_MODULE_GROUP | PanelMusicModuleGroup | `component-manager/icons/panelMusicModuleGroup` |
| _PANEL_SITE_MODULE_GROUP | PanelSiteModuleGroup | `component-manager/icons/panelSiteModuleGroup` |
| _PANEL_SITES_MODULE_GROUP | PanelSitesModuleGroup | `component-manager/icons/panelSitesModuleGroup` |
| _PANEL_SEO_GROUP | PanelSeoGroup | `component-manager/icons/panelSeoGroup` |
| _PANEL_DOCUMENT_GROUP | PanelDocumentModuleGroup | `component-manager/icons/panelDocumentModuleGroup` |
| _PANEL_TABLE_DIAGRAM_ITEM_MODULE | PanelDatabaseModule | `component-manager/icons/panelDatabaseModule` |
| _PANEL_TABLE_DIAGRAM_ITEM_TABLE | PanelTable | `component-manager/icons/panelTable` |
| _PANEL_TABLE_DIAGRAM_ITEM_COLUMN | PanelTableColumn | `component-manager/icons/panelTableColumn` |
| _PANEL_TABLE_DIAGRAM_ITEM_COLUMN_RELATION | PanelTableColumnRelation | `component-manager/icons/panelTableColumnRelation` |
| _PANEL_TABLE_DIAGRAM_ITEM_COLUMN_VALUE | PanelTableColumnValue | `component-manager/icons/panelTableColumnValue` |
| _PANEL_USERS_USER_STATUS | PanelUserStatus | `component-manager/icons/panelUserStatus` |
| _PANEL_USERS_USER_ALLOW_REMOTE | PanelUserRemote | `component-manager/icons/panelUserRemote` |
| _PANEL_USER_POSTS_POST | PanelUserPost | `component-manager/icons/panelUserPost` |
| _PANEL_USER_POSTS_USER | PanelUserPostUser | `component-manager/icons/panelUserPostUser` |
| _PANEL_USER_LOGINS_HISTORY | PanelUserLoginHistory | `component-manager/icons/panelUserLoginHistory` |
| _PANEL_USER_LOGINS_REMOTE | PanelUserLoginRemote | `component-manager/icons/panelUserLoginRemote` |
| _PANEL_SETTING_LOGIN_OPERATION_LOGIN | PanelSettingLoginRule | `component-manager/icons/panelSettingLoginRule` |
| _PANEL_SETTING_LOGIN_PRIORITY_LOGIN | PanelSettingLoginPriority | `component-manager/icons/panelSettingLoginPriority` |
| _PANEL_SETTING_STRUCTURE_MODULES | PanelSettingModules | `component-manager/icons/panelSettingModules` |
| _PANEL_SETTING_STRUCTURE_CUSTOM_FORM | PanelSettingCustomForm | `component-manager/icons/panelSettingCustomForm` |
| _PANEL_SETTING_LANGUAGE_KEYS | PanelSettingLanguageKeys | `component-manager/icons/panelSettingLanguageKeys` |
| _PANEL_DEBUG_LOG_lIST | PanelDebugLogList | `component-manager/icons/panelDebugLogList` |
| _PANEL_PROJECTS_PROJECT | PanelProjectModule | `component-manager/icons/panelProjectModule` |
| _PANEL_PROJECTS_USER | PanelProjectUser | `component-manager/icons/panelProjectUser` |
| _PANEL_PROJECTS_MODULE | PanelProjectModules | `component-manager/icons/panelProjectModules` |
| _PANEL_PROJECT_MANAGERS_OPTION_LOGS | PanelProjectManagerLog | `component-manager/icons/panelProjectManagerLog` |
| _PANEL_HIERARCHIES_HIERARCHY | PanelHierarchy | `component-manager/icons/panelHierarchy` |
| _PANEL_HIERARCHIES_HIERARCHY_USER | PanelHierarchyUser | `component-manager/icons/panelHierarchyUser` |
| _PANEL_HIERARCHIES_HIERARCHY_PASSWORD | PanelHierarchyPassword | `component-manager/icons/panelHierarchyPassword` |
| _PANEL_HIERARCHIES_HIERARCHY_MODULES | PanelHierarchyModules | `component-manager/icons/panelHierarchyModules` |
| _PANEL_CATEGORIES_CATEGORY | PanelCategory | `component-manager/icons/panelCategory` |
| _PANEL_FILE_MANAGER_USER | PanelFileUser | `component-manager/icons/panelFileUser` |
| _PANEL_MUSIC_SINGER_LIST | PanelMusicSingerPage | `component-manager/icons/panelMusicSingerPage` |
| _PANEL_MUSIC_MUSIC_LIST | PanelMusicMusicPage | `component-manager/icons/panelMusicMusicPage` |
| _PANEL_SITE_SITE_URL_PATTERN_LIST | PanelSiteUrlPattern | `component-manager/icons/panelSiteUrlPattern` |
| _PANEL_SITE_SITE_RELEASE_LIST | PanelSiteRelease | `component-manager/icons/panelSiteRelease` |
| _PANEL_SITE_SITE_URL_LIST | PanelSiteUrl | `component-manager/icons/panelSiteUrl` |

## بارگذاری

```ts
import {Framework} from "component-manager/lazy/icons";

const iconDefinition = await Framework.Icons.PanelDatabaseModuleGroup.load();
```

تعریف برگشتی را به prop آیکونی کامپوننتی بدهید که `IconDefinition` را می‌پذیرد. آیکون‌ها از رنگ اصلی و ضخامت stroke تنظیم‌شده برای سیستم استفاده می‌کنند.

- [فهرست آیکون‌ها](../README.md#module-icons)
- [راهنمای lazy loading](../../README.md#lazy-loading)
