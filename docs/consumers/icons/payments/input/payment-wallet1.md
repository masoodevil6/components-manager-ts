# Wallet 1 (`PaymentWallet1`)

از آیکون `PaymentWallet1` برای نمایش مفهوم **Wallet 1** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Icon for wallet variant 1

**دسته‌بندی:** Payments → Input  
**مسیر مستند:** `icons/payments/input/payment-wallet1.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `paymentWallet1` |
| نام عمومی | `PaymentWallet1` |
| دسته‌بندی | `Payments/Input` |
| slug | `paymentWallet1` |
| مسیر مستقیم package | `component-manager/icons/paymentWallet1` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.PaymentWallet1.load()` |
| ViewBox | 346 × 244 |

```json
{
  "id": "paymentWallet1",
  "name": "PaymentWallet1",
  "documentationCategory": "Payments/Input",
  "slug": "paymentWallet1",
  "exportPath": "component-manager/icons/paymentWallet1",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.PaymentWallet1.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadPaymentWallet1Icon() {
  const iconEntry = Framework.Icons.PaymentWallet1;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadPaymentWallet1Icon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
