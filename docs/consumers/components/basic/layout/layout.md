# Layout (`componentLayout`)

فرزندان را در grid دوازده‌ستونه قرار می‌دهد. عرض پیش‌فرض هر آیتم از `prop_col` می‌آید و مقدار `col` در هر آیتم می‌تواند آن را برای همان ردیف override کند.

## خلاصهٔ مصرف‌کننده

`component_layout` · slug: `layout` · نسخهٔ `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Basic.Layout` · **Basic Components** (`basic → layout`).

```json
{"componentId":"component_layout","name":"componentLayout","version":"v1.0.0","slug":"layout","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Basic.Layout","loadMethod":"load","methods":[]}
```

## دسته‌بندی

**Basic Components**
شناسه‌ها: `basic → layout`.

## استفادهٔ پایه

`prop_layoutContent` هر ردیف را با `{content, col?, class?, styles?}` می‌گیرد. `col: null` از مقدار `prop_col` استفاده می‌کند؛ در حالت `CUSTOM` عرض را با کلاس یا style تعیین کنید.

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const layout = await Framework.UI.Category.UI.Basic.Layout.load({
  prop_col: "COL_6",
  prop_layoutContent: [
    {content: Object.assign(document.createElement("div"), {textContent: "First column"}), col: null, class: ["p-2"]},
    {content: Object.assign(document.createElement("div"), {textContent: "Second column"}), col: null, class: ["p-2"]}
  ],
  prop_layoutStyles: {minHeight: "48px"}
});
document.querySelector<HTMLElement>("#app")!.append(layout.getElement());
```

## Propها

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_col` | `"CUSTOM" \| "COL_1" ... "COL_12"` | `"COL_12"` | عرض مشترک فرزندان. `COL_n` به grid کلاس `col-n` تبدیل می‌شود. |
| `prop_layoutContent` | `{content, col?, class?, styles?}[] \| null` | `null` | محتوای ردیف‌ها، override اختیاری ستون و تنظیمات هر آیتم. |
| `prop_layoutClass` | `string[]` | `[]` | کلاس‌های container لایه‌بندی. |
| `prop_layoutStyles` | `Record<string,string>` | `{}` | styleهای container. |

## مثال‌های ثبت‌شده

### Default (`layout_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const layout = await Framework.UI.Category.UI.Basic.Layout.load({
  classList: ["w-100"],
  prop_layoutClass: ["border", "rounded", "p-3"],
  prop_layoutStyles: {minHeight: "48px"},
  prop_col: "COL_6",
  prop_layoutContent: [
    {content: "First column", col: null, class: ["p-2"]},
    {content: "Second column", col: null, class: ["p-2"]}
  ]
});
document.querySelector<HTMLElement>("#app")!.append(layout.getElement());
```

### Reactive content (`layout_reactive_content`)

The registered source example updates `prop_layoutContent` through an internal observable, which is not exported by the lazy consumer facade. Use the documented public `set("prop_layoutContent", nextRows)` method on the loaded component when replacing the full row list:

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const layout = await Framework.UI.Category.UI.Basic.Layout.load({
  prop_layoutClass: ["border", "rounded", "p-3"],
  prop_layoutContent: [{content: "Initial reactive content", col: null}]
});
const update = document.createElement("button");
update.type = "button";
update.textContent = "Update content";
update.addEventListener("click", () => layout.set("prop_layoutContent", [{content: "Updated reactive content", col: null}]));
document.querySelector<HTMLElement>("#app")!.append(layout.getElement(), update);
```

### Slotted content (`layout_slotted_content`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const fallback = document.createElement("section");
fallback.textContent = "Fallback body content";
const layout = await Framework.UI.Category.UI.Basic.Layout.load({
  prop_layoutClass: ["border", "rounded", "p-3"],
  prop_layoutContent: null,
  content: () => fallback
});
document.querySelector<HTMLElement>("#app")!.append(layout.getElement());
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

- سند همین component: `component-manager://consumer-docs/consumer.components.basic.layout.layout`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentLayout/props` |
| `methods` | `component-manager://source/components/componentLayout/methods` |
| `schemas` | `component-manager://source/components/componentLayout/schemas` |
| `main` | `component-manager://source/components/componentLayout/main` |
| `definition` | `component-manager://source/components/componentLayout/definition` |
