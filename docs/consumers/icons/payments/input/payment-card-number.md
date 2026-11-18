# Card Number (`PaymentCardNumber`)

از آیکون `PaymentCardNumber` برای نمایش مفهوم **Card Number** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Icon for bank card number

**دسته‌بندی:** Payments → Input  
**مسیر مستند:** `icons/payments/input/payment-card-number.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `paymentCardNumber` |
| نام عمومی | `PaymentCardNumber` |
| دسته‌بندی | `Payments/Input` |
| slug | `paymentCardNumber` |
| مسیر مستقیم package | `component-manager/icons/paymentCardNumber` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.PaymentCardNumber.load()` |
| ViewBox | 316 × 221 |

```json
{
  "id": "paymentCardNumber",
  "name": "PaymentCardNumber",
  "documentationCategory": "Payments/Input",
  "slug": "paymentCardNumber",
  "exportPath": "component-manager/icons/paymentCardNumber",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.PaymentCardNumber.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadPaymentCardNumberIcon() {
  const iconEntry = Framework.Icons.PaymentCardNumber;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadPaymentCardNumberIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
