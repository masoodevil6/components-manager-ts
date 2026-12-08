# Input Description (`componentInputDescription`)

فیلد چندخطی برای متن‌های توضیحی است. تعداد ردیف‌ها، امکان تغییر اندازه، disabled، ظاهر فیلد و callbackهای input را کنترل می‌کند.

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| Component ID | `component_input_description` |
| نام | `componentInputDescription` |
| نسخهٔ تعریف | `v1.0.0` |
| Slug | `input-description` |
| ورودی lazy | `component-manager/lazy/framework` |
| مسیر فعلی در facade | `Framework.UI.Category.UI.Fetch.Inputs.V1.InputDescription` |
| روش بارگذاری | `load()` |

```json
{
  "componentId": "component_input_description",
  "name": "componentInputDescription",
  "version": "v1.0.0",
  "slug": "input-description",
  "consumerEntryPoint": "component-manager/lazy/framework",
  "consumerAccessPath": "Framework.UI.Category.UI.Fetch.Inputs.V1.InputDescription",
  "loadMethod": "load",
  "methods": ["INPUT_CHANGE", "INPUT_FOCUS", "INPUT_BLUR"]
}
```

## دسته‌بندی

**Fetch Components → Inputs → V1**  
شناسه‌ها: `fetch → inputs → v1`.

## استفادهٔ پایه با lazy loading

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountDescription() {
  const createDescription = await Framework.UI.Category.UI.Fetch.Inputs.V1.InputDescription.load();
  const description = createDescription({
    prop_name: "description",
    prop_labelTitle: "Description",
    prop_placeholder: "Write a few lines...",
    prop_value: "A multiline description field.",
    prop_rows: 4
  }, {
    INPUT_CHANGE: (_event, _dataArgs, componentArgs) => console.log("Description:", componentArgs?.VALUE)
  });

  document.querySelector<HTMLElement>("#app")!.append(description.getElement());
}

void mountDescription();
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
| `INPUT_CHANGE` | تغییر ورودی | هنگام تغییر مقدار ورودی فراخوانی می‌شود. | `componentArgs.VALUE (مقدار فعلی)` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `INPUT_FOCUS` | تمرکز ورودی | هنگامی که ورودی تمرکز می‌گیرد فراخوانی می‌شود. | `componentArgs.VALUE (مقدار فعلی)` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `INPUT_BLUR` | خروج از ورودی | هنگامی که ورودی تمرکز را از دست می‌دهد فراخوانی می‌شود. | `componentArgs.VALUE (مقدار فعلی)` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |

## رویدادها

| Method | زمان اجرا | مقدار callback |
|---|---|---|
| `INPUT_CHANGE` | تغییر متن | `componentArgs.VALUE` مقدار فعلی را می‌دهد. |
| `INPUT_FOCUS` | focus فیلد | `componentArgs.VALUE` مقدار فعلی را می‌دهد. |
| `INPUT_BLUR` | خروج از focus | `componentArgs.VALUE` مقدار فعلی را می‌دهد. |

## Propهای پرکاربرد

| Prop | نوع | پیش‌فرض | رفتار |
|---|---|---:|---|
| `prop_name` | `string \| null` | `null` | نام فیلد. |
| `prop_value` | `string \| null` | `null` | مقدار اولیه و جاری متن. |
| `prop_isDisable` | `boolean` | `false` | textarea را غیرفعال می‌کند. |
| `prop_placeholder` | `string \| null` | `null` | متن راهنما. |
| `prop_rows` | `number` | `4` | تعداد ردیف‌های اولیه. |
| `prop_resize` | `InputDescriptionResize` | `VERTICAL` | جهت تغییر اندازهٔ textarea. |
| `prop_labelTitle` | `string \| null` | `null` | عنوان label. |
| `prop_title` | `string \| null` | `null` | متن کمکی/عنوان داخلی. |
| `prop_hasRules` | `boolean` | `false` | بخش اعتبارسنجی را فعال می‌کند. |
| `prop_listRules` | `ValidatorRule[]` | `[]` | قوانین اعتبارسنجی؛ package در حال حاضر سازندهٔ lazy عمومی برای validatorها ارائه نمی‌کند. |

