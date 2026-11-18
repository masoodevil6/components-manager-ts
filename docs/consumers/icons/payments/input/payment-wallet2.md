# Wallet 2 (`PaymentWallet2`)

از آیکون `PaymentWallet2` برای نمایش مفهوم **Wallet 2** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Icon for wallet variant 2

**دسته‌بندی:** Payments → Input  
**مسیر مستند:** `icons/payments/input/payment-wallet2.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `paymentWallet2` |
| نام عمومی | `PaymentWallet2` |
| دسته‌بندی | `Payments/Input` |
| slug | `paymentWallet2` |
| مسیر مستقیم package | `component-manager/icons/paymentWallet2` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.PaymentWallet2.load()` |
| ViewBox | 197 × 203 |

```json
{
  "id": "paymentWallet2",
  "name": "PaymentWallet2",
  "documentationCategory": "Payments/Input",
  "slug": "paymentWallet2",
  "exportPath": "component-manager/icons/paymentWallet2",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.PaymentWallet2.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadPaymentWallet2Icon() {
  const iconEntry = Framework.Icons.PaymentWallet2;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadPaymentWallet2Icon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
