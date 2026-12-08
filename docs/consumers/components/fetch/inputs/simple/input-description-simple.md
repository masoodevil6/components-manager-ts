# Input Description Simple (`componentInputDescriptionSimple`)

ورودی چندخطی بر پایهٔ `textarea` برای متن‌هایی مثل توضیحات. تعداد ردیف‌ها، امکان تغییر اندازه و وضعیت غیرفعال از طریق propها کنترل می‌شود.

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| Component ID | `component_input_description_simple` |
| نام | `componentInputDescriptionSimple` |
| نسخهٔ تعریف | `v1.0.0` |
| Slug | `input-description-simple` |
| ورودی lazy | `component-manager/lazy/framework` |
| مسیر فعلی در facade | `Framework.UI.Category.UI.Simples.InputDescriptionSimple` |
| روش بارگذاری | `load()` |

```json
{
  "componentId": "component_input_description_simple",
  "name": "componentInputDescriptionSimple",
  "version": "v1.0.0",
  "slug": "input-description-simple",
  "consumerEntryPoint": "component-manager/lazy/framework",
  "consumerAccessPath": "Framework.UI.Category.UI.Simples.InputDescriptionSimple",
  "loadMethod": "load",
  "methods": ["INPUT_CHANGE", "INPUT_FOCUS", "INPUT_BLUR"]
}
```

## دسته‌بندی

**کامپوننت‌های دریافت داده → ورودی‌ها → ساده**  
`fetch → inputs → simple`

شناسه‌های دسته‌بندی: `fetch → inputs → simple`. مسیر facade در lazy API جداست و در خلاصه آمده است.

## استفادهٔ پایه با lazy loading

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountDescriptionInput() {
  const createTextarea = await Framework.UI.Category.UI.Simples.InputDescriptionSimple.load();
  const description = createTextarea(
    {
      classList: ["col-md-6", "col-12"],
      prop_inputName: "description",
      prop_inputPlaceholder: "Write a few lines...",
      prop_inputValue: "A multiline description.\nIt uses a native textarea."
    },
    {
      INPUT_CHANGE: (_event, _dataArgs, componentArgs) => {
        console.log("Description changed", componentArgs?.VALUE);
      }
    }
  );

  document.querySelector<HTMLElement>("#app")!.append(description.getElement());
}

void mountDescriptionInput();
```

`classList` کلاس‌های wrapper هستند؛ `prop_inputClass` و `prop_inputStyles` برای خود textarea استفاده می‌شوند. مقدار خالی در callback به صورت `null` گزارش می‌شود.

## HELPER METHODS

این جدول متدهای اختصاصی‌ای را نشان می‌دهد که مصرف‌کننده مستقیماً روی نمونه فراخوانی می‌کند. متدهای عمومی مشترک مانند `get`, `set`, `getElement`, `getReactiveElement` و `dispose` در اینجا تکرار نمی‌شوند؛ callbackها در بخش EVENTS مستند شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| — | بدون متد کمکی اختصاصی | این کامپوننت متد helper اختصاصی برای فراخوانی مستقیم ندارد. | — | — |

## EVENTS

callbackها با امضای `(event, dataArgs, componentArgs)` اجرا می‌شوند. `dataArgs` دادهٔ رخداد و `componentArgs` مقادیر propهایی است که در تنظیم callback تعریف شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| `INPUT_CHANGE` | تغییر ورودی | هنگام تغییر مقدار ورودی فراخوانی می‌شود. | `componentArgs.VALUE (مقدار فعلی)` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `INPUT_FOCUS` | تمرکز ورودی | هنگامی که ورودی تمرکز می‌گیرد فراخوانی می‌شود. | `componentArgs.VALUE (مقدار فعلی)` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `INPUT_BLUR` | خروج از ورودی | هنگامی که ورودی تمرکز را از دست می‌دهد فراخوانی می‌شود. | `componentArgs.VALUE (مقدار فعلی)` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |

## رویدادها

| Method | زمان اجرا | `componentArgs` |
|---|---|---|
| `INPUT_CHANGE` | تغییر متن | `VALUE`: مقدار فعلی؛ برای مقدار خالی `null` است. |
| `INPUT_FOCUS` | focus textarea | `VALUE`: مقدار فعلی؛ برای مقدار خالی `null` است. |
| `INPUT_BLUR` | خروج focus | `VALUE`: مقدار فعلی؛ برای مقدار خالی `null` است. |

## Propها

### مقدار و رفتار

| Prop | نوع مصرف‌کننده | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_inputName` | `string \| null` | `null` | مقدار attribute `name` textarea. |
| `prop_inputValue` | `string \| null` | `null` | متن فعلی textarea؛ با تایپ کاربر به‌روزرسانی می‌شود. |
| `prop_inputDisable` | `boolean` | `false` | غیرفعال‌کردن textarea و پاک‌کردن مقدار. |
| `prop_inputPlaceholder` | `string \| null` | `null` | متن راهنمای textarea. |
| `prop_inputRows` | `number` | `4` | تعداد ردیف‌های اولیهٔ textarea. |
| `prop_inputResize` | `"none" \| "both" \| "horizontal" \| "vertical"` | `"vertical"` | جهت مجاز تغییر اندازهٔ textarea. |

### ظاهر و border

