# Layout Creator (`componentLayoutCreator`)

یک `componentLayout` را در حالت render یا edit نمایش می‌دهد. در حالت edit می‌توان فرزندها را اضافه، حذف و تنظیم کرد؛ در حالت render، component instanceهای داده‌شده را در grid قرار می‌دهد.

## خلاصهٔ مصرف‌کننده

`component_layout_creator` · slug: `layout-creator` · نسخهٔ `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Basic.Builder.LayoutCreator` · **Basic Components → Builder** (`basic → builder`).

```json
{"componentId":"component_layout_creator","name":"componentLayoutCreator","version":"v1.0.0","slug":"layout-creator","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Basic.Builder.LayoutCreator","loadMethod":"load","methods":[]}
```

## دسته‌بندی

**Basic Components → Builder**
شناسه‌ها: `basic → builder`.

## استفادهٔ پایه

برای render، `prop_initialLayoutContent` از component instanceهایی استفاده می‌کند که متدهای `getElement()` و `getComponentWorkflow()` دارند. lazy factory می‌تواند چنین instanceهایی بسازد؛ برای `workflowChildName` نام ثابت و یکتا به هر ردیف بدهید.

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const createInput = await Framework.UI.Category.UI.Inputs.Input.load();
const first = createInput({prop_name: "primaryInput", prop_labelTitle: "Primary input"});
const second = createInput({prop_name: "secondaryInput", prop_labelTitle: "Secondary input"});
const creator = await Framework.UI.Category.UI.Basic.Builder.LayoutCreator.load({
  prop_mode: "RENDER",
  prop_initialLayoutContent: [
    {content: first, workflowChildName: "primaryInput", col: "COL_6", styles: {minHeight: "5rem", display: "flex", alignItems: "center"}},
    {content: second, workflowChildName: "secondaryInput", col: "COL_6", styles: {minHeight: "5rem", display: "flex", alignItems: "center"}}
  ]
});

document.querySelector<HTMLElement>("#app")!.append(creator.getElement());
```

## Propها

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_mode` | `"RENDER" \| "EDIT"` | `"RENDER"` | نمایش layout یا ابزارهای ویرایش آن. |
| `prop_initialLayoutContent` | ردیف‌های component | `null` | محتوا، نام workflow فرزند، ستون، کلاس و style هر ردیف. `content` باید component instance یا template پشتیبانی‌شده باشد. |
| `prop_components` | `Function[] \| null` | `null` | محدودکردن component constructorهای قابل‌افزودن در edit mode. constructorها از lazy facade در دسترس نیستند؛ در نتیجه فهرست محدودشده فعلاً برای مصرف‌کنندهٔ lazy قابل‌ساخت نیست. |
| `prop_defaultColumn` | `LayoutColumn \| null` | `null` | ستون اولیهٔ آیتم جدید. |

`styles` هر آیتم باید از styleهایی باشد که `module_options_std` می‌شناسد. نام‌های ثابت workflow فرزند باید در هر layout یکتا باشند.

## مثال‌های ثبت‌شده در source

### Render (`layout_creator_render`)

نمونهٔ بالا معادل consumer-facing این مثال است؛ نمونهٔ source از constructorهای synchronous و style builder داخلی استفاده می‌کند.

### Edit (`layout_creator_edit`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const createInput = await Framework.UI.Category.UI.Inputs.Input.load();
const first = createInput({prop_name: "primaryInput", prop_labelTitle: "Primary input", prop_placeholder: "Enter a value"});
const second = createInput({prop_name: "secondaryInput", prop_labelTitle: "Secondary input", prop_placeholder: "Enter another value"});
const creator = await Framework.UI.Category.UI.Basic.Builder.LayoutCreator.load({
  prop_mode: "EDIT",
  prop_initialLayoutContent: [
    {content: first, workflowChildName: "primaryInput", col: "COL_6", styles: {minHeight: "5rem", display: "flex", alignItems: "center"}},
    {content: second, workflowChildName: "secondaryInput", col: "COL_6", styles: {minHeight: "5rem", display: "flex", alignItems: "center"}}
  ]
});
document.querySelector<HTMLElement>("#app")!.append(creator.getElement());
```

### Allowed components (`layout_creator_allowed_components`)

این مثال source، constructorهای `Input` و `Button` را به `prop_components` می‌دهد. lazy consumer API فعلاً constructorها را صادر نمی‌کند، بنابراین محدودیت مجازها را نمی‌توان با facade فعلی به‌شکل type-safe بازسازی کرد.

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
| `DELETE_LAYOUT` | حذف چیدمان | پس از تأیید حذف چیدمان اصلی فراخوانی می‌شود. | — | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `DELETE_COLUMN` | حذف ستون | پس از تأیید حذف ستون، همراه با اندیس آن که از صفر شروع می‌شود فراخوانی می‌شود. | `dataArgs.COLUMN_INDEX` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `CONTENT_CHANGE` | تغییر محتوا | پس از افزودن، حذف، تغییر اندازه یا تنظیم کامپوننت یک ستون فراخوانی می‌شود. | `dataArgs.ITEMS (فهرست آیتم‌ها)` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |

## Propهای تکمیلی

این جدول propهای مصرف‌کننده‌ای را فهرست می‌کند که در توضیحات و مثال‌های قبلی این راهنما نیامده‌اند.

| Prop | عنوان | نوع | توضیح |
|---|---|---|---|
| `selector` | سلکتور | string \| null | سلکتور عنصر هدف برای جای‌گذاری کامپوننت |
| `append` | افزودن به عنصر هدف | boolean | اگر فعال باشد، کامپوننت به عنصر هدف اضافه می‌شود؛ در غیر این صورت محتوای عنصر هدف را جایگزین می‌کند. |
| `classList` | کلاس‌های کامپوننت | string[] | فهرست کلاس‌های CSS اعمال‌شده روی عنصر اصلی کامپوننت. |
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

- سند همین component: `component-manager://consumer-docs/consumer.components.basic.builder.layout-creator`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentLayoutCreator/props` |
| `methods` | `component-manager://source/components/componentLayoutCreator/methods` |
| `schemas` | `component-manager://source/components/componentLayoutCreator/schemas` |
| `main` | `component-manager://source/components/componentLayoutCreator/main` |
| `definition` | `component-manager://source/components/componentLayoutCreator/definition` |
