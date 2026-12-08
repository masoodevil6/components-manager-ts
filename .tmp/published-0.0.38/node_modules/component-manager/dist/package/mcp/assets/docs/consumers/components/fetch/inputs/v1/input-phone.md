# Input Phone (`componentInputPhone`)

ورودی شماره تلفن با انتخاب کشور و شهر اختیاری. گزینه‌های کشور/شهر را برنامهٔ مصرف‌کننده به کامپوننت می‌دهد و callbackها مقدارها را همراه شماره گزارش می‌کنند.

## خلاصهٔ مصرف‌کننده

`component_input_phone` · slug: `input-phone` · نسخه: `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Fetch.Inputs.V1.InputPhone`  
دسته‌بندی: **Fetch Components → Inputs → V1** (`fetch → inputs → v1`).

```json
{"componentId":"component_input_phone","name":"componentInputPhone","version":"v1.0.0","slug":"input-phone","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Fetch.Inputs.V1.InputPhone","loadMethod":"load","methods":["SELECT_COUNTRY_CHANGE","SELECT_CITY_CHANGE","INPUT_CHANGE","INPUT_FOCUS","INPUT_BLUR"]}
```

## دسته‌بندی

**Fetch Components → Inputs → V1**
شناسه‌ها: `fetch → inputs → v1`.

## استفاده

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createPhone = await Framework.UI.Category.UI.Fetch.Inputs.V1.InputPhone.load();
const phone = createPhone({
  prop_name: "phone", prop_labelTitle: "Phone number", prop_placeholder: "Enter phone number...", prop_value: "2636617530",
  prop_countryValue: 1,
  prop_countryOptions: [{id: 1, name: "Iran", code: "+98"}, {id: 2, name: "USA", code: "+1"}],
  prop_cityValue: 101,
  prop_cityOptions: [{id: 101, name: "Tehran", code: "021", countryId: 1}, {id: 201, name: "New York", code: "212", countryId: 2}]
}, {
  INPUT_CHANGE: (_event, _dataArgs, args) => console.log("Phone value", args?.VALUE, args?.COUNTRY, args?.CITY),
  SELECT_COUNTRY_CHANGE: (_event, _dataArgs, args) => console.log("Country changed", args?.COUNTRY),
  SELECT_CITY_CHANGE: (_event, _dataArgs, args) => console.log("City changed", args?.CITY)
});
document.querySelector<HTMLElement>("#app")!.append(phone.getElement());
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
| `SELECT_COUNTRY_CHANGE` | انتخاب کشور | پس از تغییر کشور انتخاب‌شده فراخوانی می‌شود. | `componentArgs.COUNTRY`<br>`componentArgs.CITY`<br>`componentArgs.VALUE (مقدار فعلی)` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `SELECT_CITY_CHANGE` | انتخاب شهر | پس از تغییر شهر انتخاب‌شده فراخوانی می‌شود. | `componentArgs.COUNTRY`<br>`componentArgs.CITY`<br>`componentArgs.VALUE (مقدار فعلی)` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `INPUT_CHANGE` | تغییر ورودی | هنگام تغییر مقدار ورودی فراخوانی می‌شود. | `componentArgs.COUNTRY`<br>`componentArgs.CITY`<br>`componentArgs.VALUE (مقدار فعلی)` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `INPUT_FOCUS` | تمرکز ورودی | هنگامی که ورودی تمرکز می‌گیرد فراخوانی می‌شود. | `componentArgs.COUNTRY`<br>`componentArgs.CITY`<br>`componentArgs.VALUE (مقدار فعلی)` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `INPUT_BLUR` | خروج از ورودی | هنگامی که ورودی تمرکز را از دست می‌دهد فراخوانی می‌شود. | `componentArgs.COUNTRY`<br>`componentArgs.CITY`<br>`componentArgs.VALUE (مقدار فعلی)` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |

## Propهای اصلی

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_name` | `string \| null` | `null` | نام فیلد. |
| `prop_value` | `string \| null` | `""` | شمارهٔ جاری. |
| `prop_countryHas` / `prop_cityHas` | `boolean` | `true` | نمایش انتخاب‌گر کشور و شهر. |
| `prop_countryOptions` | `{id; name; code}[]` | `[]` | کشورها و پیش‌شماره‌ها. |
| `prop_cityOptions` | `{id; name; code; countryId}[]` | `[]` | شهرها و کد منطقه، متصل به کشور. |
| `prop_countryValue` / `prop_cityValue` | `string \| number \| null` | `1` / `101` | گزینه‌های فعال. |
| `prop_countryWidth` / `prop_cityWidth` | `number` | `80` | عرض انتخاب‌گرها. |
| `prop_isDisable` | `boolean` | `false` | غیرفعال‌سازی ورودی. |

## مثال‌های ثبت‌شده

### Default (`input_phone_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createPhone = await Framework.UI.Category.UI.Fetch.Inputs.V1.InputPhone.load();
const phone = createPhone({prop_labelTitle: "Phone number", prop_title: "Phone number", prop_placeholder: "Enter phone number...", prop_name: "input_example_phone", prop_value: "2636617530", prop_countryValue: 1, prop_countryOptions: [{id: 1, name: "Iran", code: "+98"}, {id: 2, name: "USA", code: "+1"}, {id: 3, name: "UK", code: "+44"}, {id: 4, name: "Germany", code: "+49"}], prop_cityValue: 101, prop_cityOptions: [{id: 101, name: "Tehran", code: "021", countryId: 1}, {id: 102, name: "Shiraz", code: "071", countryId: 1}, {id: 201, name: "New York", code: "212", countryId: 2}, {id: 301, name: "London", code: "020", countryId: 3}]});
document.querySelector<HTMLElement>("#app")!.append(phone.getElement());
```

### Without location selectors (`input_phone_without_location_selectors`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createPhone = await Framework.UI.Category.UI.Fetch.Inputs.V1.InputPhone.load();
const phone = createPhone({prop_labelTitle: "Phone number", prop_countryHas: false, prop_cityHas: false, prop_placeholder: "Enter phone number..."});
document.querySelector<HTMLElement>("#app")!.append(phone.getElement());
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
| `prop_backgroundColorForm` | رنگ پس‌زمینه | string | رنگ پس‌زمینهٔ قاب ورودی |
| `prop_formBorderRadius` | گردی قاب | UtilConst.Sizes \| null | اندازهٔ گردی گوشه‌های قاب |
| `prop_colorIcon` | رنگ آیکون | string \| null | رنگ آیکون ورودی |
| `prop_icon` | آیکون | IconDefinition \| null | آیکون اختیاری کنار ورودی |
| `prop_inputClass` | کلاس‌های ورودی | string[] | کلاس‌های CSS اضافی ورودی |
| `prop_inputStyles` | استایل ورودی | Record<string, string> | استایل‌های CSS اضافی ورودی |
| `prop_placeholder` | متن راهنما | string \| null | متنی که هنگام خالی‌بودن ورودی نمایش داده می‌شود |
| `prop_hasRules` | اعتبارسنجی | boolean | اعتبارسنجی ورودی را فعال می‌کند |
| `prop_isAbsoluteRule` | اعتبارسنجی شناور | boolean | پیام‌های اعتبارسنجی را به‌صورت شناور نمایش می‌دهد |
| `prop_listRules` | قواعد اعتبارسنجی | ValidatorRule[] | فهرست قواعد اعتبارسنجی ورودی |
| `prop_msgRules` | پیام‌های اعتبارسنجی | Record<string, string> \| null | پیام‌های سفارشی قواعد اعتبارسنجی |

## لینک‌های مرتبط

این بخش مسیرهای قابل استفاده برای مطالعهٔ مستندات و دریافت metadata یا source نسخهٔ منتشرشده را نگه می‌دارد.

### مستندات مصرف‌کننده

- [راهنمای lazy framework](../../../../README.md#lazy-loading) — بارگذاری component و metadata مسیر.
- [فهرست کامپوننت‌ها](../../../README.md) — پیدا کردن راهنماهای مرتبط.
- [راهنمای component discovery برای MCP](../../../../../mcp/component-discovery.md) — قرارداد manifest و discovery.

### منابع MCP

- سند همین component: `component-manager://consumer-docs/consumer.components.fetch.inputs.v1.input-phone`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentInputPhone/props` |
| `methods` | `component-manager://source/components/componentInputPhone/methods` |
| `schemas` | `component-manager://source/components/componentInputPhone/schemas` |
| `main` | `component-manager://source/components/componentInputPhone/main` |
| `definition` | `component-manager://source/components/componentInputPhone/definition` |
