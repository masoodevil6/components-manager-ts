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

## HELPER METHODS

این جدول متدهای اختصاصی‌ای را نشان می‌دهد که مصرف‌کننده مستقیماً روی نمونه فراخوانی می‌کند. متدهای عمومی مشترک مانند `get`, `set`, `getElement`, `getReactiveElement` و `dispose` در اینجا تکرار نمی‌شوند؛ callbackها در بخش EVENTS مستند شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| — | بدون متد کمکی اختصاصی | این کامپوننت متد helper اختصاصی برای فراخوانی مستقیم ندارد. | — | — |

## EVENTS

callbackها با امضای `(event, dataArgs, componentArgs)` اجرا می‌شوند. `dataArgs` دادهٔ رخداد و `componentArgs` مقادیر propهایی است که در تنظیم callback تعریف شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| `SELECT_BREADCRUMB` | انتخاب مسیر | با آیتم انتخاب‌شدهٔ مسیر فراخوانی می‌شود. | `dataArgs.ITEM` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `BACK` | بازگشت | با شناسهٔ مرحلهٔ انتخاب‌شدهٔ فعلی فراخوانی می‌شود. | `dataArgs.STEP_SELECTED` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |

## Propهای تکمیلی

این جدول propهای مصرف‌کننده‌ای را فهرست می‌کند که در توضیحات و مثال‌های قبلی این راهنما نیامده‌اند.

| Prop | عنوان | نوع | توضیح |
|---|---|---|---|
| `selector` | سلکتور | string \| null | سلکتور عنصر هدف برای جای‌گذاری کامپوننت |
| `append` | افزودن به عنصر هدف | boolean | اگر فعال باشد، کامپوننت به عنصر هدف اضافه می‌شود؛ در غیر این صورت محتوای عنصر هدف را جایگزین می‌کند. |
| `classList` | کلاس‌های کامپوننت | string[] | فهرست کلاس‌های CSS اعمال‌شده روی عنصر اصلی کامپوننت. |
| `styles` | استایل‌های کامپوننت | Record<string, any> | استایل‌های CSS اعمال‌شده روی عنصر اصلی کامپوننت. |
| `prop_show` | نمایش | boolean | وضعیت نمایش یا مخفی‌بودن کامپوننت. |
| `prop_structureClass` | کلاس‌های ساختار | string[] | فهرست کلاس‌های CSS اعمال‌شده روی لایهٔ ساختاری کامپوننت. |
| `prop_structureStyles` | استایل‌های ساختار | Record<string, any> | استایل‌های CSS اعمال‌شده روی لایهٔ ساختاری کامپوننت. |
| `prop_workflowChildName` | نام فرزند workflow | string \| null | نام پایدار این نمونه در workflow والد؛ در slot نام‌دار می‌تواند از نام slot گرفته شود. |

## لینک‌های مرتبط

این بخش مسیرهای قابل استفاده برای مطالعهٔ مستندات و دریافت metadata یا source نسخهٔ منتشرشده را نگه می‌دارد.

### مستندات مصرف‌کننده

- [راهنمای lazy framework](../../../README.md#lazy-loading) — بارگذاری component و metadata مسیر.
- [فهرست کامپوننت‌ها](../../README.md) — پیدا کردن راهنماهای مرتبط.
- [راهنمای component discovery برای MCP](../../../../mcp/component-discovery.md) — قرارداد manifest و discovery.

### منابع MCP

- سند همین component: `component-manager://consumer-docs/consumer.components.contents.breadcrumb.breadcrumb`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentBreadcrumb/props` |
| `methods` | `component-manager://source/components/componentBreadcrumb/methods` |
| `schemas` | `component-manager://source/components/componentBreadcrumb/schemas` |
| `main` | `component-manager://source/components/componentBreadcrumb/main` |
| `definition` | `component-manager://source/components/componentBreadcrumb/definition` |
