# Chart Metric Gauge (`componentChartMetricGauge`)

شاخص عددی را روی بازهٔ `min` تا `max` نمایش می‌دهد و مقدار را با bandهای مرتب و غیرهم‌پوشان رنگ‌بندی می‌کند. اگر مقدار بیرون بازه باشد، مقدار عددی بیرون از محدوده نمایش داده می‌شود؛ برای مقدار `null` حالت unavailable نشان داده می‌شود.

## خلاصهٔ مصرف‌کننده

`component_chart_metric_gauge` · slug: `chart-metric-gauge` · نسخهٔ `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Charts.Monitor.Gauge` · **Charts → Monitor** (`charts → monitor`).

```json
{"componentId":"component_chart_metric_gauge","name":"componentChartMetricGauge","version":"v1.0.0","slug":"chart-metric-gauge","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Charts.Monitor.Gauge","loadMethod":"load","methods":[]}
```

## دسته‌بندی

**Charts → Monitor**
شناسه‌ها: `charts → monitor`.

## استفادهٔ پایه

هر band به شکل `{id, label, from, to, color?}` است. بازه‌ها باید از پایین به بالا باشند و هم‌پوشانی نداشته باشند.

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const createGauge = await Framework.UI.Category.UI.Charts.Monitor.Gauge.load();
const gauge = createGauge({
  prop_title: "Request latency",
  prop_value: 420,
  prop_unit: "ms",
  prop_min: 0,
  prop_max: 1500,
  prop_bands: [
    {id: "good", label: "Good", from: 0, to: 500, color: "#198754"},
    {id: "moderate", label: "Moderate", from: 500, to: 1000, color: "#ffc107"},
    {id: "poor", label: "Needs attention", from: 1000, to: 1500, color: "#dc3545"}
  ]
});
document.querySelector<HTMLElement>("#app")!.append(gauge.getElement());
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
| `prop_title` | `string` | `""` | عنوان شاخص. |
| `prop_value` | `number \| null` | `null` | مقدار فعلی. |
| `prop_unit` | `string` | `""` | واحد مقدار. |
| `prop_min` / `prop_max` | `number \| null` | `null` / `null` | کران پایین و بالای مقیاس. برای مقدار عددی باید هر دو تنظیم شوند و `min < max` باشد. |
| `prop_bands` | `MetricBand[]` | `[]` | رنگ‌بندی محدوده‌ها؛ هر band شامل `id`, `label`, `from`, `to` و رنگ اختیاری است. |
| `prop_valueText` | `string \| null` | `null` | متن جایگزین مقدار. |
| `prop_unavailableText` | `string \| null` | `null` | متن حالت unavailable. |
| `prop_chartClass` / `prop_chartStyles` | `string[]` / `Record<string, string>` | `[]` / `{}` | کلاس و style ریشهٔ نمودار. |

## مثال‌های ثبت‌شده

### Good (`gauge_good`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createGauge = await Framework.UI.Category.UI.Charts.Monitor.Gauge.load();
const gauge = createGauge({prop_title: "Example", prop_value: 420, prop_unit: "ms", prop_min: 0, prop_max: 1500, prop_bands: [
  {id: "good", label: "Good", from: 0, to: 500, color: "#198754"},
  {id: "moderate", label: "Moderate", from: 500, to: 1000, color: "#ffc107"},
  {id: "poor", label: "Needs attention", from: 1000, to: 1500, color: "#dc3545"}
]});
document.querySelector<HTMLElement>("#app")!.append(gauge.getElement());
```

### Boundary (`gauge_boundary`)

مقدار 500 روی مرز band اول/دوم قرار می‌گیرد.

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createGauge = await Framework.UI.Category.UI.Charts.Monitor.Gauge.load();
const gauge = createGauge({prop_title: "Example", prop_value: 500, prop_unit: "ms", prop_min: 0, prop_max: 1500, prop_bands: [
  {id: "good", label: "Good", from: 0, to: 500, color: "#198754"},
  {id: "moderate", label: "Moderate", from: 500, to: 1000, color: "#ffc107"},
  {id: "poor", label: "Needs attention", from: 1000, to: 1500, color: "#dc3545"}
]});
document.querySelector<HTMLElement>("#app")!.append(gauge.getElement());
```

