# Collapse (`componentCollapse`)

یک بخش باز/بسته‌شونده با عنوان، محتوای دلخواه، آیکون و منوی اختیاری می‌سازد.

## خلاصهٔ مصرف‌کننده

`component_collapse` · slug: `collapse` · نسخهٔ `v1.0.0` · Lazy path: `Framework.UI.Category.UI.Contents.Collapse` · **Content Components → Collapse** (`contents → collapse`).

```json
{"componentId":"component_collapse","name":"componentCollapse","version":"v1.0.0","slug":"collapse","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Contents.Collapse","loadMethod":"load","methods":["CLICK","SELECT_MENU_ITEM"]}
```

## دسته‌بندی

**Content Components → Collapse**
شناسه‌ها: `contents → collapse`.

## Propها و رویدادها

| Prop | نوع | پیش‌فرض | رفتار |
|---|---|---:|---|
| `prop_collapseTitle` | `string \| null` | `null` | عنوان header. |
| `prop_collapseBody` | محتوای قابل رندر | `null` | محتوای body. |
| `prop_collapseBodyIsOpen` | `boolean` | `false` | حالت اولیه. |
| `prop_collapseIcon` | icon definition یا `null` | `null` | آیکون کنار عنوان. |
| `prop_collapseMenuItems` | `MenuMoreEntry[]` | `[]` | گزینه‌های منوی header. |
| `prop_collapseTitleWidth` | `string` | `160px` | عرض عنوان. |

`CLICK`، وضعیت `componentArgs.IS_OPEN` را گزارش می‌کند. `SELECT_MENU_ITEM` آیتم را در `dataArgs.ITEM` می‌دهد. برای body می‌توان HTMLElement ساخت و به‌عنوان `prop_collapseBody` داد.

## مثال‌های ثبت‌شده

### Default (`collapse_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const [createCollapse, icon] = await Promise.all([Framework.UI.Category.UI.Contents.Collapse.load(), Framework.Icons.InputNumber.load()]);
const body = document.createElement("div"); body.textContent = "This is the collapse body content.";
const collapse = createCollapse({prop_collapseTitle: "Section Title", prop_collapseIcon: icon, prop_collapseMenuItems: [{id: "collapse-details", title: "Details", action: "details"}], prop_collapseBody: body}, {
  SELECT_MENU_ITEM: (_event, dataArgs) => console.log("Menu item", dataArgs.ITEM)
});
document.querySelector<HTMLElement>("#app")!.append(collapse.getElement());
```

### Clickable (`collapse_clickable`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const [createCollapse, icon] = await Promise.all([Framework.UI.Category.UI.Contents.Collapse.load(), Framework.Icons.InputNumber.load()]);
const body = document.createElement("div"); body.textContent = "Click the header to open or close this section.";
const collapse = createCollapse({prop_collapseTitle: "Watch the open state", prop_collapseIcon: icon, prop_collapseBody: body}, {
  CLICK: (_event, _dataArgs, args) => console.info("Collapse open:", args?.IS_OPEN)
});
document.querySelector<HTMLElement>("#app")!.append(collapse.getElement());
```

### Initially open (`collapse_initially_open`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createCollapse = await Framework.UI.Category.UI.Contents.Collapse.load();
const body = document.createElement("div"); body.textContent = "This section is expanded when the page first renders.";
const collapse = createCollapse({prop_collapseTitle: "Quick start", prop_collapseBodyIsOpen: true, prop_collapseBody: body});
document.querySelector<HTMLElement>("#app")!.append(collapse.getElement());
```

### Title only (`collapse_title_only`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createCollapse = await Framework.UI.Category.UI.Contents.Collapse.load();
const body = document.createElement("div"); body.textContent = "This header uses its title and open/close arrow.";
const collapse = createCollapse({prop_collapseTitle: "More information", prop_collapseBody: body});
document.querySelector<HTMLElement>("#app")!.append(collapse.getElement());
```

