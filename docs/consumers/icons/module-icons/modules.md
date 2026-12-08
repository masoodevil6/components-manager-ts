# Modules

این مجموعه آیکون‌های ماژول‌های Diagram Relations را با شناسه‌های سازگار مصرف‌کننده فراهم می‌کند.

این آیکون‌ها زیر دستهٔ `Module Icons` و زیرگروه `Modules` ثبت شده‌اند. هر آیکون هم از facade عمومی قابل بارگذاری است و هم مسیر lazy مستقل دارد.

| شناسهٔ Diagram Relations | Export | مسیر lazy |
|---|---|---|
| _PANEL_TABLE_DIAGRAM | PanelTableDiagram | `component-manager/icons/panelTableDiagram` |
| _PANEL_DATABASE_CREATE | PanelDatabaseCreate | `component-manager/icons/panelDatabaseCreate` |
| _PANEL_USERS | PanelUsers | `component-manager/icons/panelUsers` |
| _PANEL_USER_POSTS | PanelUserPosts | `component-manager/icons/panelUserPosts` |
| _PANEL_USER_LOGINS | PanelUserLogins | `component-manager/icons/panelUserLogins` |
| _PANEL_SETTING_LOGIN | PanelSettingLogin | `component-manager/icons/panelSettingLogin` |
| _PANEL_SETTING_STRUCTURE | PanelSettingStructure | `component-manager/icons/panelSettingStructure` |
| _PANEL_SETTING_LANGUAGE | PanelSettingLanguage | `component-manager/icons/panelSettingLanguage` |
| _PANEL_DEBUG_LOG | PanelDebugLog | `component-manager/icons/panelDebugLog` |
| _PANEL_PROJECTS | PanelProjects | `component-manager/icons/panelProjects` |
| _PANEL_HOME | PanelHome | `component-manager/icons/panelHome` |
| _PANEL_PROJECT_MANAGERS | PanelProjectManagers | `component-manager/icons/panelProjectManagers` |
| _PANEL_HIERARCHIES | PanelHierarchies | `component-manager/icons/panelHierarchies` |
| _PANEL_CATEGORIES | PanelCategories | `component-manager/icons/panelCategories` |
| _PANEL_FILE_MANAGER | PanelFileManager | `component-manager/icons/panelFileManager` |
| _PANEL_MUSIC_SINGER | PanelMusicSinger | `component-manager/icons/panelMusicSinger` |
| _PANEL_MUSIC_MUSIC | PanelMusicMusic | `component-manager/icons/panelMusicMusic` |
| _PANEL_SITES_MODULE | PanelSitesModule | `component-manager/icons/panelSitesModule` |
| _PANEL_SEO_SITE_MAP_MODULE | PanelSeoSiteMapModule | `component-manager/icons/panelSeoSiteMapModule` |
| _PANEL_SEO_SITE_SEO_MODULE | PanelSeoSiteSeoModule | `component-manager/icons/panelSeoSiteSeoModule` |
| _PANEL_DOCUMENT_SITE_URL_MODULE | PanelDocumentSiteUrlModule | `component-manager/icons/panelDocumentSiteUrlModule` |

## بارگذاری

```ts
import {Framework} from "component-manager/lazy/icons";

const iconDefinition = await Framework.Icons.PanelTableDiagram.load();
```

تعریف برگشتی را به prop آیکونی کامپوننتی بدهید که `IconDefinition` را می‌پذیرد. آیکون‌ها از رنگ اصلی و ضخامت stroke تنظیم‌شده برای سیستم استفاده می‌کنند.

- [فهرست آیکون‌ها](../README.md#module-icons)
- [راهنمای lazy loading](../../README.md#lazy-loading)
