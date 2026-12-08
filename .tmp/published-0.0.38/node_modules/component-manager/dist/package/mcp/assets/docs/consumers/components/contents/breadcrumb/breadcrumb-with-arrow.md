# Breadcrumb With Arrow (`componentBreadcrumbWithArrow`)

مراحل را به‌شکل نوار پیکانی پیوسته نمایش می‌دهد و امکان انتخاب مرحله را می‌دهد. اندازه و فاصلهٔ پیکان‌ها قابل تنظیم است.

## خلاصهٔ مصرف‌کننده

`component_breadcrumb_with_arrow` · slug: `breadcrumb-with-arrow` · نسخه: `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Contents.Breadcrumb.BreadcrumbWithArrow`  
دسته‌بندی: **Content Components → Breadcrumb** (`contents → breadcrumb`). مسیر alias قدیمی `Framework.UI.Category.UI.Breadcrumb.BreadcrumbWithArrow` نیز وجود دارد.

```json
{"componentId":"component_breadcrumb_with_arrow","name":"componentBreadcrumbWithArrow","version":"v1.0.0","slug":"breadcrumb-with-arrow","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Contents.Breadcrumb.BreadcrumbWithArrow","loadMethod":"load","methods":["SELECT_BREADCRUMB"]}
```

## دسته‌بندی

**Content Components → Breadcrumb**
شناسه‌ها: `contents → breadcrumb`.

## Propها و رویداد

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_breadcrumbs` | `{title: string; ...}[]` | `[]` | مراحل پیکانی. |
| `prop_stepSelected` | `number` | `1` | مرحلهٔ فعال. |
| `prop_side` | `number` | `20` | عمق لبهٔ پیکان. |
| `prop_length` | `number` | `120` | طول پایهٔ هر بخش. |
| `prop_gap` | `number` | `6` | فاصلهٔ بین مراحل. |
| `prop_height` | `number` | `25` | ارتفاع نوار. |
| `prop_marginMinPerent` | `number` | `10` | حداقل حاشیهٔ responsive به درصد. |

`SELECT_BREADCRUMB` آیتم کلیک‌شده را در `dataArgs.ITEM` برمی‌گرداند.

## مثال‌های ثبت‌شده

### Default (`breadcrumb_with_arrow_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createBreadcrumb = await Framework.UI.Category.UI.Contents.Breadcrumb.BreadcrumbWithArrow.load();
const breadcrumb = createBreadcrumb({prop_stepSelected: 1, prop_breadcrumbs: [{title: "Account"}, {title: "Profile"}, {title: "Review"}, {title: "Complete"}]}, {
  SELECT_BREADCRUMB: (_event, dataArgs) => console.log("step selected", dataArgs.ITEM)
});
document.querySelector<HTMLElement>("#app")!.append(breadcrumb.getElement());
```

### Responsive (`breadcrumb_with_arrow_responsive`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createBreadcrumb = await Framework.UI.Category.UI.Contents.Breadcrumb.BreadcrumbWithArrow.load();
const breadcrumb = createBreadcrumb({prop_stepSelected: 2, prop_breadcrumbs: [{title: "Home"}, {title: "Products"}, {title: "Details"}, {title: "Payment"}]});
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
| `SELECT_BREADCRUMB` | انتخاب مسیر | با کلیک یا فعال‌سازی صفحه‌کلید، یک‌بار با شیء اصلی مرحله فراخوانی می‌شود. | `dataArgs.ITEM` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |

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
| `prop_unactiveBreadcrumb` | پس‌زمینهٔ مرحلهٔ غیرفعال | string | رنگ پس‌زمینهٔ مرحله‌های پس از اندیس انتخاب‌شده. |
| `prop_colorUnactive` | متن مرحلهٔ غیرفعال | string | رنگ متن و نشانگر با حفظ نگاشت فعال/غیرفعال نسخهٔ قدیمی. |
| `prop_activeBreadcrumb` | پس‌زمینهٔ مرحلهٔ فعال | string | رنگ پس‌زمینهٔ مرحله‌های تا اندیس انتخاب‌شده. |
| `prop_colorActive` | متن مرحلهٔ فعال | string | رنگ متن و نشانگر با حفظ نگاشت فعال/غیرفعال نسخهٔ قدیمی. |
| `prop_colorShadow` | رنگ سایه | string | رنگ سایهٔ شکل‌های مرحله در SVG. |

## لینک‌های مرتبط

این بخش مسیرهای قابل استفاده برای مطالعهٔ مستندات و دریافت metadata یا source نسخهٔ منتشرشده را نگه می‌دارد.

### مستندات مصرف‌کننده

- [راهنمای lazy framework](../../../README.md#lazy-loading) — بارگذاری component و metadata مسیر.
- [فهرست کامپوننت‌ها](../../README.md) — پیدا کردن راهنماهای مرتبط.
- [راهنمای component discovery برای MCP](../../../../mcp/component-discovery.md) — قرارداد manifest و discovery.

### منابع MCP

- سند همین component: `component-manager://consumer-docs/consumer.components.contents.breadcrumb.breadcrumb-with-arrow`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentBreadcrumbWithArrow/props` |
| `methods` | `component-manager://source/components/componentBreadcrumbWithArrow/methods` |
| `schemas` | `component-manager://source/components/componentBreadcrumbWithArrow/schemas` |
| `main` | `component-manager://source/components/componentBreadcrumbWithArrow/main` |
| `definition` | `component-manager://source/components/componentBreadcrumbWithArrow/definition` |
