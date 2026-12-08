# Payment Amount (`PaymentAmount`)

از آیکون `PaymentAmount` برای نمایش مفهوم **Payment Amount** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Icon for payment amount and financial value

**دسته‌بندی:** Payments → Cash  
**مسیر مستند:** `icons/payments/cash/payment-amount.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `paymentAmount` |
| نام عمومی | `PaymentAmount` |
| دسته‌بندی | `Payments/Cash` |
| slug | `paymentAmount` |
| مسیر مستقیم package | `component-manager/icons/paymentAmount` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.PaymentAmount.load()` |
| ViewBox | 250 × 270 |

```json
{
  "id": "paymentAmount",
  "name": "PaymentAmount",
  "documentationCategory": "Payments/Cash",
  "slug": "paymentAmount",
  "exportPath": "component-manager/icons/paymentAmount",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.PaymentAmount.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadPaymentAmountIcon() {
  const iconEntry = Framework.Icons.PaymentAmount;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadPaymentAmountIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
