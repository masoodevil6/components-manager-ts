# Tabs (`componentTabs`)

محتوا را میان چند تب دسته‌بندی می‌کند. هر تب شناسه، عنوان و body دارد و می‌تواند آیکون داشته باشد. حالت header با `prop_tabsView` روی تمام‌عرض یا شناور تنظیم می‌شود.

## خلاصهٔ مصرف‌کننده

`component_tabs` · slug: `tabs` · نسخهٔ `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Contents.Tabs` · **Content Components** (`contents`).

```json
{"componentId":"component_tabs","name":"componentTabs","version":"v1.0.0","slug":"tabs","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Contents.Tabs","loadMethod":"load","methods":["CLICK_TAB","CLICK_BODY"]}
```

## دسته‌بندی

**Content Components**
شناسه‌ها: `contents`.

## استفادهٔ پایه

`body` می‌تواند یک DOM element یا محتوای کامپوننت باشد. آیکون‌ها را با lazy icon API بارگذاری کنید.

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const [createTabs, numberIcon, calendarIcon] = await Promise.all([
  Framework.UI.Category.UI.Contents.Tabs.load(),
  Framework.Icons.InputNumber.load(),
  Framework.Icons.InputCalender.load()
]);
const tabs = createTabs({
  prop_tabsView: "full_width",
  prop_tabSelected: "overview",
  prop_tabs: [
    {id: "overview", title: "Overview", icon: numberIcon, body: Object.assign(document.createElement("div"), {textContent: "Overview content"})},
    {id: "history", title: "History", icon: calendarIcon, body: Object.assign(document.createElement("div"), {textContent: "History content"})}
  ]
}, {
  CLICK_TAB: (_event, _dataArgs, args) => console.log("Selected tab", args?.TAB_SELECTED),
  CLICK_BODY: (_event, _dataArgs, args) => console.log("Clicked tab body", args?.TAB_SELECTED)
});

document.querySelector<HTMLElement>("#app")!.append(tabs.getElement());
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
| `CLICK_TAB` | انتخاب زبانه | رویداد کلیک روی تب | `componentArgs.TAB_SELECTED` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `CLICK_BODY` | کلیک بدنه | رویداد کلیک روی بدنه | `componentArgs.TAB_SELECTED` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |

## رویدادها و Propها

هر دو callback مقدار فعلی `TAB_SELECTED` را در `componentArgs` دارند. `CLICK_TAB` با انتخاب header و `CLICK_BODY` با کلیک در body تب اجرا می‌شوند.

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_tabs` | `{id, title?, icon?, body?}[]` | `[]` | دادهٔ تب‌ها؛ `id` باید یکتا باشد. |
| `prop_tabsView` | `"full_width" \| "float"` | `"full_width"` | چیدمان header تب‌ها. |
| `prop_tabSelected` | `string \| number \| null` | `null` | شناسهٔ تب انتخاب‌شده. |
| `prop_borderBackgroundSelected`, `prop_borderBackgroundUnselected` | `string \| null` | به‌ترتیب secondary درجهٔ ۳ و primary درجهٔ ۱ | پس‌زمینهٔ header انتخاب‌شده و انتخاب‌نشده. |
| `prop_borderBackgroundBefore`, `prop_borderBackgroundAfter` | `string \| null` | رنگ shadow و Shan | رنگ بخش‌های پیرامون header. |
| `prop_borderColor`, `prop_borderWidth`, `prop_borderRadius`, `prop_borderMinWidth` | رنگ، اندازه/عدد، اندازه/عدد، رشته | `null`, `null`, `M`, `120px` | تنظیم قاب header. |
| `prop_bodyBackgroundColor`, `prop_bodyBorderColor`, `prop_bodyBorderWidth`, `prop_bodyBorderRadius` | رنگ، رنگ، اندازه/عدد، اندازه/عدد | Shan، `null`, `S`, `S` | تنظیم قاب body. |
| `prop_titleColorSelected`, `prop_titleColorUnselected` | `string \| null` | به‌ترتیب dark و Shan، درجهٔ ۱ | رنگ عنوان تب‌ها. |
| `prop_borderClass`, `prop_borderStyles`, `prop_iconClass`, `prop_iconStyles`, `prop_titleClass`, `prop_titleStyles`, `prop_bodyClass`, `prop_bodyStyles` | کلاس و style | خالی؛ قاب overflow hidden | کلاس و style بخش‌های متناظر. |

## مثال‌های ثبت‌شده

### Float (`tabs_float`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const [createTabs, numberIcon, calendarIcon, selectIcon] = await Promise.all([
  Framework.UI.Category.UI.Contents.Tabs.load(),
  Framework.Icons.InputNumber.load(),
  Framework.Icons.InputCalender.load(),
  Framework.Icons.InputSelectOption.load()
]);
const tabs = createTabs({
  prop_tabsView: "float",
  prop_tabSelected: 1,
  prop_tabs: [
    {id: 1, title: "First", icon: numberIcon, body: Object.assign(document.createElement("div"), {textContent: "First tab body"})},
    {id: 2, title: "Second", icon: calendarIcon, body: Object.assign(document.createElement("div"), {textContent: "Second tab body"})},
    {id: 3, title: "Third", icon: selectIcon, body: Object.assign(document.createElement("div"), {textContent: "Third tab body"})}
  ]
}, {
  CLICK_TAB: (event) => console.log("tab clicked", event),
  CLICK_BODY: (event) => console.log("body clicked", event)
});
document.querySelector<HTMLElement>("#app")!.append(tabs.getElement());
```

### Full width (`tabs_full_width`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const [createTabs, numberIcon, calendarIcon] = await Promise.all([
  Framework.UI.Category.UI.Contents.Tabs.load(),
  Framework.Icons.InputNumber.load(),
  Framework.Icons.InputCalender.load()
]);
const tabs = createTabs({
  prop_tabsView: "full_width",
  prop_tabSelected: 1,
  prop_tabs: [
    {id: 1, title: "Tab A", icon: numberIcon, body: Object.assign(document.createElement("div"), {textContent: "This is Tab A body content."})},
    {id: 2, title: "Tab B", icon: calendarIcon, body: Object.assign(document.createElement("div"), {textContent: "This is Tab B body content."})}
  ]
}, {
  CLICK_TAB: (event) => console.log("tab clicked", event),
  CLICK_BODY: (event) => console.log("body clicked", event)
});
document.querySelector<HTMLElement>("#app")!.append(tabs.getElement());
```

## منابع

- [Lazy framework](../../../README.md#lazy-loading) · [Lazy icons](../../../README.md#lazy-loading) · [Component discovery](../../../../mcp/component-discovery.md)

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

- سند همین component: `component-manager://consumer-docs/consumer.components.contents.tabs.tabs`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentTabs/props` |
| `methods` | `component-manager://source/components/componentTabs/methods` |
| `schemas` | `component-manager://source/components/componentTabs/schemas` |
| `main` | `component-manager://source/components/componentTabs/main` |
| `definition` | `component-manager://source/components/componentTabs/definition` |