کلاس و style خود textarea را با `prop_inputClass` و `prop_inputStyles` تنظیم کنید. `prop_inputBorderColor`, `prop_inputBorderColorFocus`, `prop_inputBorderWidth`, `prop_inputBorderRadius` و `prop_backgroundColorForm` ظاهر فیلد را کنترل می‌کنند.

## به‌روزرسانی پس از ساخت

```ts
description.set("prop_value", "Updated description");
description.set("prop_isDisable", true);
```

## مثال‌های ثبت‌شده

### Default (`input_description_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountDescriptionDefault() {
  const createDescription = await Framework.UI.Category.UI.Fetch.Inputs.V1.InputDescription.load();
  const description = createDescription({
    prop_name: "description",
    prop_labelTitle: "Description",
    prop_placeholder: "Write a few lines...",
    prop_value: "A multiline description field.",
    prop_rows: 4
  });

  document.querySelector<HTMLElement>("#app")!.append(description.getElement());
}

void mountDescriptionDefault();
```

### Disabled (`input_description_disabled`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountDisabledDescription() {
  const createDescription = await Framework.UI.Category.UI.Fetch.Inputs.V1.InputDescription.load();
  const description = createDescription({
    prop_name: "readonlyDescription",
    prop_labelTitle: "Description",
    prop_value: "This description is disabled.",
    prop_isDisable: true
  });

  document.querySelector<HTMLElement>("#app")!.append(description.getElement());
}

void mountDisabledDescription();
```

### With validation (`input_description_with_validation`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountDescriptionWithValidationSlot() {
  const createDescription = await Framework.UI.Category.UI.Fetch.Inputs.V1.InputDescription.load();
  const description = createDescription({
    prop_name: "description",
    prop_labelTitle: "Description",
    prop_title: "Description",
    prop_placeholder: "Enter a description...",
    prop_hasRules: true
  });

  document.querySelector<HTMLElement>("#app")!.append(description.getElement());
}

void mountDescriptionWithValidationSlot();
```

نمونهٔ داخلی برای این حالت از validator `NotEmpty` استفاده می‌کند. در حال حاضر package ورودی lazy عمومی برای سازنده‌های validator ندارد؛ برای اجرای قانون واقعی باید validator سازگار را از برنامهٔ مصرف‌کننده تأمین کنید.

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
| `prop_formBorderRadius` | گردی فرم | UtilConst.Sizes | گردی wrapper فرم بر اساس اندازهٔ سیستم |
| `prop_isAbsoluteRule` | اعتبارسنجی شناور | boolean | پیام‌های اعتبارسنجی را به‌صورت شناور نمایش می‌دهد |
| `prop_msgRules` | پیام‌های اعتبارسنجی | Record<string, string> \| null | پیام‌های سفارشی اعتبارسنجی |

## لینک‌های مرتبط

این بخش مسیرهای قابل استفاده برای مطالعهٔ مستندات و دریافت metadata یا source نسخهٔ منتشرشده را نگه می‌دارد.

### مستندات مصرف‌کننده

- [راهنمای lazy framework](../../../../README.md#lazy-loading) — بارگذاری component و metadata مسیر.
- [فهرست کامپوننت‌ها](../../../README.md) — پیدا کردن راهنماهای مرتبط.
- [راهنمای component discovery برای MCP](../../../../../mcp/component-discovery.md) — قرارداد manifest و discovery.

### منابع MCP

- سند همین component: `component-manager://consumer-docs/consumer.components.fetch.inputs.v1.input-description`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentInputDescription/props` |
| `methods` | `component-manager://source/components/componentInputDescription/methods` |
| `schemas` | `component-manager://source/components/componentInputDescription/schemas` |
| `main` | `component-manager://source/components/componentInputDescription/main` |
| `definition` | `component-manager://source/components/componentInputDescription/definition` |
