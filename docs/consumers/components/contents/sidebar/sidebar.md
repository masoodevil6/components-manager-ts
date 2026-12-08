# Sidebar (`componentSidebar`)

یک نوار کناری با محتوای دلخواه می‌سازد که می‌تواند از چهار جهت وارد صفحه شود. وضعیت شروع، جهت، عرض و سرعت انیمیشن با props کنترل می‌شوند.

## خلاصهٔ مصرف‌کننده

`component_sidebar` · slug: `sidebar` · نسخهٔ `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Contents.Sidebar` · **Content Components** (`contents`).

```json
{"componentId":"component_sidebar","name":"componentSidebar","version":"v1.0.0","slug":"sidebar","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Contents.Sidebar","loadMethod":"load","methods":["TOGGLE"]}
```

## دسته‌بندی

**Content Components**
شناسه‌ها: `contents`.

## استفادهٔ پایه

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const body = document.createElement("div");
body.textContent = "Sidebar content";
body.style.padding = "1rem";

const sidebar = await Framework.UI.Category.UI.Contents.Sidebar.load({
  prop_sidebarDirection: "left_to_right",
  prop_sidebarWidth: 240,
  prop_sidebarIsOpen: true,
  prop_sidebarContent: body,
  prop_sidebarDuration: 300
}, {
  TOGGLE: (_event, _dataArgs, args) => console.log("Sidebar state", args?.IS_OPEN, args?.DIRECTION)
});

document.querySelector<HTMLElement>("#app")!.append(sidebar.getElement());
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
| `TOGGLE` | تغییر وضعیت | پس از تغییر وضعیت باز یا بسته فراخوانی می‌شود. | `componentArgs.IS_OPEN (وضعیت بازبودن)`<br>`componentArgs.DIRECTION` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |

## رویدادها و Propها

`TOGGLE` با کلیک روی دکمهٔ sidebar اجرا می‌شود. `componentArgs` شامل `IS_OPEN` و `DIRECTION` است.

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_sidebarContent` | محتوای قابل‌رندر | `""` | محتوای داخل sidebar. |
| `prop_sidebarDirection` | `"right_to_left" \| "left_to_right" \| "top_to_bottom" \| "bottom_to_top"` | `"left_to_right"` | جهت ورود sidebar. |
| `prop_sidebarIsOpen` | `boolean` | `true` | وضعیت اولیه. |
| `prop_sidebarWidth` | `number`، اندازهٔ CSS یا `null` | `120` | اندازهٔ sidebar در محور حرکت. |
| `prop_sidebarDuration` | `number` | `500` | زمان انیمیشن برحسب میلی‌ثانیه. |
| `prop_delayOpen`, `prop_delayClose` | `number` | `150`, `150` | تأخیر پیش از بازشدن یا بسته‌شدن. |
| `prop_sidebarPositionStart`, `prop_sidebarPositionEnd` | `string \| number \| null` | `null` | فاصله از لبه‌های صفحه. |
| `prop_sidebarMargin` | `string \| null` | `null` | فاصلهٔ بیرونی. |
| `prop_sidebarBorderRadius` | اندازه/عدد/`null` | `null` | گردی گوشه‌ها. |
| `prop_blurHas`, `prop_blurBackground` | `boolean`, `string \| null` | `true`, رنگ shadow | نمایش و رنگ لایهٔ پشت sidebar. |
| `prop_sidebarBackground`, `prop_sidebarOpacity` | رنگ، `number \| null` | رنگ primary، مقدار پیش‌فرض سیستم | پس‌زمینه و شفافیت sidebar. |
| `prop_sidebarBtnOpenHas`, `prop_sidebarBtnOpenAtStart`, `prop_sidebarBtnOpenSize`, `prop_sidebarBtnColor` | boolean، boolean، عدد، رنگ | `true`, مقدار پیش‌فرض سیستم، `null`, `null` | نمایش و ظاهر دکمهٔ باز/بسته. |

## مثال‌های ثبت‌شده

### Default (`sidebar_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const content = document.createElement("div");
content.textContent = "Sidebar Content";
content.style.padding = "16px";
content.style.color = "white";
const sidebar = await Framework.UI.Category.UI.Contents.Sidebar.load({
  prop_sidebarDirection: "left_to_right",
  prop_sidebarWidth: 200,
  prop_sidebarIsOpen: true,
  prop_sidebarContent: content,
  prop_structureStyles: {position: "relative", width: "100%", height: "300px", overflow: "hidden"}
});
document.querySelector<HTMLElement>("#app")!.append(sidebar.getElement());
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

## لینک‌های مرتبط

این بخش مسیرهای قابل استفاده برای مطالعهٔ مستندات و دریافت metadata یا source نسخهٔ منتشرشده را نگه می‌دارد.

### مستندات مصرف‌کننده

- [راهنمای lazy framework](../../../README.md#lazy-loading) — بارگذاری component و metadata مسیر.
- [فهرست کامپوننت‌ها](../../README.md) — پیدا کردن راهنماهای مرتبط.
- [راهنمای component discovery برای MCP](../../../../mcp/component-discovery.md) — قرارداد manifest و discovery.

### منابع MCP

- سند همین component: `component-manager://consumer-docs/consumer.components.contents.sidebar.sidebar`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentSidebar/props` |
| `methods` | `component-manager://source/components/componentSidebar/methods` |
| `schemas` | `component-manager://source/components/componentSidebar/schemas` |
| `main` | `component-manager://source/components/componentSidebar/main` |
| `definition` | `component-manager://source/components/componentSidebar/definition` |
