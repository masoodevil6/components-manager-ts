# Chart Liner (`componentChartLiner`)

مجموعه‌ای از سری‌های چندمحوره را نمایش می‌دهد. هر نقطه با شناسهٔ محورهای `x` و مقدار متنی `y` مشخص می‌شود؛ جهت، انیمیشن و نمایش tabهای فیلتر را می‌توان تنظیم کرد.

## خلاصهٔ مصرف‌کننده

`component_chart_liner` · slug: `chart-liner` · نسخهٔ `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Charts.Charts.ChartLiner` · **Charts → Charts** (`charts → charts`).

```json
{"componentId":"component_chart_liner","name":"componentChartLiner","version":"v1.0.0","slug":"chart-liner","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Charts.Charts.ChartLiner","loadMethod":"load","methods":[]}
```

## دسته‌بندی

**Charts → Charts**
شناسه‌ها: `charts → charts`.

## استفادهٔ پایه

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const createChart = await Framework.UI.Category.UI.Charts.Charts.ChartLiner.load();
const chart = createChart({
  prop_axis: [{id: "setup", value: "Setup"}, {id: "render", value: "Render"}],
  prop_x_title: "Scenario",
  prop_y_title: "Relative result",
  prop_value: [{
    id: "current", title: "Current", color: "#0d6efd", description: "Current run",
    value: [{x: "setup", y: "low"}, {x: "render", y: "high"}]
  }]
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
| `prop_axis` | `{id: string, value?: string}[]` | `[]` | محورهای مرتب‌شده که `id` هر نقطه به آن‌ها ارجاع می‌دهد. |
| `prop_x_title` / `prop_y_title` | `string` | `""` / `""` | عنوان محورهای افقی و عمودی. |
| `prop_direction` | `"horizontal" \| "vertical"` | `"vertical"` | جهت نمودار. |
| `prop_animation` | `"none" \| "fade" \| "draw"` | `"none"` | انیمیشن رسم یا نمایش سری‌ها. |
| `prop_value` | `ChartLinerSeries[]` | `[]` | سری‌ها با شکل `{id, title, color, description, value: {x, y}[]}`. `x` باید به شناسهٔ محور اشاره کند. |
| `prop_tabsShow` | `boolean` | `false` | نمایش tabهای کنترل/فیلتر سری‌ها. |

## مثال‌های ثبت‌شده

### Default (`chart_liner_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createChart = await Framework.UI.Category.UI.Charts.Charts.ChartLiner.load();
const axis = [{id: "setup", value: "Setup"}, {id: "measure", value: "Measure"}, {id: "render", value: "Render"}, {id: "dispose", value: "Dispose"}];
const chart = createChart({prop_axis: axis, prop_x_title: "Scenario", prop_y_title: "Relative result", prop_value: [
  {id: "current", title: "Current", color: "#0d6efd", description: "Current run", value: [{x: "setup", y: "low"}, {x: "measure", y: "medium"}, {x: "render", y: "high"}, {x: "dispose", y: "low"}]},
  {id: "baseline", title: "Baseline", color: "#198754", description: "Reference run", value: [{x: "setup", y: "medium"}, {x: "measure", y: "high"}, {x: "render", y: "high"}, {x: "dispose", y: "medium"}]}
]});
document.querySelector<HTMLElement>("#app")!.append(chart.getElement());
```

### Horizontal (`chart_liner_horizontal`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createChart = await Framework.UI.Category.UI.Charts.Charts.ChartLiner.load();
const chart = createChart({
  prop_axis: [{id: "setup", value: "Setup"}, {id: "measure", value: "Measure"}, {id: "render", value: "Render"}, {id: "dispose", value: "Dispose"}],
  prop_x_title: "Scenario", prop_y_title: "Relative result", prop_direction: "horizontal",
  prop_value: [
    {id: "current", title: "Current", color: "#0d6efd", description: "Current run", value: [{x: "setup", y: "low"}, {x: "measure", y: "medium"}, {x: "render", y: "high"}, {x: "dispose", y: "low"}]},
    {id: "baseline", title: "Baseline", color: "#198754", description: "Reference run", value: [{x: "setup", y: "medium"}, {x: "measure", y: "high"}, {x: "render", y: "high"}, {x: "dispose", y: "medium"}]}
  ]
});
document.querySelector<HTMLElement>("#app")!.append(chart.getElement());
```

### Animation (`chart_liner_animation`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createChart = await Framework.UI.Category.UI.Charts.Charts.ChartLiner.load();
const chart = createChart({
  prop_axis: [{id: "setup", value: "Setup"}, {id: "measure", value: "Measure"}, {id: "render", value: "Render"}, {id: "dispose", value: "Dispose"}],
  prop_x_title: "Scenario", prop_y_title: "Relative result", prop_animation: "draw",
  prop_value: [{id: "current", title: "Current", color: "#0d6efd", description: "Current run", value: [{x: "setup", y: "low"}, {x: "measure", y: "medium"}, {x: "render", y: "high"}, {x: "dispose", y: "low"}]}]
});
document.querySelector<HTMLElement>("#app")!.append(chart.getElement());
```

### Filter tabs (`chart_liner_filter_reactive`)

نمونهٔ ثبت‌شده tabهای سری‌ها را با انیمیشن fade روشن می‌کند.

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createChart = await Framework.UI.Category.UI.Charts.Charts.ChartLiner.load();
const chart = createChart({
  prop_axis: [{id: "setup", value: "Setup"}, {id: "measure", value: "Measure"}, {id: "render", value: "Render"}, {id: "dispose", value: "Dispose"}],
  prop_x_title: "Scenario", prop_y_title: "Relative result", prop_animation: "fade", prop_tabsShow: true,
  prop_value: [
    {id: "current", title: "Current", color: "#0d6efd", description: "Current run", value: [{x: "setup", y: "low"}, {x: "measure", y: "medium"}, {x: "render", y: "high"}, {x: "dispose", y: "low"}]},
    {id: "baseline", title: "Baseline", color: "#198754", description: "Reference run", value: [{x: "setup", y: "medium"}, {x: "measure", y: "high"}, {x: "render", y: "high"}, {x: "dispose", y: "medium"}]}
  ]
});
document.querySelector<HTMLElement>("#app")!.append(chart.getElement());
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

- سند همین component: `component-manager://consumer-docs/consumer.components.charts.charts.chart-liner`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentChartLiner/props` |
| `methods` | `component-manager://source/components/componentChartLiner/methods` |
| `schemas` | `component-manager://source/components/componentChartLiner/schemas` |
| `main` | `component-manager://source/components/componentChartLiner/main` |
| `definition` | `component-manager://source/components/componentChartLiner/definition` |
