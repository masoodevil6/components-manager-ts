# Recycler View (`componentRecyclerView`)

یک فهرست از عناصر را با چیدمان افقی یا عمودی رندر می‌کند. عناصر می‌توانند nodeهای DOM یا عنصرهای reactive حاصل از کامپوننت‌های دیگر باشند.

## خلاصهٔ مصرف‌کننده

`component_recycler_view` · slug: `recycler-view` · نسخهٔ `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Contents.RecyclerView` · **Content Components** (`contents`).

```json
{"componentId":"component_recycler_view","name":"componentRecyclerView","version":"v1.0.0","slug":"recycler-view","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Contents.RecyclerView","loadMethod":"load","methods":[]}
```

## دسته‌بندی

**Content Components**
شناسه‌ها: `contents`.

## استفادهٔ پایه

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const items = ["Item 1", "Item 2", "Item 3"].map((text) => {
  const item = document.createElement("section");
  item.textContent = text;
  item.className = "border-end border-dark px-2";
  return item;
});
const list = await Framework.UI.Category.UI.Contents.RecyclerView.load({
  prop_formDirection: "horizontal",
  prop_formComponents: items
});

document.querySelector<HTMLElement>("#app")!.append(list.getElement());
```

## Propها

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_formComponents` | `unknown[]` | `[]` | عناصر فرزند به ترتیبی که باید رندر شوند. |
| `prop_formDirection` | `"vertical" \| "vertical_reverse" \| "horizontal" \| "horizontal_reverse"` | `"vertical"` | جهت و ترتیب چیدمان. |
| `prop_formClass` | `string[]` | `[]` | کلاس‌های container. |
| `prop_formStyles` | `Record<string,string>` | `{}` | styleهای container. |

## مثال‌های ثبت‌شده

### Horizontal (`recycler_view_horizontal`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const items = ["Item 1", "Item 2", "Item 3"].map((text) => {
  const item = document.createElement("section");
  item.textContent = text;
  item.className = "border-end border-dark px-2";
  return item;
});
const list = await Framework.UI.Category.UI.Contents.RecyclerView.load({
  prop_formDirection: "horizontal",
  prop_formComponents: items
});
document.querySelector<HTMLElement>("#app")!.append(list.getElement());
```

### Vertical (`recycler_view_vertical`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const items = ["Item 1", "Item 2", "Item 3"].map((text) => {
  const item = document.createElement("section");
  item.textContent = text;
  item.className = "border-bottom border-dark py-2";
  return item;
});
const list = await Framework.UI.Category.UI.Contents.RecyclerView.load({
  prop_formDirection: "vertical",
  prop_formComponents: items
});
document.querySelector<HTMLElement>("#app")!.append(list.getElement());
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
| — | بدون رویداد عمومی | این کامپوننت callback عمومی در API مصرف‌کننده ثبت نمی‌کند. | — | — |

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

- سند همین component: `component-manager://consumer-docs/consumer.components.contents.recycler-view.recycler-view`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentRecyclerView/props` |
| `methods` | `component-manager://source/components/componentRecyclerView/methods` |
| `schemas` | `component-manager://source/components/componentRecyclerView/schemas` |
| `main` | `component-manager://source/components/componentRecyclerView/main` |
| `definition` | `component-manager://source/components/componentRecyclerView/definition` |
