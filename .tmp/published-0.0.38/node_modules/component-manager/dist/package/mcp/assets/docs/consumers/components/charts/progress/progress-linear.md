# Progress Linear (`componentProgressLinear`)

پیشرفت یک کار را به‌شکل نوار افقی نمایش می‌دهد. با مقدار `null` حالت indeterminate ساخته می‌شود؛ وضعیت success یا error و رنگ track/fill هم قابل تنظیم است.

## خلاصهٔ مصرف‌کننده

`component_progress_linear` · slug: `progress-linear` · نسخهٔ `v1.0.0`  
مسیر اصلی: `Framework.UI.Category.UI.Charts.Progress.ProgressLinear` · **Charts → Progress** (`charts → progress`). مسیر `Framework.UI.Category.UI.Charts.ProgressLinear` نیز alias عمومی است.

```json
{"componentId":"component_progress_linear","name":"componentProgressLinear","version":"v1.0.0","slug":"progress-linear","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Charts.Progress.ProgressLinear","loadMethod":"load","methods":[]}
```

## دسته‌بندی

**Charts → Progress**
شناسه‌ها: `charts → progress`.

## استفادهٔ پایه

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const createProgress = await Framework.UI.Category.UI.Charts.Progress.ProgressLinear.load();
const progress = createProgress({
  prop_title: "Uploading",
  prop_value: 65,
  prop_min: 0,
  prop_max: 100,
  prop_statusText: "65% complete"
});
document.querySelector<HTMLElement>("#app")!.append(progress.getElement());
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
| `prop_value` | `number \| null` | `null` | مقدار فعلی؛ `null` حالت indeterminate است. |
| `prop_min` / `prop_max` | `number` | `0` / `100` | بازهٔ مقدار پیشرفت. |
| `prop_title` | `string` | `""` | عنوان قابل‌مشاهده. |
| `prop_accessibleLabel` | `string` | `"Progress"` | نام دسترس‌پذیر progress. |
| `prop_statusText` | `string` | `""` | متن تکمیلی وضعیت. |
| `prop_status` | `"running" \| "success" \| "error"` | `"running"` | حالت فرایند. |
| `prop_showValue` | `boolean` | `true` | نمایش مقدار عددی. |
| `prop_trackColor` / `prop_fillColor` | `string \| null` | `null` | رنگ مسیر و قسمت تکمیل‌شده؛ `null` از رنگ پیش‌فرض وضعیت استفاده می‌کند. |
| `prop_progressClass` / `prop_progressStyles` | `string[]` / `Record<string, string>` | `[]` / `{}` | کلاس و style ریشهٔ progress. |

## مثال‌های ثبت‌شده

### Determinate (`progress_linear_determinate`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createProgress = await Framework.UI.Category.UI.Charts.Progress.ProgressLinear.load();
const progress = createProgress({prop_title: "Uploading", prop_value: 65});
document.querySelector<HTMLElement>("#app")!.append(progress.getElement());
```

### Indeterminate (`progress_linear_indeterminate`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createProgress = await Framework.UI.Category.UI.Charts.Progress.ProgressLinear.load();
const progress = createProgress({prop_title: "Loading", prop_statusText: "Please wait"});
document.querySelector<HTMLElement>("#app")!.append(progress.getElement());
```

### Error (`progress_linear_error`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createProgress = await Framework.UI.Category.UI.Charts.Progress.ProgressLinear.load();
const progress = createProgress({prop_title: "Upload failed", prop_status: "error", prop_value: 45});
document.querySelector<HTMLElement>("#app")!.append(progress.getElement());
```

### Reactive (`progress_linear_reactive`)

مثال داخلی از Observable استفاده می‌کند؛ مصرف‌کنندهٔ lazy می‌تواند مقدار را با `set` به‌روز کند.

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const [createProgress, createButton] = await Promise.all([
  Framework.UI.Category.UI.Charts.Progress.ProgressLinear.load(), Framework.UI.Category.UI.Simples.Button.load()
]);
const progress = createProgress({prop_title: "Processing", prop_value: 0});
let value = 0;
const button = createButton({prop_btnTitle: "Advance"}, {CLICK: () => { value = (value + 25) % 125; progress.set("prop_value", value); }});
const host = document.createElement("div"); host.append(progress.getElement(), button.getElement());
document.querySelector<HTMLElement>("#app")!.append(host);
```

### RTL (`progress_linear_rtl`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createProgress = await Framework.UI.Category.UI.Charts.Progress.ProgressLinear.load();
const progress = createProgress({prop_title: "پیشرفت", prop_value: 70, styles: {direction: "rtl"}});
document.querySelector<HTMLElement>("#app")!.append(progress.getElement());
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

- سند همین component: `component-manager://consumer-docs/consumer.components.charts.progress.progress-linear`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentProgressLinear/props` |
| `methods` | `component-manager://source/components/componentProgressLinear/methods` |
| `schemas` | `component-manager://source/components/componentProgressLinear/schemas` |
| `main` | `component-manager://source/components/componentProgressLinear/main` |
| `definition` | `component-manager://source/components/componentProgressLinear/definition` |
