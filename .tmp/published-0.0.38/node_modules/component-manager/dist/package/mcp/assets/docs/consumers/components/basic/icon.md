# Icon (`componentIcon`)

یک آیکون را با عنوان و کلاس‌های دلخواه رندر می‌کند و رویدادهای کلیک، hover و خروج pointer را گزارش می‌دهد.

## خلاصهٔ مصرف‌کننده

`component_icon` · slug: `icon` · نسخهٔ `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Basic.Icon` · **Basic Components** (`basic`).

```json
{"componentId":"component_icon","name":"componentIcon","version":"v1.0.0","slug":"icon","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Basic.Icon","loadMethod":"load","methods":["CLICK","HOVER","BLUR"]}
```

## دسته‌بندی

**Basic Components**
شناسه‌ها: `basic`.

## Propها و رویدادها

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_icon` | آیکون ساخته‌شده با `CreateIcon` یا `null` | `null` | محتوای آیکون. |
| `prop_iconTitle` | `string` | `""` | عنوان دسترس‌پذیر/tooltip. |
| `prop_iconClass` | `string[]` | `[]` | کلاس‌های عنصر آیکون. |
| `prop_iconStyles` | `Record<string,string>` | `{}` | styleهای عنصر آیکون. |

`CLICK`, `HOVER` و `BLUR` به‌ترتیب هنگام کلیک، ورود pointer و خروج pointer اجرا می‌شوند. `componentArgs.ICON` مقدار فعلی آیکون است.

## دسترسی از lazy consumer API

در حال حاضر lazy icon API با `Framework.Icons.*.load()` یک **icon definition** برمی‌گرداند، اما `componentIcon.prop_icon` نیازمند icon instance ساخته‌شده با `CreateIcon` است و lazy facade متد `CreateIcon` را صادر نمی‌کند. به همین دلیل نمونه‌های ثبت‌شدهٔ `Default` و `Clickable` که از `UiIcons.CreateIcon(...)` استفاده می‌کنند، در API lazy مصرف‌کننده معادل قابل‌اجرا ندارند. مستند عمداً import داخلی یا API هم‌نام فرضی پیشنهاد نمی‌کند.

## مثال‌های ثبت‌شده در source

### Default (`icon_default`)

نمونهٔ source آیکون `ArrowUp` را با `CreateIcon` می‌سازد. تا زمان ارائهٔ سازندهٔ آیکون در API عمومی lazy، این مثال برای مصرف‌کننده قابل‌اجرا نیست.

### Clickable (`icon_clickable`)

نمونهٔ source آیکون `ArrowDown` را با `CreateIcon` می‌سازد و callback `CLICK` دارد. مانع lazy API همان مورد مثال `Default` است.

## منابع

- [Lazy icons](../../README.md#lazy-loading) · [Lazy framework](../../README.md#lazy-loading) · [Component discovery](../../../mcp/component-discovery.md)

## HELPER METHODS

این جدول متدهای اختصاصی‌ای را نشان می‌دهد که مصرف‌کننده مستقیماً روی نمونه فراخوانی می‌کند. متدهای عمومی مشترک مانند `get`, `set`, `getElement`, `getReactiveElement` و `dispose` در اینجا تکرار نمی‌شوند؛ callbackها در بخش EVENTS مستند شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| — | بدون متد کمکی اختصاصی | این کامپوننت متد helper اختصاصی برای فراخوانی مستقیم ندارد. | — | — |

## EVENTS

callbackها با امضای `(event, dataArgs, componentArgs)` اجرا می‌شوند. `dataArgs` دادهٔ رخداد و `componentArgs` مقادیر propهایی است که در تنظیم callback تعریف شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| `CLICK` | کلیک | پس از کلیک کاربر روی عنصر تعاملی کامپوننت فراخوانی می‌شود. | `componentArgs.ICON` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `HOVER` | ورود نشانگر | هنگام ورود نشانگر ماوس به عنصر فراخوانی می‌شود. | `componentArgs.ICON` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `BLUR` | خروج از تمرکز | هنگامی که ورودی تمرکز را از دست می‌دهد فراخوانی می‌شود. | `componentArgs.ICON` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |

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

- [راهنمای lazy framework](../../README.md#lazy-loading) — بارگذاری component و metadata مسیر.
- [فهرست کامپوننت‌ها](../README.md) — پیدا کردن راهنماهای مرتبط.
- [راهنمای component discovery برای MCP](../../../mcp/component-discovery.md) — قرارداد manifest و discovery.

### منابع MCP

- سند همین component: `component-manager://consumer-docs/consumer.components.basic.icon`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentIcon/props` |
| `methods` | `component-manager://source/components/componentIcon/methods` |
| `schemas` | `component-manager://source/components/componentIcon/schemas` |
| `main` | `component-manager://source/components/componentIcon/main` |
| `definition` | `component-manager://source/components/componentIcon/definition` |
