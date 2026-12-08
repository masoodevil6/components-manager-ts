# Cash Currency (`PaymentCashCurrency`)

از آیکون `PaymentCashCurrency` برای نمایش مفهوم **Cash Currency** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Icon for banknote and cash currency

**دسته‌بندی:** Payments → Cash  
**مسیر مستند:** `icons/payments/cash/payment-cash-currency.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `paymentCashCurrency` |
| نام عمومی | `PaymentCashCurrency` |
| دسته‌بندی | `Payments/Cash` |
| slug | `paymentCashCurrency` |
| مسیر مستقیم package | `component-manager/icons/paymentCashCurrency` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.PaymentCashCurrency.load()` |
| ViewBox | 145 × 57 |

```json
{
  "id": "paymentCashCurrency",
  "name": "PaymentCashCurrency",
  "documentationCategory": "Payments/Cash",
  "slug": "paymentCashCurrency",
  "exportPath": "component-manager/icons/paymentCashCurrency",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.PaymentCashCurrency.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadPaymentCashCurrencyIcon() {
  const iconEntry = Framework.Icons.PaymentCashCurrency;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadPaymentCashCurrencyIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
