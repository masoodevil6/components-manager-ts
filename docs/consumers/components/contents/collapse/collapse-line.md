# Collapse Line (`componentCollapseLine`)

خط جداکننده با عنوان و فلش اختیاری نمایش می‌دهد. می‌توان آن را فقط جداکننده نگه داشت یا body آن را باز و بسته کرد.

## خلاصهٔ مصرف‌کننده

`component_collapse_line` · slug: `collapse-line` · نسخهٔ `v1.0.0` · Lazy path: `Framework.UI.Category.UI.Contents.CollapseLine` · **Content Components → Collapse** (`contents → collapse`).

```json
{"componentId":"component_collapse_line","name":"componentCollapseLine","version":"v1.0.0","slug":"collapse-line","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Contents.CollapseLine","loadMethod":"load","methods":["CLICK"]}
```

## دسته‌بندی

**Content Components → Collapse**
شناسه‌ها: `contents → collapse`.

## Propها و callback

| Prop | نوع | پیش‌فرض | رفتار |
|---|---|---:|---|
| `prop_collapseLineCanCollapse` | `boolean` | `false` | فعال‌کردن کنترل باز/بسته. |
| `prop_collapseLineBodyIsOpen` | `boolean` | `false` | وضعیت آغازین body. |
| `prop_collapseLineTitle` | `string \| null` | `null` | عنوان روی خط. |
| `prop_collapseLineBody` | محتوای قابل رندر یا `null` | `null` | محتوای body. |
| `prop_lineBackground` | `string \| null` | رنگ primary grade 1 | رنگ خط. |
| `prop_isCenter` | `boolean` | `true` | true مرکزگرا؛ false با جهت متن صفحه هماهنگ می‌شود. |
| `prop_collapseLineThickness` | `number \| string` | `1` | ضخامت خط. |

`CLICK` هنگام تغییر وضعیت بازشدن، `componentArgs.IS_OPEN` را گزارش می‌کند.

## مثال‌های ثبت‌شده

### Default (`collapse_line_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createLine = await Framework.UI.Category.UI.Contents.CollapseLine.load();
const line = createLine({prop_collapseLineStyles: {marginBlock: "1rem"}});
document.querySelector<HTMLElement>("#app")!.append(line.getElement());
```

### Labeled (`collapse_line_labeled`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createLine = await Framework.UI.Category.UI.Contents.CollapseLine.load();
const line = createLine({prop_collapseLineTitle: "Account details", prop_lineBackground: "#cbd5e1", prop_collapseLineStyles: {marginBlock: "1rem"}});
document.querySelector<HTMLElement>("#app")!.append(line.getElement());
```

### Body always visible (`collapse_line_body_always_visible`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createLine = await Framework.UI.Category.UI.Contents.CollapseLine.load();
const body = document.createElement("p"); body.textContent = "This body stays visible because collapse is disabled.";
const line = createLine({prop_collapseLineTitle: "Always visible content", prop_collapseLineBody: body, prop_collapseLineStyles: {marginBlock: "1rem"}});
document.querySelector<HTMLElement>("#app")!.append(line.getElement());
```

### Collapsible (`collapse_line_collapsible`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createLine = await Framework.UI.Category.UI.Contents.CollapseLine.load();
const body = document.createElement("p"); body.textContent = "This content opens and closes from the divider control.";
const line = createLine({prop_collapseLineCanCollapse: true, prop_collapseLineTitle: "Advanced settings", prop_collapseLineBody: body, prop_collapseLineStyles: {marginBlock: "1rem"}}, {
  CLICK: (_event, _dataArgs, args) => console.info("CollapseLine open:", args?.IS_OPEN)
});
document.querySelector<HTMLElement>("#app")!.append(line.getElement());
```

### Direction aligned (`collapse_line_direction_aligned`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createLine = await Framework.UI.Category.UI.Contents.CollapseLine.load();
const body = document.createElement("p"); body.textContent = "This section follows the active text direction.";
const line = createLine({prop_isCenter: false, prop_collapseLineCanCollapse: true, prop_collapseLineTitle: "Advanced settings", prop_collapseLineBody: body, prop_collapseLineStyles: {marginBlock: "1rem"}});
document.querySelector<HTMLElement>("#app")!.append(line.getElement());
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
| `CLICK` | کلیک | فراخوانی هنگام تغییر وضعیت بدنه | `componentArgs.IS_OPEN (وضعیت بازبودن)` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |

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
| `prop_collapseLineClass` | کلاس‌های جداکننده | string[] | کلاس‌های ظرف جداکننده |
| `prop_collapseLineStyles` | استایل‌های جداکننده | Record<string, string> | استایل‌های ظرف جداکننده |
| `prop_collapseLineTitleClass` | کلاس‌های عنوان | string[] | کلاس‌های عنوان یا کنترل بازشو |
| `prop_collapseLineTitleStyles` | استایل‌های عنوان | Record<string, string> | استایل‌های عنوان یا کنترل بازشو |
| `prop_collapseLineBodyClass` | کلاس‌های بدنه | string[] | کلاس‌های ظرف بدنه |
| `prop_collapseLineBodyStyles` | استایل‌های بدنه | Record<string, string> | استایل‌های ظرف بدنه |
| `prop_collapseLineArrowClass` | کلاس‌های فلش | string[] | کلاس‌های فلش وضعیت باز و بسته |
| `prop_collapseLineArrowStyles` | استایل‌های فلش | Record<string, string> | استایل‌های فلش وضعیت باز و بسته |

## لینک‌های مرتبط

این بخش مسیرهای قابل استفاده برای مطالعهٔ مستندات و دریافت metadata یا source نسخهٔ منتشرشده را نگه می‌دارد.

### مستندات مصرف‌کننده

- [راهنمای lazy framework](../../../README.md#lazy-loading) — بارگذاری component و metadata مسیر.
- [فهرست کامپوننت‌ها](../../README.md) — پیدا کردن راهنماهای مرتبط.
- [راهنمای component discovery برای MCP](../../../../mcp/component-discovery.md) — قرارداد manifest و discovery.

### منابع MCP

- سند همین component: `component-manager://consumer-docs/consumer.components.contents.collapse.collapse-line`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentCollapseLine/props` |
| `methods` | `component-manager://source/components/componentCollapseLine/methods` |
| `schemas` | `component-manager://source/components/componentCollapseLine/schemas` |
| `main` | `component-manager://source/components/componentCollapseLine/main` |
| `definition` | `component-manager://source/components/componentCollapseLine/definition` |
