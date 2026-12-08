# Chart Status (`componentChartStatus`)

وضعیت فعلی را روی ردیفی از سطح‌ها نشان می‌دهد. ترتیب `prop_status` ترتیب سطح‌هاست؛ مقدار انتخاب‌شده باید یکی از `id`ها باشد و رنگ، عنوان و توضیح همان وضعیت را نمایش می‌دهد.

## خلاصهٔ مصرف‌کننده

`component_chart_status` · slug: `chart-status` · نسخهٔ `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Charts.Monitor.ChartStatus` · **Charts → Monitor** (`charts → monitor`).

```json
{"componentId":"component_chart_status","name":"componentChartStatus","version":"v1.0.0","slug":"chart-status","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Charts.Monitor.ChartStatus","loadMethod":"load","methods":[]}
```

## دسته‌بندی

**Charts → Monitor**
شناسه‌ها: `charts → monitor`.

## استفادهٔ پایه

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const createChartStatus = await Framework.UI.Category.UI.Charts.Monitor.ChartStatus.load();
const chart = createChartStatus({
  prop_status: [
    {id: "good", title: "Good", color: "#198754", description: "Within the target range"},
    {id: "very-good", title: "Very good", color: "#0d6efd", description: "Better than the target"},
    {id: "excellent", title: "Excellent", color: "#6f42c1", description: "Well below the target"}
  ],
  prop_value: "good"
});
document.querySelector<HTMLElement>("#app")!.append(chart.getElement());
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
| `prop_status` | `{id: string, title?: string, color: string, description?: string}[]` | `[]` | سطح‌ها به ترتیب از وضعیت پایین به بالا. |
| `prop_value` | `string \| null` | `null` | شناسهٔ وضعیت فعلی. مقدار ناموجود یا `null` حالت خالی می‌سازد. |

## مثال‌های ثبت‌شده

### Good (`chart_status_good`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createStatus = await Framework.UI.Category.UI.Charts.Monitor.ChartStatus.load();
const chart = createStatus({prop_status: [
  {id: "good", title: "Good", color: "#198754", description: "Within the target range"},
  {id: "very-good", title: "Very good", color: "#0d6efd", description: "Better than the target"},
  {id: "excellent", title: "Excellent", color: "#6f42c1", description: "Well below the target"}
], prop_value: "good"});
document.querySelector<HTMLElement>("#app")!.append(chart.getElement());
```

### Very good (`chart_status_very_good`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createStatus = await Framework.UI.Category.UI.Charts.Monitor.ChartStatus.load();
const chart = createStatus({prop_status: [
  {id: "good", title: "Good", color: "#198754", description: "Within the target range"},
  {id: "very-good", title: "Very good", color: "#0d6efd", description: "Better than the target"},
  {id: "excellent", title: "Excellent", color: "#6f42c1", description: "Well below the target"}
], prop_value: "very-good"});
document.querySelector<HTMLElement>("#app")!.append(chart.getElement());
```

### Excellent (`chart_status_excellent`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createStatus = await Framework.UI.Category.UI.Charts.Monitor.ChartStatus.load();
const chart = createStatus({prop_status: [
  {id: "good", title: "Good", color: "#198754", description: "Within the target range"},
  {id: "very-good", title: "Very good", color: "#0d6efd", description: "Better than the target"},
  {id: "excellent", title: "Excellent", color: "#6f42c1", description: "Well below the target"}
], prop_value: "excellent"});
document.querySelector<HTMLElement>("#app")!.append(chart.getElement());
```

### Empty (`chart_status_empty`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createStatus = await Framework.UI.Category.UI.Charts.Monitor.ChartStatus.load();
const chart = createStatus({});
document.querySelector<HTMLElement>("#app")!.append(chart.getElement());
```

### Reactive (`chart_status_reactive`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const [createStatus, createButton] = await Promise.all([
  Framework.UI.Category.UI.Charts.Monitor.ChartStatus.load(), Framework.UI.Category.UI.Simples.Button.load()
]);
const statuses = [
  {id: "good", title: "Good", color: "#198754", description: "Within the target range"},
  {id: "very-good", title: "Very good", color: "#0d6efd", description: "Better than the target"},
  {id: "excellent", title: "Excellent", color: "#6f42c1", description: "Well below the target"}
];
const chart = createStatus({prop_status: statuses, prop_value: "good"});
const states = ["good", "very-good", "excellent"];
let index = 0;
const button = createButton({prop_btnTitle: "Next status"}, {CLICK: () => { index = (index + 1) % states.length; chart.set("prop_value", states[index]); }});
const host = document.createElement("div"); host.append(chart.getElement(), button.getElement());
document.querySelector<HTMLElement>("#app")!.append(host);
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

- سند همین component: `component-manager://consumer-docs/consumer.components.charts.monitor.chart-status`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentChartStatus/props` |
| `methods` | `component-manager://source/components/componentChartStatus/methods` |
| `schemas` | `component-manager://source/components/componentChartStatus/schemas` |
| `main` | `component-manager://source/components/componentChartStatus/main` |
| `definition` | `component-manager://source/components/componentChartStatus/definition` |