| Prop | نوع مصرف‌کننده | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_inputClass` | `string[]` | `["form-control"]` | کلاس‌های خود textarea. |
| `prop_inputStyles` | `Record<string, string>` | `{}` | styleهای inline خود textarea. |
| `prop_inputBorderColor` | `string \| null` | `null` | رنگ border عادی؛ null از رنگ پیش‌فرض سیستم استفاده می‌کند. |
| `prop_inputBorderColorFocus` | `string \| null` | `null` | رنگ border هنگام focus؛ null از رنگ پیش‌فرض focus استفاده می‌کند. |
| `prop_inputBorderWidth` | `UtilConst.Sizes` | `Medium` | اندازهٔ استاندارد ضخامت border. |
| `prop_inputBorderRadius` | `UtilConst.Sizes` | `Medium` | اندازهٔ استاندارد شعاع گوشه‌ها. |
| `prop_inputBorderTopLeftRadiusHas` | `boolean` | `true` | نمایش شعاع گوشهٔ بالا-چپ. |
| `prop_inputBorderTopRightRadiusHas` | `boolean` | `true` | نمایش شعاع گوشهٔ بالا-راست. |
| `prop_inputBorderBottomLeftRadiusHas` | `boolean` | `true` | نمایش شعاع گوشهٔ پایین-چپ. |
| `prop_inputBorderBottomRightRadiusHas` | `boolean` | `true` | نمایش شعاع گوشهٔ پایین-راست. |
| `prop_inputBorderTopHas` | `boolean` | `true` | نمایش border بالا. |
| `prop_inputBorderRightHas` | `boolean` | `true` | نمایش border راست. |
| `prop_inputBorderBottomHas` | `boolean` | `true` | نمایش border پایین. |
| `prop_inputBorderLeftHas` | `boolean` | `true` | نمایش border چپ. |

## به‌روزرسانی پس از ساخت

```ts
description.set("prop_inputRows", 6);
description.set("prop_inputResize", "vertical");
```

## مثال‌های ثبت‌شده برای Input Description Simple

### Default (`input_description_simple_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountDescriptionDefault() {
  const createTextarea = await Framework.UI.Category.UI.Simples.InputDescriptionSimple.load();
  const description = createTextarea({
    classList: ["col-md-6", "col-12"],
    prop_inputName: "description",
    prop_inputPlaceholder: "Write a few lines...",
    prop_inputValue: "A multiline description.\nIt uses a native textarea."
  });

  document.querySelector<HTMLElement>("#app")!.append(description.getElement());
}

void mountDescriptionDefault();
```

### Disabled (`input_description_simple_disabled`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountDisabledDescription() {
  const createTextarea = await Framework.UI.Category.UI.Simples.InputDescriptionSimple.load();
  const description = createTextarea({
    classList: ["col-md-6", "col-12"],
    prop_inputName: "readonlyDescription",
    prop_inputValue: "This description is disabled.",
    prop_inputDisable: true
  });

  document.querySelector<HTMLElement>("#app")!.append(description.getElement());
}

void mountDisabledDescription();
```

### Custom Rows (`input_description_simple_custom_rows`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountCustomRowsDescription() {
  const createTextarea = await Framework.UI.Category.UI.Simples.InputDescriptionSimple.load();
  const description = createTextarea({
    classList: ["col-md-6", "col-12"],
    prop_inputPlaceholder: "Six rows, vertical resize",
    prop_inputRows: 6,
    prop_inputResize: "vertical"
  });

  document.querySelector<HTMLElement>("#app")!.append(description.getElement());
}

void mountCustomRowsDescription();
```

## Propهای تکمیلی

این جدول propهای مصرف‌کننده‌ای را فهرست می‌کند که در توضیحات و مثال‌های قبلی این راهنما نیامده‌اند.

| Prop | عنوان | نوع | توضیح |
|---|---|---|---|
| `selector` | سلکتور | string \| null | سلکتور عنصر هدف برای جای‌گذاری کامپوننت |
| `append` | افزودن به عنصر هدف | boolean | اگر فعال باشد، کامپوننت به عنصر هدف اضافه می‌شود؛ در غیر این صورت محتوای عنصر هدف را جایگزین می‌کند. |
| `styles` | استایل‌های کامپوننت | Record<string, any> | استایل‌های CSS اعمال‌شده روی عنصر اصلی کامپوننت. |
| `prop_show` | نمایش | boolean | وضعیت نمایش یا مخفی‌بودن کامپوننت. |
| `prop_structureClass` | کلاس‌های ساختار | string[] | فهرست کلاس‌های CSS اعمال‌شده روی لایهٔ ساختاری کامپوننت. |
| `prop_structureStyles` | استایل‌های ساختار | Record<string, any> | استایل‌های CSS اعمال‌شده روی لایهٔ ساختاری کامپوننت. |
| `prop_workflowChildName` | نام فرزند workflow | string \| null | نام پایدار این نمونه در workflow والد؛ در slot نام‌دار می‌تواند از نام slot گرفته شود. |

## لینک‌های مرتبط

این بخش مسیرهای قابل استفاده برای مطالعهٔ مستندات و دریافت metadata یا source نسخهٔ منتشرشده را نگه می‌دارد.

### مستندات مصرف‌کننده

- [راهنمای lazy framework](../../../../README.md#lazy-loading) — بارگذاری component و metadata مسیر.
- [فهرست کامپوننت‌ها](../../../README.md) — پیدا کردن راهنماهای مرتبط.
- [راهنمای component discovery برای MCP](../../../../../mcp/component-discovery.md) — قرارداد manifest و discovery.

### منابع MCP

- سند همین component: `component-manager://consumer-docs/consumer.components.fetch.inputs.simple.input-description-simple`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentInputDescriptionSimple/props` |
| `methods` | `component-manager://source/components/componentInputDescriptionSimple/methods` |
| `schemas` | `component-manager://source/components/componentInputDescriptionSimple/schemas` |
| `main` | `component-manager://source/components/componentInputDescriptionSimple/main` |
| `definition` | `component-manager://source/components/componentInputDescriptionSimple/definition` |
