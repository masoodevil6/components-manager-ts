# Groups

این مجموعه نمادهای گروه‌بندی ماژول‌های پنل را فراهم می‌کند.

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

## بارگذاری

```ts
import {Framework} from "component-manager/lazy/icons";

const iconDefinition = await Framework.Icons.PanelDatabaseModuleGroup.load();
```

تعریف برگشتی را به prop آیکونی کامپوننتی بدهید که `IconDefinition` را می‌پذیرد. آیکون‌ها از رنگ اصلی و ضخامت stroke تنظیم‌شده برای سیستم استفاده می‌کنند.

- [فهرست آیکون‌ها](../README.md#module-icons)
- [راهنمای lazy loading](../../README.md#lazy-loading)
