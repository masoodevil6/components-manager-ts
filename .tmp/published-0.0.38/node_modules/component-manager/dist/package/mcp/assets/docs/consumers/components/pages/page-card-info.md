# Page Card Info (`componentPageCardInfo`)

کارت معرفی یک بخش صفحه است که آیکون، توضیح و در صورت نیاز دکمهٔ اقدام نمایش می‌دهد. کلیک دکمه از callback `CLICK` به برنامهٔ مصرف‌کننده می‌رسد.

## خلاصهٔ مصرف‌کننده

`component_page_card_info` · slug: `page-card-info` · نسخهٔ `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Pages.Sections.PageCardInfo` · **Pages Components → Sections** (`pages → sections`).

```json
{"componentId":"component_page_card_info","name":"componentPageCardInfo","version":"v1.0.0","slug":"page-card-info","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Pages.Sections.PageCardInfo","loadMethod":"load","methods":["CLICK"]}
```

## دسته‌بندی

**Pages Components → Sections**
شناسه‌ها: `pages → sections`.

## استفادهٔ پایه

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const [createCard, appIcon, plusIcon] = await Promise.all([
  Framework.UI.Category.UI.Pages.Sections.PageCardInfo.load(),
  Framework.Icons.FileApplication.load(),
  Framework.Icons.CalcPlus.load()
]);
const card = createCard({
  prop_description: "Create and manage new orders from this page.",
  prop_icon: appIcon,
  prop_iconSize: 96,
  prop_titleBtn: "New order",
  prop_iconBtn: plusIcon
}, {
  CLICK: () => console.log("New order clicked")
});
document.querySelector<HTMLElement>("#app")!.append(card.getElement());
```

## HELPER METHODS

این جدول متدهای اختصاصی‌ای را نشان می‌دهد که مصرف‌کننده مستقیماً روی نمونه فراخوانی می‌کند. متدهای عمومی مشترک مانند `get`, `set`, `getElement`, `getReactiveElement` و `dispose` در اینجا تکرار نمی‌شوند؛ callbackها در بخش EVENTS مستند شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| — | بدون متد کمکی اختصاصی | این کامپوننت متد helper اختصاصی برای فراخوانی مستقیم ندارد. | — | — |

## EVENTS

callbackها با امضای `(event, dataArgs, componentArgs)` اجرا می‌شوند. `dataArgs` دادهٔ رخداد و `componentArgs` مقادیر propهایی است که در تنظیم callback تعریف شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| `CLICK` | کلیک | هنگام کلیک روی دکمهٔ عملیاتی اجرا می‌شود | — | `void`؛ مقدار برگشتی استفاده نمی‌شود. |

## Props

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_description` | `string` | `""` | متن توضیح کارت. |
| `prop_icon` | icon definition | `null` | `null` | آیکون اصلی کارت. |
| `prop_iconColor` | `string` | رنگ info درجهٔ ۱ | رنگ آیکون اصلی. |
| `prop_iconSize` | `number` | `120` | اندازهٔ آیکون اصلی بر حسب پیکسل. |
| `prop_hasBtn` | `boolean` | `true` | نمایش یا پنهان‌کردن دکمه. |
| `prop_titleBtn` | `string` | ترجمهٔ متن New Order | عنوان دکمه. |
| `prop_iconBtn` | icon definition | `null` | آیکون Calc Plus | آیکون دکمه. |
| `prop_colorIconBtn` | `string` | رنگ shan درجهٔ ۱ | رنگ آیکون دکمه. |
| `prop_formClass` | `string[]` | `[]` | کلاس‌های فرم کارت. |
| `prop_formStyles` | `Record<string, any>` | `{}` | styleهای فرم کارت. |

## Callback

`CLICK` هنگام کلیک روی دکمه اجرا می‌شود و دادهٔ اضافی ندارد. اگر `prop_hasBtn` برابر `false` باشد، دکمه نمایش داده نمی‌شود.

## مثال‌های ثبت‌شده

### Default (`page_card_info_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const [createCard, appIcon, plusIcon] = await Promise.all([
  Framework.UI.Category.UI.Pages.Sections.PageCardInfo.load(),
  Framework.Icons.FileApplication.load(),
  Framework.Icons.CalcPlus.load()
]);
const card = createCard({
  prop_description: "Create and manage new orders from this page.",
  prop_icon: appIcon,
  prop_iconSize: 96,
  prop_titleBtn: "New Order",
  prop_iconBtn: plusIcon
}, {
  CLICK: () => console.log("New order clicked")
});
document.querySelector<HTMLElement>("#app")!.append(card.getElement());
```

### Without button (`page_card_info_without_button`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const [createCard, appIcon] = await Promise.all([
  Framework.UI.Category.UI.Pages.Sections.PageCardInfo.load(),
  Framework.Icons.FileApplication.load()
]);
const card = createCard({
  prop_description: "This page provides an overview of available services.",
  prop_icon: appIcon,
  prop_iconSize: 96,
  prop_hasBtn: false
});
document.querySelector<HTMLElement>("#app")!.append(card.getElement());
```

## منابع

- [راهنمای lazy framework](../../README.md#lazy-loading) · [راهنمای lazy icons](../../README.md#lazy-loading) · [Component discovery برای MCP](../../../mcp/component-discovery.md)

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

- سند همین component: `component-manager://consumer-docs/consumer.components.pages.page-card-info`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentPageCardInfo/props` |
| `methods` | `component-manager://source/components/componentPageCardInfo/methods` |
| `schemas` | `component-manager://source/components/componentPageCardInfo/schemas` |
| `main` | `component-manager://source/components/componentPageCardInfo/main` |
| `definition` | `component-manager://source/components/componentPageCardInfo/definition` |
