# Border (`componentBorder`)

یک قاب قابل‌تنظیم برای متن یا محتوای دیگری می‌سازد. قاب می‌تواند حالت dashed و یک فلش در یکی از چهار جهت داشته باشد.

## خلاصهٔ مصرف‌کننده

`component_border` · slug: `border` · نسخهٔ `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Contents.Border` · **Content Components** (`contents`).

```json
{"componentId":"component_border","name":"componentBorder","version":"v1.0.0","slug":"border","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Contents.Border","loadMethod":"load","methods":["CLICK_BORDER","MOUSE_UP_BORDER","MOUSE_DOWN_BORDER","MOUSE_MOVE_BORDER"]}
```

## دسته‌بندی

**Content Components**
شناسه‌ها: `contents`.

## استفادهٔ پایه

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const border = await Framework.UI.Category.UI.Contents.Border.load({
  prop_content: "A bordered content area",
  prop_borderType: "solid",
  prop_width: "100%"
}, {
  CLICK_BORDER: (_event, _dataArgs, componentArgs) => console.log("Border clicked", componentArgs?.CONTENT)
});

document.querySelector<HTMLElement>("#app")!.append(border.getElement());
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
| `CLICK_BORDER` | کلیک حاشیه | پس از کلیک روی حاشیه فراخوانی می‌شود. | `componentArgs.CONTENT`<br>`componentArgs.BORDER_TYPE` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `MOUSE_UP_BORDER` | رهاکردن روی حاشیه | هنگام رهاکردن دکمهٔ ماوس روی حاشیه فراخوانی می‌شود. | `componentArgs.CONTENT` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `MOUSE_DOWN_BORDER` | فشردن روی حاشیه | هنگام فشردن دکمهٔ ماوس روی حاشیه فراخوانی می‌شود. | `componentArgs.CONTENT` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `MOUSE_MOVE_BORDER` | حرکت روی حاشیه | هنگام حرکت ماوس روی حاشیه فراخوانی می‌شود. | `componentArgs.CONTENT` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |

## رویدادها و Propها

| رویداد | زمان اجرا و اطلاعات |
|---|---|
| `CLICK_BORDER` | کلیک روی قاب؛ `componentArgs` شامل `CONTENT` و `BORDER_TYPE` است. |
| `MOUSE_UP_BORDER`, `MOUSE_DOWN_BORDER`, `MOUSE_MOVE_BORDER` | رویدادهای ماوس روی قاب؛ `componentArgs.CONTENT` محتوای فعلی است. |

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_content` | محتوا | `""` | متن یا عنصر داخل قاب. |
| `prop_contentSize` | اندازهٔ استاندارد | `M` | اندازهٔ متن. |
| `prop_borderType` | `"solid" \| "dashed"` | `"solid"` | نوع خط قاب. |
| `prop_borderArrowType` | `"top" \| "right" \| "bottom" \| "left" \| null` | `null` | افزودن فلش در جهت انتخاب‌شده. |
| `prop_borderArrowWidth`, `prop_borderArrowPosition` | `number`, `string \| null` | `10`, `50%` | اندازه و جایگاه فلش. |
| `prop_width`, `prop_minWidth` | `string \| null` | `null` | عرض و حداقل عرض. |
| `prop_borderClass`, `prop_borderStyles` | کلاس و style | `shadow-sm position-relative px-2`, `display: flow-root` | تنظیم قاب. |
| `prop_borderColor`, `prop_borderColor_hover` | `string \| null` | رنگ primary، `null` | رنگ خط و رنگ hover. |
| `prop_contentColor`, `prop_contentColor_hover`, `prop_contentBackgroundColor`, `prop_contentBackgroundColor_hover` | `string \| null` | رنگ متن خالی، پس‌زمینهٔ Shan grade 1 | رنگ محتوا و hover. |
| `prop_borderOpacity` | `number \| null` | `100` | شفافیت قاب. |
| `prop_borderTopHas`, `prop_borderRightHas`, `prop_borderBottomHas`, `prop_borderLeftHas` | `boolean` | `true` | نمایش هر ضلع قاب. |
| `prop_borderTopLeftRadiusHas`, `prop_borderTopRightRadiusHas`, `prop_borderBottomLeftRadiusHas`, `prop_borderBottomRightRadiusHas` | `boolean` | `true` | نمایش شعاع هر گوشه. |

## مثال‌های ثبت‌شده

### Default (`border_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const border = await Framework.UI.Category.UI.Contents.Border.load({
  prop_content: "Border Content",
  prop_borderType: "solid",
  prop_contentBackgroundColor_hover: "var(--primaryColor4)"
});
document.querySelector<HTMLElement>("#app")!.append(border.getElement());
```

### Arrow (`border_arrow`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const border = await Framework.UI.Category.UI.Contents.Border.load({
  prop_content: "Arrow Border",
  prop_borderArrowType: "top",
  prop_borderArrowWidth: 10,
  prop_borderType: "solid"
});
document.querySelector<HTMLElement>("#app")!.append(border.getElement());
```

## منابع

- [Lazy framework](../../../README.md#lazy-loading) · [Component discovery](../../../../mcp/component-discovery.md)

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

- سند همین component: `component-manager://consumer-docs/consumer.components.contents.border.border`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentBorder/props` |
| `methods` | `component-manager://source/components/componentBorder/methods` |
| `schemas` | `component-manager://source/components/componentBorder/schemas` |
| `main` | `component-manager://source/components/componentBorder/main` |
| `definition` | `component-manager://source/components/componentBorder/definition` |
