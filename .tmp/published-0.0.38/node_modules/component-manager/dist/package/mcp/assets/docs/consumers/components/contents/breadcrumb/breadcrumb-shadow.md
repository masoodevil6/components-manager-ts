# Breadcrumb Shadow (`componentBreadcrumbShadow`)

سرصفحهٔ صفحه را با عنوان، مسیر navigation و دکمهٔ برگشت نمایش می‌دهد. مسیر navigation و divider برای نمایش مسیر جاری قابل تنظیم‌اند.

## خلاصهٔ مصرف‌کننده

`component_breadcrumb_shadow` · slug: `breadcrumb-shadow` · نسخه: `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Contents.Breadcrumb.BreadcrumbShadow`  
دسته‌بندی: **Content Components → Breadcrumb** (`contents → breadcrumb`). alias فعلی دیگر زیر `Framework.UI.Category.UI.Breadcrumb.BreadcrumbShadow` قرار دارد.

```json
{"componentId":"component_breadcrumb_shadow","name":"componentBreadcrumbShadow","version":"v1.0.0","slug":"breadcrumb-shadow","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Contents.Breadcrumb.BreadcrumbShadow","loadMethod":"load","methods":["SELECT_ITEM"]}
```

## دسته‌بندی

**Content Components → Breadcrumb**
شناسه‌ها: `contents → breadcrumb`.

## HELPER METHODS

این جدول متدهای اختصاصی‌ای را نشان می‌دهد که مصرف‌کننده مستقیماً روی نمونه فراخوانی می‌کند. متدهای عمومی مشترک مانند `get`, `set`, `getElement`, `getReactiveElement` و `dispose` در اینجا تکرار نمی‌شوند؛ callbackها در بخش EVENTS مستند شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| — | بدون متد کمکی اختصاصی | این کامپوننت متد helper اختصاصی برای فراخوانی مستقیم ندارد. | — | — |

## EVENTS

callbackها با امضای `(event, dataArgs, componentArgs)` اجرا می‌شوند. `dataArgs` دادهٔ رخداد و `componentArgs` مقادیر propهایی است که در تنظیم callback تعریف شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| `BACK` | بازگشت | پس از فعال‌سازی فرمان بازگشت فراخوانی می‌شود. | — | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `SELECT_ITEM` | انتخاب آیتم | با نام و شیء اصلی آیتم انتخاب‌شده فراخوانی می‌شود. | `dataArgs.NAME`<br>`dataArgs.ITEM` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |

## Propهای اصلی

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_pageTitle` | `string` | `""` | عنوان صفحه. |
| `prop_pageNav` | `{name: string; title: string}[]` | `[]` | لینک‌ها/آیتم‌های navigation. |
| `prop_hasBtnBack` | `boolean` | `true` | نمایش دکمهٔ برگشت. |
| `prop_hasDivider` | `boolean` | `true` | نمایش جداکنندهٔ عنوان و مسیر. |
| `prop_widthTitle` | `string` | `"60%"` | عرض بخش عنوان. |
| `prop_hideNavigationBelow` | `number` | `768` | breakpoint پنهان‌کردن navigation بر حسب px. |
| `prop_size` | `UtilConst.Sizes \| null` | `null` | اندازهٔ مبتنی بر config سیستم. |

`SELECT_ITEM` آیتم انتخاب‌شده را در `dataArgs.NAME` و `dataArgs.ITEM` گزارش می‌کند.

## مثال‌های ثبت‌شده

### Default (`breadcrumb_shadow_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createHeader = await Framework.UI.Category.UI.Contents.Breadcrumb.BreadcrumbShadow.load();
const header = createHeader({prop_pageTitle: "Page Title Sample"});
document.querySelector<HTMLElement>("#app")!.append(header.getElement());
```

### Navigation (`breadcrumb_shadow_navigation`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createHeader = await Framework.UI.Category.UI.Contents.Breadcrumb.BreadcrumbShadow.load();
const header = createHeader({prop_pageTitle: "Page Title Sample", prop_pageNav: [{name: "b", title: "b1"}, {name: "a", title: "a1"}], prop_hasDivider: true}, {
  SELECT_ITEM: (_event, dataArgs) => console.log("navigation selected", dataArgs.NAME, dataArgs.ITEM)
});
document.querySelector<HTMLElement>("#app")!.append(header.getElement());
```

### Without back button (`breadcrumb_shadow_without_back_button`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createHeader = await Framework.UI.Category.UI.Contents.Breadcrumb.BreadcrumbShadow.load();
const header = createHeader({prop_pageTitle: "Page Title Sample", prop_pageNav: [{name: "b", title: "b1"}, {name: "a", title: "a1"}], prop_hasBtnBack: false});
document.querySelector<HTMLElement>("#app")!.append(header.getElement());
```

## منابع

- [Lazy framework](../../../README.md#lazy-loading) · [Component discovery](../../../../mcp/component-discovery.md)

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
| `prop_colorNav` | رنگ متن ناوبری | string | رنگ متن و لایهٔ بیرونی مثلث آیتم‌های ناوبری. |
| `prop_backgroundColorNav` | پس‌زمینهٔ ناوبری | string | رنگ پس‌زمینه و لایهٔ داخلی مثلث آیتم‌های ناوبری. |
| `prop_colorHeader` | رنگ عنوان | string | رنگ متن عنوان صفحه. |
| `prop_backgroundColorRoot` | پس‌زمینهٔ سربرگ | string | رنگ پس‌زمینهٔ ریشهٔ سربرگ مسیر راهنما. |
| `prop_backIconPrimaryColor` | رنگ اصلی آیکون بازگشت | string | رنگ اصلی آیکون بازگشت. |
| `prop_backIconSecondaryColor` | رنگ ثانویهٔ آیکون بازگشت | string | رنگ ثانویهٔ آیکون بازگشت. |

## لینک‌های مرتبط

این بخش مسیرهای قابل استفاده برای مطالعهٔ مستندات و دریافت metadata یا source نسخهٔ منتشرشده را نگه می‌دارد.

### مستندات مصرف‌کننده

- [راهنمای lazy framework](../../../README.md#lazy-loading) — بارگذاری component و metadata مسیر.
- [فهرست کامپوننت‌ها](../../README.md) — پیدا کردن راهنماهای مرتبط.
- [راهنمای component discovery برای MCP](../../../../mcp/component-discovery.md) — قرارداد manifest و discovery.

### منابع MCP

- سند همین component: `component-manager://consumer-docs/consumer.components.contents.breadcrumb.breadcrumb-shadow`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentBreadcrumbShadow/props` |
| `methods` | `component-manager://source/components/componentBreadcrumbShadow/methods` |
| `schemas` | `component-manager://source/components/componentBreadcrumbShadow/schemas` |
| `main` | `component-manager://source/components/componentBreadcrumbShadow/main` |
| `definition` | `component-manager://source/components/componentBreadcrumbShadow/definition` |
