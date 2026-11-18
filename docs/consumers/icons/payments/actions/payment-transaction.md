# Transaction (`PaymentTransaction`)

از آیکون `PaymentTransaction` برای نمایش مفهوم **Transaction** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Icon for financial transfer and transaction

**دسته‌بندی:** Payments → Actions  
**مسیر مستند:** `icons/payments/actions/payment-transaction.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `paymentTransaction` |
| نام عمومی | `PaymentTransaction` |
| دسته‌بندی | `Payments/Actions` |
| slug | `paymentTransaction` |
| مسیر مستقیم package | `component-manager/icons/paymentTransaction` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.PaymentTransaction.load()` |
| ViewBox | 350 × 358 |

```json
{
  "id": "paymentTransaction",
  "name": "PaymentTransaction",
  "documentationCategory": "Payments/Actions",
  "slug": "paymentTransaction",
  "exportPath": "component-manager/icons/paymentTransaction",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.PaymentTransaction.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadPaymentTransactionIcon() {
  const iconEntry = Framework.Icons.PaymentTransaction;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadPaymentTransactionIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
