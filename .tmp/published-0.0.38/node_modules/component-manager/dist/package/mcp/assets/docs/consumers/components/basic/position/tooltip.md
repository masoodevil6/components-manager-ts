# Tooltip (`componentTooltip`)

با hover روی آیکون راهنما، توضیح کوتاهی را در بالا یا پایین آن نشان می‌دهد. اگر آیکون سفارشی نیاز دارید، تعریف آن را از lazy icon API در `prop_tooltipIcon` قرار دهید.

## خلاصهٔ مصرف‌کننده

`component_tooltip` · slug: `tooltip` · نسخهٔ `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Basic.Position.Tooltip` · **Basic Components → Position** (`basic → position`). در manifest، مسیر `Framework.UI.Category.UI.Positions.Tooltip` نیز alias ثبت‌شده است.

```json
{"componentId":"component_tooltip","name":"componentTooltip","version":"v1.0.0","slug":"tooltip","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Basic.Position.Tooltip","loadMethod":"load","methods":[]}
```

## دسته‌بندی

**Basic Components → Position**
شناسه‌ها: `basic → position`.

## استفادهٔ پایه

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const tooltip = await Framework.UI.Category.UI.Basic.Position.Tooltip.load({
  prop_tooltipDescription: "This is a description tooltip",
  prop_tooltipDirection: "bottom"
});
document.querySelector<HTMLElement>("#app")!.append(tooltip.getElement());
```

## Propها

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_tooltipIcon` | icon definition یا `null` | آیکون information | آیکون فعال‌کننده. |
| `prop_tooltipIconTitle` | `string` | `""` | عنوان آیکون. |
| `prop_tooltipIconClass`, `prop_tooltipIconStyles` | کلاس و style | `position-relative`, `{}` | ظاهر آیکون. |
| `prop_tooltipIconPosition` | مقدار اندازه | `2.5%` | جایگاه icon در قاب. |
| `prop_tooltipDescription` | `string \| null` | `null` | متن tooltip؛ `null` محتوای توضیحی نمی‌سازد. |
| `prop_tooltipDirection` | `"top" \| "bottom"` | `"top"` | محل نمایش توضیح نسبت به آیکون. |
| `prop_tooltipBackground`, `prop_tooltipColor` | `string \| null` | رنگ secondary | پس‌زمینه و متن tooltip. |

## مثال‌های ثبت‌شده

### Default (`tooltip_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const tooltip = await Framework.UI.Category.UI.Basic.Position.Tooltip.load({
  prop_tooltipDescription: "This is a description tooltip",
  prop_tooltipDirection: "bottom"
});
document.querySelector<HTMLElement>("#app")!.append(tooltip.getElement());
```

## منابع

- [Lazy framework](../../../README.md#lazy-loading) · [Lazy icons](../../../README.md#lazy-loading) · [Component discovery](../../../../mcp/component-discovery.md)

## HELPER METHODS

این جدول متدهای اختصاصی‌ای را نشان می‌دهد که مصرف‌کننده مستقیماً روی نمونه فراخوانی می‌کند. متدهای عمومی مشترک مانند `get`, `set`, `getElement`, `getReactiveElement` و `dispose` در اینجا تکرار نمی‌شوند؛ callbackها در بخش EVENTS مستند شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| — | بدون متد کمکی اختصاصی | این کامپوننت متد helper اختصاصی برای فراخوانی مستقیم ندارد. | — | — |

## EVENTS

callbackها با امضای `(event, dataArgs, componentArgs)` اجرا می‌شوند. `dataArgs` دادهٔ رخداد و `componentArgs` مقادیر propهایی است که در تنظیم callback تعریف شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| — | بدون رویداد عمومی | این کامپوننت callback عمومی در API مصرف‌کننده ثبت نمی‌کند. | — | — |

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

- سند همین component: `component-manager://consumer-docs/consumer.components.basic.position.tooltip`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentTooltip/props` |
| `methods` | `component-manager://source/components/componentTooltip/methods` |
| `schemas` | `component-manager://source/components/componentTooltip/schemas` |
| `main` | `component-manager://source/components/componentTooltip/main` |
| `definition` | `component-manager://source/components/componentTooltip/definition` |
