# Input Simple (`componentInputSimple`)

ورودی متنی پایه برای فرم‌های مصرف‌کننده، با پشتیبانی از مقدار reactive، غیرفعال‌سازی، focus/blur و پاک‌کردن مقدار.

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| Component ID | `component_input_simple` |
| نام | `componentInputSimple` |
| نسخهٔ تعریف | `v1.0.0` |
| Slug | `input-simple` |
| ورودی lazy | `component-manager/lazy/framework` |
| مسیر فعلی در facade | `Framework.UI.Category.UI.Simples.InputSimple` |
| روش بارگذاری | `load()` |

```json
{
  "componentId": "component_input_simple",
  "name": "componentInputSimple",
  "version": "v1.0.0",
  "slug": "input-simple",
  "consumerEntryPoint": "component-manager/lazy/framework",
  "consumerAccessPath": "Framework.UI.Category.UI.Simples.InputSimple",
  "loadMethod": "load",
  "methods": ["INPUT_CHANGE", "INPUT_FOCUS", "INPUT_BLUR"]
}
```

## دسته‌بندی

**کامپوننت‌های دریافت داده → ورودی‌ها → ساده**  
`fetch → inputs → simple`

شناسه‌های دسته‌بندی: `fetch → inputs → simple`. مسیر facade در lazy API جداست و در خلاصه آمده است.

## استفادهٔ پایه با lazy loading

در این مثال، `classList` کلاس‌های wrapper را می‌گیرد و `prop_inputName` نام فیلد فرم را تنظیم می‌کند:

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountEmailInput() {
  const createInput = await Framework.UI.Category.UI.Simples.InputSimple.load();
  const emailInput = createInput(
    {
      classList: ["col-md-6", "col-12"],
      prop_inputName: "email",
      prop_inputType: "email",
      prop_inputPlaceholder: "name@example.com",
      prop_inputValue: ""
    },
    {
      INPUT_CHANGE: (_event, _dataArgs, componentArgs) => {
        console.log("Input changed", componentArgs?.VALUE);
      }
    }
  );

  document.querySelector<HTMLElement>("#app")!.append(emailInput.getElement());
}

void mountEmailInput();
```

ورودی ساده مقدار خالی را هنگام تغییر به `null` تبدیل می‌کند. برای استایل خود input از `prop_inputClass` و `prop_inputStyles` استفاده کنید؛ `classList` و `styles` به wrapper کامپوننت مربوط‌اند.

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
| `INPUT_CHANGE` | تغییر مقدار | `VALUE`: مقدار فعلی؛ برای مقدار خالی `null` است. |
| `INPUT_FOCUS` | focus ورودی | `VALUE`: مقدار فعلی؛ برای مقدار خالی `null` است. |
| `INPUT_BLUR` | خروج focus | `VALUE`: مقدار فعلی؛ برای مقدار خالی `null` است. |

## Propها

### مقدار و رفتار

| Prop | نوع مصرف‌کننده | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_inputName` | `string \| null` | `null` | مقدار attribute `name` فیلد. |
| `prop_inputValue` | `string \| null` | `null` | مقدار ورودی؛ تغییر کاربر این prop را به‌روزرسانی می‌کند. رشتهٔ خالی در event به `null` تبدیل می‌شود. |
| `prop_inputDisable` | `boolean` | `false` | غیرفعال‌کردن input و عملیات پاک‌کردن. |
| `prop_inputReadOnly` | `boolean` | `false` | متن را فقط‌خواندنی می‌کند و امکان فوکوس و کلیک را حفظ می‌کند. |
| `prop_inputType` | `string` | `"string"` | نوع ورودی: `string`, `number`, `email`, `password`, `tel`, `url`, `search`, `date`, `time`, `datetime-local`. مقدار `string` به input متنی بومی نگاشت می‌شود. |
| `prop_inputPlaceholder` | `string \| null` | `null` | متن راهنمای ورودی. |
| `prop_inputFor` | `string \| null` | `null` | مقدار attribute بومی `for` در input. |
| `prop_inputMin` | `number \| null` | `null` | حداقل مقدار برای نوع‌های عددی/زمانی سازگار با HTML. |
| `prop_inputMax` | `number \| null` | `null` | حداکثر مقدار برای نوع‌های عددی/زمانی سازگار با HTML. |

