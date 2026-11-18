# Coin Currency (`PaymentCoinCurrency`)

از آیکون `PaymentCoinCurrency` برای نمایش مفهوم **Coin Currency** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Icon for coin and coin currency

**دسته‌بندی:** Payments → Cash  
**مسیر مستند:** `icons/payments/cash/payment-coin-currency.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `paymentCoinCurrency` |
| نام عمومی | `PaymentCoinCurrency` |
| دسته‌بندی | `Payments/Cash` |
| slug | `paymentCoinCurrency` |
| مسیر مستقیم package | `component-manager/icons/paymentCoinCurrency` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.PaymentCoinCurrency.load()` |
| ViewBox | 208 × 240 |

```json
{
  "id": "paymentCoinCurrency",
  "name": "PaymentCoinCurrency",
  "documentationCategory": "Payments/Cash",
  "slug": "paymentCoinCurrency",
  "exportPath": "component-manager/icons/paymentCoinCurrency",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.PaymentCoinCurrency.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadPaymentCoinCurrencyIcon() {
  const iconEntry = Framework.Icons.PaymentCoinCurrency;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadPaymentCoinCurrencyIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
