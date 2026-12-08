# Wallet Add (`PaymentWalletAdd`)

از آیکون `PaymentWalletAdd` برای نمایش مفهوم **Wallet Add** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Icon for adding funds to wallet

**دسته‌بندی:** Payments → Actions  
**مسیر مستند:** `icons/payments/actions/payment-wallet-add.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `paymentWalletAdd` |
| نام عمومی | `PaymentWalletAdd` |
| دسته‌بندی | `Payments/Actions` |
| slug | `paymentWalletAdd` |
| مسیر مستقیم package | `component-manager/icons/paymentWalletAdd` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.PaymentWalletAdd.load()` |
| ViewBox | 216 × 200 |

```json
{
  "id": "paymentWalletAdd",
  "name": "PaymentWalletAdd",
  "documentationCategory": "Payments/Actions",
  "slug": "paymentWalletAdd",
  "exportPath": "component-manager/icons/paymentWalletAdd",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.PaymentWalletAdd.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadPaymentWalletAddIcon() {
  const iconEntry = Framework.Icons.PaymentWalletAdd;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadPaymentWalletAddIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
