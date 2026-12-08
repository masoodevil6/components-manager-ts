# Input Password (`componentInputPassword`)

ورودی رمز عبور با کنترل نمایش/پنهان‌کردن متن و callbackهای تغییر، focus و blur ارائه می‌کند.

## خلاصهٔ مصرف‌کننده

| Component ID | Slug | مسیر lazy |
|---|---|---|
| `component_input_password` | `input-password` | `Framework.UI.Category.UI.Fetch.Inputs.V1.InputPassword` |

**Fetch Components → Inputs → V1** (`fetch → inputs → v1`)، نسخهٔ `v1.0.0`.

```json
{"componentId":"component_input_password","name":"componentInputPassword","version":"v1.0.0","slug":"input-password","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Fetch.Inputs.V1.InputPassword","loadMethod":"load","methods":["INPUT_CHANGE","INPUT_FOCUS","INPUT_BLUR","TOGGLE_VISIBILITY"]}
```

## دسته‌بندی

**Fetch Components → Inputs → V1**
شناسه‌ها: `fetch → inputs → v1`.

## استفاده

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountPassword() {
  const [createPassword, icon] = await Promise.all([
    Framework.UI.Category.UI.Fetch.Inputs.V1.InputPassword.load(),
    Framework.Icons.UserPassword.load()
  ]);
  const password = createPassword({prop_name: "password", prop_labelTitle: "Password", prop_placeholder: "Enter password", prop_icon: icon}, {
    INPUT_CHANGE: (_event, _dataArgs, args) => console.log("Password changed; length:", String(args?.VALUE ?? "").length),
    TOGGLE_VISIBILITY: () => console.log("Visibility toggled")
  });
  document.querySelector<HTMLElement>("#app")!.append(password.getElement());
}

void mountPassword();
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
| `TOGGLE_VISIBILITY` | تغییر نمایش مقدار | پس از تغییر نمایش یا پنهان‌سازی مقدار فراخوانی می‌شود. | — | `void`؛ مقدار برگشتی استفاده نمی‌شود. |

## Propهای مهم

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_name` | `string \| null` | `null` | نام فیلد. |
| `prop_value` | `string \| null` | `null` | مقدار رمز. |
| `prop_isDisable` | `boolean` | `false` | غیرفعال‌کردن ورودی. |
| `prop_title` | `string \| null` | `null` | متن توضیحی. |
| `prop_placeholder` | `string \| null` | `null` | placeholder. |
| `prop_icon` | icon definition یا `null` | `null` | آیکون ورودی. |
| `prop_hasRules` | `boolean` | `true` | نمایش/اجرای بخش validation را فعال می‌کند. |
| `prop_listRules` | `ValidatorRule[]` | `[]` | قوانین اعتبارسنجی. سازنده‌های validator در lazy consumer API ارائه نشده‌اند. |

## مثال‌های ثبت‌شده

### Default (`input_password_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const [createPassword, icon] = await Promise.all([Framework.UI.Category.UI.Fetch.Inputs.V1.InputPassword.load(), Framework.Icons.UserPassword.load()]);
const password = createPassword({prop_name: "password", prop_labelTitle: "Password", prop_placeholder: "Enter password", prop_icon: icon});
document.querySelector<HTMLElement>("#app")!.append(password.getElement());
```

### With validation (`input_password_with_validation`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createPassword = await Framework.UI.Category.UI.Fetch.Inputs.V1.InputPassword.load();
const password = createPassword({prop_name: "password", prop_labelTitle: "Password", prop_title: "Password", prop_hasRules: true});
document.querySelector<HTMLElement>("#app")!.append(password.getElement());
```

مثال داخلی برای این حالت `NotEmpty` هم می‌سازد. snippet قابل‌اجرا در consumer فقط جایگاه تنظیم validation را فعال می‌کند؛ برای اعمال قاعدهٔ واقعی باید ValidatorRule سازگار را از برنامهٔ خود تأمین کنید.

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

- سند همین component: `component-manager://consumer-docs/consumer.components.fetch.inputs.v1.input-password`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentInputPassword/props` |
| `methods` | `component-manager://source/components/componentInputPassword/methods` |
| `schemas` | `component-manager://source/components/componentInputPassword/schemas` |
| `main` | `component-manager://source/components/componentInputPassword/main` |
| `definition` | `component-manager://source/components/componentInputPassword/definition` |
