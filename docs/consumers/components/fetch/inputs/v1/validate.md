# Validate (`componentValidate`)

نتیجهٔ اجرای مجموعه‌ای از validatorها را کنار ورودی نمایش می‌دهد و callback نتیجهٔ اعتبارسنجی را ارسال می‌کند.

## خلاصهٔ مصرف‌کننده

`component_validate` · slug: `validate` · نسخه: `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Fetch.Inputs.V1.Validate` · **Fetch Components → Inputs → V1** (`fetch → inputs → v1`).

```json
{"componentId":"component_validate","name":"componentValidate","version":"v1.0.0","slug":"validate","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Fetch.Inputs.V1.Validate","loadMethod":"load","methods":["CHANGE"]}
```

## دسته‌بندی

**Fetch Components → Inputs → V1**
شناسه‌ها: `fetch → inputs → v1`.

## استفاده از facade lazy

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createValidate = await Framework.UI.Category.UI.Fetch.Inputs.V1.Validate.load();
const validate = createValidate({
  prop_value: "",
  prop_title: "Email validation",
  prop_listRules: [],
  prop_msgRules: {Required: "This field is required"}
}, {
  CHANGE: (_event, dataArgs) => console.log("Validation:", dataArgs?.IS_VALID, dataArgs?.MESSAGES, dataArgs?.VALUE)
});
document.querySelector<HTMLElement>("#app")!.append(validate.getElement());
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
| `CHANGE` | تغییر مقدار | با تغییر مقدار ورودی فعال می‌شود؛ IS_VALID, MESSAGES, VALUE دریافت می‌کند | `dataArgs.IS_VALID`<br>`dataArgs.MESSAGES`<br>`dataArgs.VALUE (مقدار فعلی)` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |

## Callback و Propهای اصلی

`CHANGE` هنگام ارزیابی مقدار، `dataArgs.IS_VALID`, `dataArgs.MESSAGES` و `dataArgs.VALUE` را می‌دهد.

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_value` | `string` | `""` | مقداری که باید اعتبارسنجی شود. |
| `prop_listRules` | `ValidatorRule[]` | `[]` | زنجیرهٔ قانون‌ها. |
| `prop_msgRules` | `Record<string, string> \| null` | `null` | بازنویسی متن خطا بر اساس عنوان قانون. |
| `prop_title` | `string` | `"---"` | عنوان validation. |
| `prop_reference` | `string` | `""` | مرجع ورودی برای حالت‌های اتصال. |
| `prop_referenceComponent` | `any` | `null` | کامپوننت مرجع، در صورت اتصال مستقیم. |
| `prop_isAbsolute` | `boolean` | `false` | حالت جای‌گذاری پیام. |
| `prop_size` | `UtilConst.Sizes` | `M` | اندازهٔ نمایش. |
| `prop_iconSuccess` / `prop_iconError` | icon definition یا `null` | `null` | آیکون وضعیت موفق/ناموفق. |

## مثال ثبت‌شده

### Default (`validate_default`)

نمونهٔ داخلی از Observable، input بومی، هفت validator و دو آیکون وضعیت تشکیل شده است. این dependencies در حال حاضر از lazy consumer facade قابل بارگذاری نیستند؛ بنابراین نمونه عیناً از سمت مصرف‌کننده قابل بازسازی نیست. بخش زیر خود component را با callback عمومی آن نشان می‌دهد:

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createValidate = await Framework.UI.Category.UI.Fetch.Inputs.V1.Validate.load();
const validate = createValidate({prop_value: "", prop_title: "All Validators", prop_listRules: []}, {
  CHANGE: (_event, dataArgs) => console.log(dataArgs?.IS_VALID, dataArgs?.MESSAGES, dataArgs?.VALUE)
});
document.querySelector<HTMLElement>("#app")!.append(validate.getElement());
```

برای اجرای قانون‌های واقعی به ValidatorRule instance نیاز است؛ package فعلی سازنده‌های validator را از entry عمومی lazy صادر نمی‌کند. این محدودیت به `Input`, `InputDescription`, `InputPassword`, `InputEmail`, `InputSize`, `InputPrice`, `InputRadioBox`, `InputColor`, `InputFile` و `InputAcl` نیز اثر می‌گذارد، چون propهای validation آن‌ها همین نوع را می‌پذیرند.

## منابع

- [Lazy framework](../../../../README.md#lazy-loading) · [Lazy icons](../../../../README.md#lazy-loading) · [Component discovery](../../../../../mcp/component-discovery.md)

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

- [راهنمای lazy framework](../../../../README.md#lazy-loading) — بارگذاری component و metadata مسیر.
- [فهرست کامپوننت‌ها](../../../README.md) — پیدا کردن راهنماهای مرتبط.
- [راهنمای component discovery برای MCP](../../../../../mcp/component-discovery.md) — قرارداد manifest و discovery.

### منابع MCP

- سند همین component: `component-manager://consumer-docs/consumer.components.fetch.inputs.v1.validate`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentValidate/props` |
| `methods` | `component-manager://source/components/componentValidate/methods` |
| `schemas` | `component-manager://source/components/componentValidate/schemas` |
| `main` | `component-manager://source/components/componentValidate/main` |
| `definition` | `component-manager://source/components/componentValidate/definition` |
