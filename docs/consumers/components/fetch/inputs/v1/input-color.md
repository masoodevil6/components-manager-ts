# Input Color (`componentInputColor`)

انتخاب‌گر رنگ با نمایش مقدار رنگ و سه حالت selector: کامل، انتخاب رنگ، یا انتخاب رنگ به‌همراه متن.

## خلاصهٔ مصرف‌کننده

`component_input_color` · slug: `input-color` · نسخه: `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Fetch.Inputs.V1.InputColor` · **Fetch Components → Inputs → V1** (`fetch → inputs → v1`).

```json
{"componentId":"component_input_color","name":"componentInputColor","version":"v1.0.0","slug":"input-color","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Fetch.Inputs.V1.InputColor","loadMethod":"load","methods":["CHANGE"]}
```

## دسته‌بندی

**Fetch Components → Inputs → V1**
شناسه‌ها: `fetch → inputs → v1`.

## استفاده

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createColor = await Framework.UI.Category.UI.Fetch.Inputs.V1.InputColor.load();
const color = createColor({prop_name: "brandColor", prop_labelTitle: "Brand color", prop_value: "#4f46e5", prop_colorSelector: "color"}, {
  CHANGE: (_event, _dataArgs, args) => console.log("Selected hex:", args?.COLOR)
});
document.querySelector<HTMLElement>("#app")!.append(color.getElement());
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
| `CHANGE` | تغییر مقدار | پس از تغییر مقدار یا انتخاب کنترل فراخوانی می‌شود. | `componentArgs.COLOR` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |

## Propهای مهم

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_name` | `string \| null` | `null` | نام فیلد. |
| `prop_value` | `string \| null` | `null` | رنگ اولیه به شکل رشته، مانند hex. |
| `prop_colorSelector` | `"full" \| "color" \| "color_text"` | `"full"` | امکانات انتخاب‌گر. |
| `prop_colorSelected` | `string \| null` | `null` | رنگ انتخاب‌شده در بخش chooser. |
| `prop_showTitleFront` | `boolean` | `true` | نمایش عنوان/مقدار در جلوی انتخاب‌گر. |
| `prop_isDisable` | `boolean` | `false` | غیرفعال‌سازی انتخاب. |
| `prop_optionHeight` / `prop_optionWidth` | `number` | `500` / `400` | اندازهٔ پنجرهٔ انتخاب رنگ. |

## مثال‌های ثبت‌شده

### Default (`input_color_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createColor = await Framework.UI.Category.UI.Fetch.Inputs.V1.InputColor.load();
const color = createColor({prop_labelTitle: "Color", prop_value: "#ff0000", prop_title: "Color", prop_showTitleFront: true}, {
  CHANGE: (_event, _dataArgs, args) => console.log("Color:", args?.COLOR)
});
document.querySelector<HTMLElement>("#app")!.append(color.getElement());
```

### Color only (`input_color_selector_color`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createColor = await Framework.UI.Category.UI.Fetch.Inputs.V1.InputColor.load();
const color = createColor({prop_labelTitle: "Color", prop_value: "#4f46e5", prop_colorSelector: "color"});
document.querySelector<HTMLElement>("#app")!.append(color.getElement());
```

### Color and text (`input_color_selector_color_text`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createColor = await Framework.UI.Category.UI.Fetch.Inputs.V1.InputColor.load();
const color = createColor({prop_labelTitle: "Color", prop_value: "#16a34a", prop_colorSelector: "color_text"});
document.querySelector<HTMLElement>("#app")!.append(color.getElement());
```

## منابع

- [Lazy framework](../../../../README.md#lazy-loading) · [Component discovery](../../../../../mcp/component-discovery.md)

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
| `prop_title` | عنوان اعتبارسنجی | string \| null | عنوانی که در پیام‌های اعتبارسنجی استفاده می‌شود |
| `prop_borderColor` | حاشیه نمونه رنگ | string | رنگ حاشیه نمونه رنگ |
| `prop_formClass` | کلاس‌های نمونه رنگ | string[] | کلاس‌های CSS اضافی نمونه رنگ |
| `prop_formStyles` | استایل نمونه رنگ | Record<string, string> | استایل‌های اضافی نمونه رنگ |
| `prop_optionStyles` | استایل انتخاب‌گر | Record<string, string> | استایل‌های اضافی پنل انتخاب‌گر |
| `prop_backgroundColorBody` | پس‌زمینه انتخاب‌گر | string | رنگ پس‌زمینه پنل انتخاب‌گر |
| `prop_colorBody` | رنگ متن انتخاب‌گر | string | رنگ متن اطلاعات انتخاب‌گر |
| `prop_colorIconClear` | رنگ آیکون پاک‌کردن | string \| null | رنگ آیکون پاک‌کردن |
| `prop_colorIconEmpty` | رنگ آیکون خالی | string \| null | رنگ آیکون حالت خالی |
| `prop_hasRules` | فعال‌سازی اعتبارسنجی | boolean | نمایش اعتبارسنجی رنگ انتخاب‌شده |
| `prop_isAbsoluteRule` | اعتبارسنجی مطلق | boolean | موقعیت‌دهی مطلق پیام‌های اعتبارسنجی |
| `prop_listRules` | قواعد اعتبارسنجی | ValidatorRule[] | قواعد بررسی رنگ انتخاب‌شده |
| `prop_msgRules` | پیام‌های اعتبارسنجی | Record<string, string> \| null | پیام‌های سفارشی اعتبارسنجی |

## لینک‌های مرتبط

این بخش مسیرهای قابل استفاده برای مطالعهٔ مستندات و دریافت metadata یا source نسخهٔ منتشرشده را نگه می‌دارد.

### مستندات مصرف‌کننده

- [راهنمای lazy framework](../../../../README.md#lazy-loading) — بارگذاری component و metadata مسیر.
- [فهرست کامپوننت‌ها](../../../README.md) — پیدا کردن راهنماهای مرتبط.
- [راهنمای component discovery برای MCP](../../../../../mcp/component-discovery.md) — قرارداد manifest و discovery.

### منابع MCP

- سند همین component: `component-manager://consumer-docs/consumer.components.fetch.inputs.v1.input-color`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentInputColor/props` |
| `methods` | `component-manager://source/components/componentInputColor/methods` |
| `schemas` | `component-manager://source/components/componentInputColor/schemas` |
| `main` | `component-manager://source/components/componentInputColor/main` |
| `definition` | `component-manager://source/components/componentInputColor/definition` |
