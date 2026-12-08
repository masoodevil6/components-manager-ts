# Element Position (`componentElementPosition`)

محتوا را با یکی از positionهای CSS و مختصات فیزیکی یا logical قرار می‌دهد. `start` و `end` بر اساس جهت متن صفحه تفسیر می‌شوند.

## خلاصهٔ مصرف‌کننده

`component_element_position` · slug: `element-position` · نسخهٔ `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Basic.Position.ElementPosition` · **Basic Components → Position** (`basic → position`). در manifest، مسیر `Framework.UI.Category.UI.Positions.ElementPosition` نیز alias ثبت‌شده است.

```json
{"componentId":"component_element_position","name":"componentElementPosition","version":"v1.0.0","slug":"element-position","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Basic.Position.ElementPosition","loadMethod":"load","methods":[]}
```

## دسته‌بندی

**Basic Components → Position**
شناسه‌ها: `basic → position`.

## استفادهٔ پایه

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const positioned = await Framework.UI.Category.UI.Basic.Position.ElementPosition.load({
  prop_positionType: "absolute",
  prop_positionTop: "1rem",
  prop_positionEnd: "1rem",
  prop_positionZIndex: 10,
  prop_content: "Pinned to the logical end"
});
document.querySelector<HTMLElement>("#app")!.append(positioned.getElement());
```

## Propها

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_content` | محتوا | `null` | عنصر یا متن موقعیت‌یافته. |
| `prop_positionType` | `"static" \| "fix" \| "relative" \| "absolute"` | `"absolute"` | نوع position CSS. مقدار `"fix"` رفتار fixed را انتخاب می‌کند. |
| `prop_positionTop`, `prop_positionBottom`, `prop_positionLeft`, `prop_positionRight` | مقدار CSS length یا `null` | `null` | مختصات فیزیکی. |
| `prop_positionStart`, `prop_positionEnd` | مقدار CSS length یا `null` | `null` | مختصات logical وابسته به جهت صفحه. |
| `prop_positionWidth`, `prop_positionHeight` | CSS length | `100%`, `null` | اندازهٔ عنصر. |
| `prop_positionTranslate` | `string \| null` | `null` | transform translate. |
| `prop_positionZIndex` | `number \| string \| null` | `null` | لایه‌بندی عنصر. |
| `prop_positionBackgroundColor` | `string \| null` | `null` | پس‌زمینه. |
| `prop_positionClass`, `prop_positionStyles` | کلاس و style | `null`, `{}` | تنظیم ظاهر. |

## مثال‌های ثبت‌شده

### Default (`element_position_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const positioned = await Framework.UI.Category.UI.Basic.Position.ElementPosition.load({
  prop_positionClass: ["position-relative"],
  prop_positionTop: "2rem",
  prop_positionStart: "1rem",
  prop_content: "Positioned element"
});
document.querySelector<HTMLElement>("#app")!.append(positioned.getElement());
```

### Fixed overlay (`element_position_fixed_overlay`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const overlay = await Framework.UI.Category.UI.Basic.Position.ElementPosition.load({
  prop_positionType: "fix",
  prop_positionTop: "1rem",
  prop_positionEnd: "1rem",
  prop_positionZIndex: 1000,
  prop_content: "Fixed overlay"
});
document.querySelector<HTMLElement>("#app")!.append(overlay.getElement());
```

### Logical position (`element_position_logical`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const positioned = await Framework.UI.Category.UI.Basic.Position.ElementPosition.load({
  prop_positionType: "relative",
  prop_positionEnd: "1rem",
  prop_content: "Logical end positioning follows the configured text direction"
});
document.querySelector<HTMLElement>("#app")!.append(positioned.getElement());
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
| `CLICK` | کلیک | پس از کلیک کاربر روی عنصر تعاملی کامپوننت فراخوانی می‌شود. | — | `void`؛ مقدار برگشتی استفاده نمی‌شود. |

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

- سند همین component: `component-manager://consumer-docs/consumer.components.basic.position.element-position`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentElementPosition/props` |
| `methods` | `component-manager://source/components/componentElementPosition/methods` |
| `schemas` | `component-manager://source/components/componentElementPosition/schemas` |
| `main` | `component-manager://source/components/componentElementPosition/main` |
| `definition` | `component-manager://source/components/componentElementPosition/definition` |
