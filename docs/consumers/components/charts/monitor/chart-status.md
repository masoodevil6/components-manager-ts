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