### Styled (`collapse_styled`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createCollapse = await Framework.UI.Category.UI.Contents.Collapse.load();
const body = document.createElement("div"); body.textContent = "Border, title, and body colors can be customized independently.";
const collapse = createCollapse({prop_collapseTitle: "Custom appearance", prop_collapseBorderBackground: "#8b5cf6", prop_collapseTitleColor: "#5b21b6", prop_bodyBackgroundColor: "#f5f3ff", prop_collapseBodyStyles: {padding: "1rem"}, prop_collapseBody: body});
document.querySelector<HTMLElement>("#app")!.append(collapse.getElement());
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
| `CLICK` | کلیک | کالبکک هنگام کلیک روی عنوان آکاردئون | `componentArgs.IS_OPEN (وضعیت بازبودن)` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `SELECT_MENU_ITEM` | انتخاب گزینهٔ منو | هنگام انتخاب یکی از عملیات MenuMore سربرگ فراخوانی می‌شود | `dataArgs.ITEM` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |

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
| `prop_collapseBorderBackground` | پس‌زمینه حاشیه | string \| null | رنگ پس‌زمینه حاشیه عنوان |
| `prop_collapseBorderClass` | کلاس حاشیه | string[] | کلاس‌های CSS اعمال شده روی حاشیه عنوان |
| `prop_collapseBorderStyles` | استایل حاشیه | Record<string, string> | استایل‌های CSS اعمال شده روی حاشیه عنوان |
| `prop_collapseBorderColor` | رنگ حاشیه | string \| null | رنگ border حاشیه عنوان |
| `prop_collapseBorderWidth` | ضخامت حاشیه | UtilConst.Sizes \| number | ضخامت border حاشیه عنوان |
| `prop_collapseBorderRadius` | شعاع حاشیه | UtilConst.Sizes \| number | شعاع گوشه‌های حاشیه عنوان |
| `prop_collapseBorderMinWidth` | حداقل عرض حاشیه | string \| null | حداقل عرض حاشیه عنوان |
| `prop_collapseIconClass` | کلاس آیکون | string[] | کلاس‌های CSS اعمال شده روی آیکون |
| `prop_collapseIconStyles` | استایل آیکون | Record<string, string> | استایل‌های CSS اعمال شده روی آیکون |
| `prop_collapseTitleStyles` | استایل عنوان | Record<string, string> | استایل‌های CSS اعمال شده روی عنوان |
| `prop_collapseTitleClass` | کلاس عنوان | string[] | کلاس‌های CSS اعمال شده روی عنوان |
| `prop_collapseTitleColor` | رنگ عنوان | string \| null | رنگ متن عنوان |
| `prop_collapseArrowStyles` | استایل فلش | Record<string, string> | استایل‌های CSS اعمال شده روی فلش |
| `prop_collapseArrowClass` | کلاس فلش | string[] | کلاس‌های CSS اعمال شده روی فلش |
| `prop_collapseBodyStyles` | استایل بدنه | Record<string, string> | استایل‌های CSS اعمال شده روی بدنه |
| `prop_bodyBackgroundColor` | رنگ زمینه بدنه | string \| null | رنگ زمینه اعمال شده روی بدنه آکوردئون |
| `prop_collapseBodyClass` | کلاس بدنه | string[] | کلاس‌های CSS اعمال شده روی بدنه |
| `prop_collapseBodyBorderColor` | رنگ حاشیه بدنه | string \| null | رنگ border بدنه آکاردئون |
| `prop_collapseBodyBorderWidth` | ضخامت حاشیه بدنه | UtilConst.Sizes \| number | ضخامت border بدنه آکاردئون |
| `prop_collapseBodyBorderRadius` | شعاع حاشیه بدنه | UtilConst.Sizes \| number | شعاع گوشه‌های بدنه آکاردئون |

## لینک‌های مرتبط

این بخش مسیرهای قابل استفاده برای مطالعهٔ مستندات و دریافت metadata یا source نسخهٔ منتشرشده را نگه می‌دارد.

### مستندات مصرف‌کننده

- [راهنمای lazy framework](../../../README.md#lazy-loading) — بارگذاری component و metadata مسیر.
- [فهرست کامپوننت‌ها](../../README.md) — پیدا کردن راهنماهای مرتبط.
- [راهنمای component discovery برای MCP](../../../../mcp/component-discovery.md) — قرارداد manifest و discovery.

### منابع MCP

- سند همین component: `component-manager://consumer-docs/consumer.components.contents.collapse.collapse`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentCollapse/props` |
| `methods` | `component-manager://source/components/componentCollapse/methods` |
| `schemas` | `component-manager://source/components/componentCollapse/schemas` |
| `main` | `component-manager://source/components/componentCollapse/main` |
| `definition` | `component-manager://source/components/componentCollapse/definition` |