### Outside range (`gauge_outside`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createGauge = await Framework.UI.Category.UI.Charts.Monitor.Gauge.load();
const gauge = createGauge({prop_title: "Example", prop_value: 1800, prop_unit: "ms", prop_min: 0, prop_max: 1500, prop_bands: [
  {id: "good", label: "Good", from: 0, to: 500, color: "#198754"},
  {id: "moderate", label: "Moderate", from: 500, to: 1000, color: "#ffc107"},
  {id: "poor", label: "Needs attention", from: 1000, to: 1500, color: "#dc3545"}
]});
document.querySelector<HTMLElement>("#app")!.append(gauge.getElement());
```

### Unavailable (`gauge_unavailable`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createGauge = await Framework.UI.Category.UI.Charts.Monitor.Gauge.load();
const gauge = createGauge({prop_title: "Example", prop_value: null, prop_unit: "ms", prop_min: 0, prop_max: 1500, prop_bands: [
  {id: "good", label: "Good", from: 0, to: 500, color: "#198754"},
  {id: "moderate", label: "Moderate", from: 500, to: 1000, color: "#ffc107"},
  {id: "poor", label: "Needs attention", from: 1000, to: 1500, color: "#dc3545"}
]});
document.querySelector<HTMLElement>("#app")!.append(gauge.getElement());
```

### Higher is better (`gauge_higher_is_better`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createGauge = await Framework.UI.Category.UI.Charts.Monitor.Gauge.load();
const gauge = createGauge({prop_title: "Higher is better", prop_value: 80, prop_unit: "%", prop_min: 0, prop_max: 100, prop_bands: [
  {id: "low", label: "Needs attention", from: 0, to: 50},
  {id: "high", label: "Good", from: 50, to: 100}
]});
document.querySelector<HTMLElement>("#app")!.append(gauge.getElement());
```

### Gap (`gauge_gap`)

در این مثال مقدار در بازهٔ تعریف‌شدهٔ هیچ bandای نیست.

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createGauge = await Framework.UI.Category.UI.Charts.Monitor.Gauge.load();
const gauge = createGauge({prop_title: "No matching band", prop_value: 30, prop_min: 0, prop_max: 100, prop_bands: [
  {id: "high", label: "High", from: 50, to: 100}
]});
document.querySelector<HTMLElement>("#app")!.append(gauge.getElement());
```

### RTL (`gauge_rtl`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createGauge = await Framework.UI.Category.UI.Charts.Monitor.Gauge.load();
const gauge = createGauge({
  styles: {direction: "rtl"}, prop_title: "زمان بارگذاری", prop_value: 420, prop_unit: "ms", prop_min: 0, prop_max: 1500,
  prop_bands: [
    {id: "good", label: "Good", from: 0, to: 500, color: "#198754"},
    {id: "moderate", label: "Moderate", from: 500, to: 1000, color: "#ffc107"},
    {id: "poor", label: "Needs attention", from: 1000, to: 1500, color: "#dc3545"}
  ]
});
document.querySelector<HTMLElement>("#app")!.append(gauge.getElement());
```

### Reactive (`gauge_reactive`)

نمونهٔ داخلی از Observable استفاده می‌کند؛ در lazy facade عمومی، همان مقدار را می‌توان با `set` به‌روز کرد.

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const [createGauge, createButton] = await Promise.all([
  Framework.UI.Category.UI.Charts.Monitor.Gauge.load(), Framework.UI.Category.UI.Simples.Button.load()
]);
const gauge = createGauge({prop_title: "Reactive example", prop_value: 250, prop_unit: "ms", prop_min: 0, prop_max: 1500, prop_bands: [
  {id: "good", label: "Good", from: 0, to: 500, color: "#198754"},
  {id: "moderate", label: "Moderate", from: 500, to: 1000, color: "#ffc107"},
  {id: "poor", label: "Needs attention", from: 1000, to: 1500, color: "#dc3545"}
]});
let value = 250;
const button = createButton({prop_btnTitle: "Change value"}, {CLICK: () => { value = (value + 250) % 1750; gauge.set("prop_value", value); }});
const host = document.createElement("div"); host.append(gauge.getElement(), button.getElement());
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

- سند همین component: `component-manager://consumer-docs/consumer.components.charts.monitor.chart-metric-gauge`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentChartMetricGauge/props` |
| `methods` | `component-manager://source/components/componentChartMetricGauge/methods` |
| `schemas` | `component-manager://source/components/componentChartMetricGauge/schemas` |
| `main` | `component-manager://source/components/componentChartMetricGauge/main` |
| `definition` | `component-manager://source/components/componentChartMetricGauge/definition` |
