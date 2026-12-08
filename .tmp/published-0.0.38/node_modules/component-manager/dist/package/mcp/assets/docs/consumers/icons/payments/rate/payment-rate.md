# Rate (`PaymentRate`)

از آیکون `PaymentRate` برای نمایش مفهوم **Rate** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Icon for rate and value measurement in payments

**دسته‌بندی:** Payments → Rate  
**مسیر مستند:** `icons/payments/rate/payment-rate.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `paymentRate` |
| نام عمومی | `PaymentRate` |
| دسته‌بندی | `Payments/Rate` |
| slug | `paymentRate` |
| مسیر مستقیم package | `component-manager/icons/paymentRate` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.PaymentRate.load()` |
| ViewBox | 290 × 270 |

```json
{
  "id": "paymentRate",
  "name": "PaymentRate",
  "documentationCategory": "Payments/Rate",
  "slug": "paymentRate",
  "exportPath": "component-manager/icons/paymentRate",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.PaymentRate.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadPaymentRateIcon() {
  const iconEntry = Framework.Icons.PaymentRate;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadPaymentRateIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