### ظاهر ورودی

| Prop | نوع مصرف‌کننده | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_inputClass` | `string[]` | `["form-control"]` | کلاس‌های خود input. |
| `prop_inputStyles` | `Record<string, string>` | `{}` | styleهای inline خود input. |
| `prop_inputBorderColor` | `string \| null` | `null` | رنگ border در حالت عادی؛ null از رنگ پیش‌فرض سیستم استفاده می‌کند. |
| `prop_inputBorderColorFocus` | `string \| null` | `null` | رنگ border هنگام focus؛ null از رنگ پیش‌فرض focus استفاده می‌کند. |
| `prop_inputBorderWidth` | `UtilConst.Sizes` | `Medium` | اندازهٔ استاندارد ضخامت border. |
| `prop_inputBorderRadius` | `UtilConst.Sizes \| null` | `Medium` | اندازهٔ استاندارد گوشه‌ها؛ null گوشه‌ها را حذف می‌کند. |
| `prop_inputBorderTopLeftRadiusHas` | `boolean \| null` | `true` | نمایش گردی گوشهٔ بالا-چپ؛ در حالت پیش‌فرض گرد است. |
| `prop_inputBorderTopRightRadiusHas` | `boolean \| null` | `true` | نمایش گردی گوشهٔ بالا-راست؛ در حالت پیش‌فرض گرد است. |
| `prop_inputBorderBottomLeftRadiusHas` | `boolean \| null` | `true` | نمایش گردی گوشهٔ پایین-چپ؛ در حالت پیش‌فرض گرد است. |
| `prop_inputBorderBottomRightRadiusHas` | `boolean \| null` | `true` | نمایش گردی گوشهٔ پایین-راست؛ در حالت پیش‌فرض گرد است. |
| `prop_inputBorderTopHas` | `boolean` | `true` | نمایش border بالا. |
| `prop_inputBorderRightHas` | `boolean` | `true` | نمایش border راست. |
| `prop_inputBorderBottomHas` | `boolean` | `true` | نمایش border پایین. |
| `prop_inputBorderLeftHas` | `boolean` | `true` | نمایش border چپ. |

## به‌روزرسانی پس از ساخت

```ts
emailInput.set("prop_inputValue", "person@example.com");
emailInput.set("prop_inputDisable", true);
```

## مثال‌های ثبت‌شده برای Input Simple

### Default (`input_simple_default`)

این نمونه همان ورودی ایمیل همراه با callback تغییر مقدار را می‌سازد:

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountInputSimpleDefault() {
  const createInput = await Framework.UI.Category.UI.Simples.InputSimple.load();
  const input = createInput(
    {
      classList: ["col-md-6", "col-12"],
      prop_inputName: "email",
      prop_inputType: "email",
      prop_inputPlaceholder: "name@example.com",
      prop_inputValue: ""
    },
    {
      INPUT_CHANGE: (_event, _dataArgs, componentArgs) => console.log("Input changed", componentArgs?.VALUE),
      INPUT_FOCUS: () => console.log("Input focused"),
      INPUT_BLUR: () => console.log("Input blurred")
    }
  );

  document.querySelector<HTMLElement>("#app")!.append(input.getElement());
}

void mountInputSimpleDefault();
```

## Propهای تکمیلی

این جدول propهای مصرف‌کننده‌ای را فهرست می‌کند که در توضیحات و مثال‌های قبلی این راهنما نیامده‌اند.

| Prop | عنوان | نوع | توضیح |
|---|---|---|---|
| `selector` | سلکتور | string \| null | سلکتور عنصر هدف برای جای‌گذاری کامپوننت |
| `append` | افزودن به عنصر هدف | boolean | اگر فعال باشد، کامپوننت به عنصر هدف اضافه می‌شود؛ در غیر این صورت محتوای عنصر هدف را جایگزین می‌کند. |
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

- سند همین component: `component-manager://consumer-docs/consumer.components.fetch.inputs.simple.input-simple`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentInputSimple/props` |
| `methods` | `component-manager://source/components/componentInputSimple/methods` |
| `schemas` | `component-manager://source/components/componentInputSimple/schemas` |
| `main` | `component-manager://source/components/componentInputSimple/main` |
| `definition` | `component-manager://source/components/componentInputSimple/definition` |
