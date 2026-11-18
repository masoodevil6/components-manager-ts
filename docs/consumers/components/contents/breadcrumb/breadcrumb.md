# Breadcrumb (`componentBreadcrumb`)

مسیر مرحله‌ای صفحه را نمایش می‌دهد و در صورت کلیک روی هر مرحله، آیتم انتخاب‌شده را به callback می‌فرستد. دکمهٔ برگشت را می‌توان روشن یا خاموش کرد.

## خلاصهٔ مصرف‌کننده

`component_breadcrumb` · slug: `breadcrumb` · نسخه: `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Contents.Breadcrumb.Breadcrumb`  
دسته‌بندی اصلی: **Content Components → Breadcrumb** (`contents → breadcrumb`). facade یک alias دیگر هم زیر `Framework.UI.Category.UI.Breadcrumb.Breadcrumb` دارد.

```json
{"componentId":"component_breadcrumb","name":"componentBreadcrumb","version":"v1.0.0","slug":"breadcrumb","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Contents.Breadcrumb.Breadcrumb","loadMethod":"load","methods":["SELECT_BREADCRUMB","BACK"]}
```

## دسته‌بندی

**Content Components → Breadcrumb**
شناسه‌ها: `contents → breadcrumb`.

## استفاده

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createBreadcrumb = await Framework.UI.Category.UI.Contents.Breadcrumb.Breadcrumb.load();
const breadcrumb = createBreadcrumb({
  prop_showBtn: true,
  prop_stepSelected: "settings",
  prop_breadcrumbs: [{id: "home", title: "Home"}, {id: "account", title: "Account"}, {id: "settings", title: "Settings"}]
}, {
  SELECT_BREADCRUMB: (_event, dataArgs) => console.log("Selected step", dataArgs.ITEM),
  BACK: (_event, dataArgs) => console.log("Back from", dataArgs.STEP_SELECTED)
});
document.querySelector<HTMLElement>("#app")!.append(breadcrumb.getElement());
```

## Propها و callbackها

| Prop | نوع | پیش‌فرض | رفتار |
|---|---|---:|---|
| `prop_breadcrumbs` | `{id: string \| number; title: string}[]` | `[]` | آیتم‌های مسیر. |
| `prop_stepSelected` | `string \| number \| null` | `1` | شناسهٔ مرحلهٔ فعال. |
| `prop_showBtn` | `boolean` | `true` | نمایش دکمهٔ برگشت. |
| `prop_unactiveBreadcrumb` / `prop_activeBreadcrumb` | `string` | رنگ‌های theme | رنگ پس‌زمینهٔ مراحل غیرفعال/فعال. |
| `prop_colorUnactive` / `prop_colorActive` | `string` | رنگ‌های theme | رنگ متن مراحل. |

`SELECT_BREADCRUMB`، `dataArgs.ITEM` را می‌دهد؛ `BACK` مقدار `dataArgs.STEP_SELECTED` را می‌دهد.

## مثال‌های ثبت‌شده

### Default (`breadcrumb_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createBreadcrumb = await Framework.UI.Category.UI.Contents.Breadcrumb.Breadcrumb.load();
const breadcrumb = createBreadcrumb({prop_showBtn: false, prop_stepSelected: 2, prop_breadcrumbs: [{id: 1, title: "Home"}, {id: 2, title: "Products"}, {id: 3, title: "Details"}]}, {
  SELECT_BREADCRUMB: (_event, dataArgs) => console.log("breadcrumb selected", dataArgs.ITEM)
});
document.querySelector<HTMLElement>("#app")!.append(breadcrumb.getElement());
```

### With back button (`breadcrumb_with_back_button`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createBreadcrumb = await Framework.UI.Category.UI.Contents.Breadcrumb.Breadcrumb.load();
const breadcrumb = createBreadcrumb({prop_showBtn: true, prop_stepSelected: "settings", prop_breadcrumbs: [{id: "home", title: "Home"}, {id: "account", title: "Account"}, {id: "settings", title: "Settings"}]}, {
  SELECT_BREADCRUMB: (_event, dataArgs) => console.log("breadcrumb selected", dataArgs.ITEM),
  BACK: (_event, dataArgs) => console.log("back from step", dataArgs.STEP_SELECTED)
});
document.querySelector<HTMLElement>("#app")!.append(breadcrumb.getElement());
```

## منابع

- [Lazy framework](../../../README.md#lazy-loading) · [Component discovery](../../../../mcp/component-discovery.md)
