# Input OTP (`componentInputOtp`)

ورودی کد یک‌بارمصرف با طول قابل‌تنظیم، شمارش‌گر درخواست مجدد و callbackهای چرخهٔ ورود کد ارائه می‌دهد.

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| Component ID | `component_input_otp` |
| نام | `componentInputOtp` |
| نسخهٔ تعریف | `v1.0.0` |
| Slug | `input-otp` |
| ورودی lazy | `component-manager/lazy/framework` |
| مسیر فعلی در facade | `Framework.UI.Category.UI.Fetch.Inputs.V1.InputOtp` |
| روش بارگذاری | `load()` |

```json
{
  "componentId": "component_input_otp",
  "name": "componentInputOtp",
  "version": "v1.0.0",
  "slug": "input-otp",
  "consumerEntryPoint": "component-manager/lazy/framework",
  "consumerAccessPath": "Framework.UI.Category.UI.Fetch.Inputs.V1.InputOtp",
  "loadMethod": "load",
  "methods": ["GET_NEW_TOKEN", "FINISH_TOKEN", "CHANGE", "COMPLETE"]
}
```

## دسته‌بندی

**Fetch Components → Inputs → V1**  
شناسه‌ها: `fetch → inputs → v1`.

## استفادهٔ پایه با lazy loading

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountOtp() {
  const createOtp = await Framework.UI.Category.UI.Fetch.Inputs.V1.InputOtp.load();
  const otp = createOtp({
    prop_name: "loginOtp",
    prop_input: "0912-345-6789",
    prop_length: 6,
    prop_langs: {
      _title_otp_description: "A code was sent to this number",
      _tooltip_otp_description: "Enter the one-time code to sign in"
    }
  }, {
    GET_NEW_TOKEN: () => console.log("Request another code"),
    FINISH_TOKEN: () => console.log("Resend countdown ended"),
    CHANGE: () => console.log("Current code:", otp.call_getValue()),
    COMPLETE: () => console.log("The code is complete:", otp.call_getValue())
  });

  document.querySelector<HTMLElement>("#app")!.append(otp.getElement());
  otp.call_startCountdown(30);
}

void mountOtp();
```

`call_startCountdown(durationForEndMinutes)` را بعد از mount یا هنگام ارسال کد اجرا کنید؛ آرگومان بر حسب دقیقه است. اگر زمان به صفر برسد، `GET_NEW_TOKEN` امکان درخواست مجدد را فراهم می‌کند؛ پس از اتمام شمارش‌گر، `FINISH_TOKEN` اجرا می‌شود.

## HELPER METHODS

این جدول متدهای اختصاصی‌ای را نشان می‌دهد که مصرف‌کننده مستقیماً روی نمونه فراخوانی می‌کند. متدهای عمومی مشترک مانند `get`, `set`, `getElement`, `getReactiveElement` و `dispose` در اینجا تکرار نمی‌شوند؛ callbackها در بخش EVENTS مستند شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| `call_startCountdown(durationForEndMinutes: number)` | شروع شمارش معکوس | زمان پایان مجدد درخواست کد را بر حسب دقیقه از لحظهٔ فراخوانی تنظیم می‌کند. | `durationForEndMinutes` | `void` |
| `call_getValue()` | دریافت مقدار OTP | مقدار فعلی کد یک‌بارمصرف را برمی‌گرداند. | — | `string` |

## EVENTS

callbackها با امضای `(event, dataArgs, componentArgs)` اجرا می‌شوند. `dataArgs` دادهٔ رخداد و `componentArgs` مقادیر propهایی است که در تنظیم callback تعریف شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| `GET_NEW_TOKEN` | درخواست کد تازه | هنگام درخواست کد یک‌بارمصرف تازه فراخوانی می‌شود. | — | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `FINISH_TOKEN` | پایان اعتبار کد | هنگام پایان اعتبار کد یک‌بارمصرف فراخوانی می‌شود. | — | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `CHANGE` | تغییر مقدار | پس از تغییر مقدار یا انتخاب کنترل فراخوانی می‌شود. | — | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `COMPLETE` | تکمیل ورودی | هنگامی که ورودی کامل می‌شود فراخوانی می‌شود. | — | `void`؛ مقدار برگشتی استفاده نمی‌شود. |

## رویدادها

| Method | کاربرد |
|---|---|
| `GET_NEW_TOKEN` | کاربر درخواست کد تازه می‌کند. |
| `FINISH_TOKEN` | شمارش‌گر درخواست مجدد پایان می‌یابد. |
| `CHANGE` | مقدار ورودی کد تغییر می‌کند. مقدار را با `call_getValue()` بخوانید. |
| `COMPLETE` | تمام خانه‌های کد پر شده‌اند. مقدار را با `call_getValue()` بخوانید. |

## Propها

| Prop | نوع | پیش‌فرض | رفتار |
|---|---|---:|---|
| `prop_name` | `string` | `"otp"` | نام فیلد. |
| `prop_input` | `string \| null` | `null` | شماره یا شناسه‌ای که پیام به آن ارسال شده است. |
| `prop_langs` | `{_title_otp_description?: string; _tooltip_otp_description?: string \| null}` | عنوان فارسی پیش‌فرض و tooltip خالی | متن عنوان و tooltip را برای زبان برنامه تنظیم می‌کند. |
| `prop_length` | `number` | `6` | تعداد خانه‌های کد یک‌بارمصرف. |

## مثال ثبت‌شده

### Default (`input_otp_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountOtpDefault() {
  const createOtp = await Framework.UI.Category.UI.Fetch.Inputs.V1.InputOtp.load();
  let otp: ReturnType<typeof createOtp>;
  otp = createOtp({
    classList: ["col-md-6", "col-12", "border", "p-3"],
    prop_input: "0912-345-6789",
    prop_length: 6,
    prop_langs: {
      _title_otp_description: "کد برای شماره زیر ارسال شد",
      _tooltip_otp_description: "کد یکبارمصرف برای ورود به سیستم است"
    }
  }, {
    GET_NEW_TOKEN: () => {
      console.log("request a new OTP");
      otp.call_startCountdown(0.1);
    },
    FINISH_TOKEN: () => console.log("OTP countdown finished"),
    CHANGE: () => console.log("OTP changed:", otp.call_getValue())
  });

  document.querySelector<HTMLElement>("#app")!.append(otp.getElement());
  otp.call_startCountdown(0.1);
}

void mountOtpDefault();
```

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

- سند همین component: `component-manager://consumer-docs/consumer.components.fetch.inputs.v1.input-otp`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentInputOtp/props` |
| `methods` | `component-manager://source/components/componentInputOtp/methods` |
| `schemas` | `component-manager://source/components/componentInputOtp/schemas` |
| `main` | `component-manager://source/components/componentInputOtp/main` |
| `definition` | `component-manager://source/components/componentInputOtp/definition` |
