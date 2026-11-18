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

## منابع مصرف‌کننده

- [راهنمای lazy framework](../../../../README.md#lazy-loading)
- [راهنمای component discovery برای MCP](../../../../../mcp/component-discovery.md)
