# Page Setting (`componentPageSetting`)

یک sidebar برای تنظیمات صفحه ایجاد می‌کند. محتوای پنل می‌تواند رشته یا عنصر DOM باشد؛ وضعیت بازبودن با `prop_sidebarIsOpen` کنترل می‌شود و محتوا به‌طور پیش‌فرض اسکرول عمودی دارد.

## خلاصهٔ مصرف‌کننده

`component_page_setting` · slug: `page-setting` · نسخهٔ `v1.0.0`  
مسیر اصلی: `Framework.UI.Category.UI.Pages.Menus.PageSetting` · **Pages Components → Menus** (`pages → menus`). مسیرهای `Basic.PageSetting` و `UI.Menus.PageSetting` نیز alias هستند.

```json
{"componentId":"component_page_setting","name":"componentPageSetting","version":"v1.0.0","slug":"page-setting","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Pages.Menus.PageSetting","loadMethod":"load","methods":[]}
```

## دسته‌بندی

**Pages Components → Menus**
شناسه‌ها: `pages → menus`.

## استفادهٔ پایه

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const createPageSetting = await Framework.UI.Category.UI.Pages.Menus.PageSetting.load();
const panel = createPageSetting({
  prop_content: "Page preferences go here.",
  prop_sidebarWidth: 320,
  prop_sidebarIsOpen: true
});
document.querySelector<HTMLElement>("#app")!.append(panel.getElement());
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
| — | بدون رویداد عمومی | این کامپوننت callback عمومی در API مصرف‌کننده ثبت نمی‌کند. | — | — |

## Props

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_content` | string، `HTMLElement`، component slot | `null` | `""` | محتوای sidebar. |
| `prop_contentScrollY` | `boolean` | `true` | فعال‌کردن اسکرول عمودی محتوا. |
| `prop_sidebarWidth` | `number \| string` | `320` | عرض sidebar؛ عدد بر حسب پیکسل است و رشته می‌تواند CSS مانند `"24rem"` باشد. |
| `prop_sidebarIsOpen` | `boolean` | `false` | وضعیت اولیهٔ sidebar. |
| `prop_sidebarHasOpenIcon` | `boolean` | `true` | نمایش کنترل بازکردن در حالت بسته؛ وقتی `false` است، در حالت باز کنترل بستن همچنان دیده می‌شود. |

## مثال ثبت‌شده

### Default (`component_page_setting_default`)

نمونهٔ ثبت‌شده پنل را درون `Page` قرار می‌دهد؛ پنل ابتدا بسته است و کنترل لبهٔ صفحه آن را باز می‌کند.

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const createPage = await Framework.UI.Category.UI.Pages.Page.load();
const page = createPage({
  prop_isFullHeight: true,
  prop_header: "Current page",
  prop_navigation: "Settings / Preview",
  prop_content: "The settings panel starts closed. Open it with the page-edge control.",
  prop_setting: "Page settings appear in this sidebar."
});
document.querySelector<HTMLElement>("#app")!.append(page.getElement());
```

## منابع

- [راهنمای lazy framework](../../../README.md#lazy-loading) · [Component discovery برای MCP](../../../../mcp/component-discovery.md)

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

- سند همین component: `component-manager://consumer-docs/consumer.components.pages.menus.page-setting`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentPageSetting/props` |
| `schemas` | `component-manager://source/components/componentPageSetting/schemas` |
| `main` | `component-manager://source/components/componentPageSetting/main` |
| `definition` | `component-manager://source/components/componentPageSetting/definition` |
