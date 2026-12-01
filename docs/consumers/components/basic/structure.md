# Component Structure (`componentStructure`)

قاب پایهٔ سیستم component را در اختیار مصرف‌کننده می‌گذارد: visibility، کلاس‌های قاب و styleهای قاب. این component برای ساخت محتوای خام در یک container پایه استفاده می‌شود.

## خلاصهٔ مصرف‌کننده

`component_structure` · slug: `structure` · نسخهٔ `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Basic.ComponentStructure` · **Basic Components** (`basic`).

```json
{"componentId":"component_structure","name":"componentStructure","version":"v1.0.0","slug":"structure","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Basic.ComponentStructure","loadMethod":"load","methods":[]}
```

## دسته‌بندی

**Basic Components**
شناسه‌ها: `basic`.

## استفادهٔ پایه

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const structure = await Framework.UI.Category.UI.Basic.ComponentStructure.load({
  classList: ["p-3", "border", "rounded"],
  prop_show: true,
  prop_structureClass: ["bg-light"]
});
document.querySelector<HTMLElement>("#app")!.append(structure.getElement());
```

## Propها

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_show` | `boolean` | `true` | نمایش یا مخفی‌کردن ساختار. |
| `classList`, `styles` | `string[]`, `Record<string,any>` | `[]`, `{}` | کلاس و style عنصر اصلی. |
| `prop_structureClass`, `prop_structureStyles` | `string[]`, `Record<string,any>` | `[]`, `{}` | کلاس و style لایهٔ داخلی structure. |
| `selector`, `append` | `string \| null`, `boolean` | `null`, `false` | اتصال به selector موجود و انتخاب روش append. |

## مثال‌های ثبت‌شده

### Default (`structure_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const structure = await Framework.UI.Category.UI.Basic.ComponentStructure.load({
  classList: ["p-3", "border", "rounded"],
  prop_show: true,
  prop_structureClass: ["bg-light"]
});
document.querySelector<HTMLElement>("#app")!.append(structure.getElement());
```

### Hidden (`structure_hidden`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const hidden = await Framework.UI.Category.UI.Basic.ComponentStructure.load({
  classList: ["p-3", "border", "rounded", "border-warning"],
  prop_show: false,
  prop_structureClass: ["bg-light"]
});
document.querySelector<HTMLElement>("#app")!.append(hidden.getElement());
```

### With content (`structure_with_content`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const content = document.createElement("div");
content.className = "p-2";
content.innerHTML = "<h6>ComponentStructure with content</h6><p>This content is supplied through the content renderer.</p>";
const structure = await Framework.UI.Category.UI.Basic.ComponentStructure.load({
  classList: ["p-3", "border", "rounded", "m-2"],
  prop_show: true,
  prop_structureClass: ["bg-light"],
  content: () => content
});
document.querySelector<HTMLElement>("#app")!.append(structure.getElement());
```

`content` is a category-factory convenience accepted by this component. For interactive child components, prefer their own lazy factories and the documented composition API.

## منابع

- [Lazy framework](../../README.md#lazy-loading) · [Component discovery](../../../mcp/component-discovery.md)

## EVENTS

callbackها با امضای `(event, dataArgs, componentArgs)` اجرا می‌شوند. `dataArgs` دادهٔ رخداد و `componentArgs` مقادیر propهایی است که در تنظیم callback تعریف شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| — | بدون رویداد عمومی | این کامپوننت callback عمومی در API مصرف‌کننده ثبت نمی‌کند. | — | — |

## Propهای تکمیلی

این جدول propهای مصرف‌کننده‌ای را فهرست می‌کند که در توضیحات و مثال‌های قبلی این راهنما نیامده‌اند.

| Prop | عنوان | نوع | توضیح |
|---|---|---|---|
| `prop_workflowChildName` | نام فرزند workflow | string \| null | نام پایدار این نمونه در workflow والد؛ در slot نام‌دار می‌تواند از نام slot گرفته شود. |
