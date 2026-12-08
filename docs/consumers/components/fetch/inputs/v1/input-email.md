# Input Email (`componentInputEmail`)

ورودی اختصاصی ایمیل با مقدار پیش‌فرض خالی، آیکون ایمیل و callbackهای تغییر، focus و blur.

## خلاصهٔ مصرف‌کننده

| Component ID | Slug | مسیر lazy |
|---|---|---|
| `component_input_email` | `input-email` | `Framework.UI.Category.UI.Fetch.Inputs.V1.InputEmail` |

**Fetch Components → Inputs → V1** (`fetch → inputs → v1`)، نسخهٔ `v1.0.0`.

```json
{"componentId":"component_input_email","name":"componentInputEmail","version":"v1.0.0","slug":"input-email","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Fetch.Inputs.V1.InputEmail","loadMethod":"load","methods":["INPUT_CHANGE","INPUT_FOCUS","INPUT_BLUR"]}
```

## دسته‌بندی

**Fetch Components → Inputs → V1**
شناسه‌ها: `fetch → inputs → v1`.

## استفاده

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountEmail() {
  const [createEmail, icon] = await Promise.all([
    Framework.UI.Category.UI.Fetch.Inputs.V1.InputEmail.load(),
    Framework.Icons.UserEmail1.load()
  ]);
  const email = createEmail({prop_name: "email", prop_labelTitle: "Email", prop_title: "Email", prop_placeholder: "name@example.com", prop_icon: icon}, {
    INPUT_CHANGE: (_event, _dataArgs, args) => console.log("Email:", args?.VALUE)
  });
  document.querySelector<HTMLElement>("#app")!.append(email.getElement());
}

void mountEmail();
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

## Propهای اصلی

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_name` | `string \| null` | `null` | نام فیلد. |
| `prop_value` | `string \| null` | `""` | ایمیل اولیه. |
| `prop_isDisable` | `boolean` | `false` | غیرفعال‌سازی. |
| `prop_title` | `string \| null` | `null` | متن کمکی. |
| `prop_placeholder` | `string \| null` | `null` | placeholder. |
| `prop_icon` | icon definition یا `null` | `null` | آیکون ورودی. |
| `prop_iconEmail` | icon definition | آیکون ایمیل داخلی | آیکون مشخص ایمیل. |
| `prop_hasRules` | `boolean` | `true` | فعال‌بودن بخش validation. |
| `prop_listRules` | `ValidatorRule[]` | `[]` | قواعد اعتبارسنجی؛ سازندهٔ عمومی lazy در package موجود نیست. |

## مثال‌های ثبت‌شده

### Default (`input_email_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const [createEmail, icon] = await Promise.all([Framework.UI.Category.UI.Fetch.Inputs.V1.InputEmail.load(), Framework.Icons.UserEmail1.load()]);
const email = createEmail({prop_name: "email", prop_labelTitle: "Email", prop_title: "Email", prop_placeholder: "name@example.com", prop_icon: icon});
document.querySelector<HTMLElement>("#app")!.append(email.getElement());
```

### Validation (`input_email_validation`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createEmail = await Framework.UI.Category.UI.Fetch.Inputs.V1.InputEmail.load();
const email = createEmail({prop_name: "email", prop_labelTitle: "Email", prop_title: "Email address", prop_placeholder: "name@example.com", prop_hasRules: true, prop_msgRules: {"Please enter a valid email address": "Please enter a valid email address"}});
document.querySelector<HTMLElement>("#app")!.append(email.getElement());
```

مثال داخلی علاوه بر این تنظیمات از `NotEmpty` استفاده می‌کند. facade فعلی سازنده‌های ValidatorRule را منتشر نمی‌کند؛ snippet بدون قاعدهٔ مصرف‌کننده، فقط کنترل و پیام‌های validation را آماده می‌کند.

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
| `prop_backgroundColorForm` | رنگ پس‌زمینه | string | رنگ پس‌زمینهٔ قاب ورودی |
| `prop_formBorderRadius` | گردی قاب | UtilConst.Sizes | اندازهٔ گردی گوشه‌های قاب |
| `prop_colorIcon` | رنگ آیکون | string \| null | رنگ آیکون ورودی |
| `prop_inputClass` | کلاس‌های ورودی | string[] | کلاس‌های CSS اضافی ورودی |
| `prop_inputStyles` | استایل ورودی | Record<string, string> | استایل‌های CSS اضافی ورودی |
| `prop_isAbsoluteRule` | اعتبارسنجی شناور | boolean | پیام‌های اعتبارسنجی را به‌صورت شناور نمایش می‌دهد |
| `prop_msgRules` | پیام‌های اعتبارسنجی | Record<string, string> \| null | پیام‌های سفارشی قواعد اعتبارسنجی |

## لینک‌های مرتبط

این بخش مسیرهای قابل استفاده برای مطالعهٔ مستندات و دریافت metadata یا source نسخهٔ منتشرشده را نگه می‌دارد.

### مستندات مصرف‌کننده

- [راهنمای lazy framework](../../../../README.md#lazy-loading) — بارگذاری component و metadata مسیر.
- [فهرست کامپوننت‌ها](../../../README.md) — پیدا کردن راهنماهای مرتبط.
- [راهنمای component discovery برای MCP](../../../../../mcp/component-discovery.md) — قرارداد manifest و discovery.

### منابع MCP

- سند همین component: `component-manager://consumer-docs/consumer.components.fetch.inputs.v1.input-email`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentInputEmail/props` |
| `methods` | `component-manager://source/components/componentInputEmail/methods` |
| `schemas` | `component-manager://source/components/componentInputEmail/schemas` |
| `main` | `component-manager://source/components/componentInputEmail/main` |
| `definition` | `component-manager://source/components/componentInputEmail/definition` |
