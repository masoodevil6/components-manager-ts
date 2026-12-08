# Withdrawal (`PaymentWithDrawal`)

از آیکون `PaymentWithDrawal` برای نمایش مفهوم **Withdrawal** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Icon for withdrawing funds from account

**دسته‌بندی:** Payments → Actions  
**مسیر مستند:** `icons/payments/actions/payment-with-drawal.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `paymentWithDrawal` |
| نام عمومی | `PaymentWithDrawal` |
| دسته‌بندی | `Payments/Actions` |
| slug | `paymentWithDrawal` |
| مسیر مستقیم package | `component-manager/icons/paymentWithDrawal` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.PaymentWithDrawal.load()` |
| ViewBox | 350 × 358 |

```json
{
  "id": "paymentWithDrawal",
  "name": "PaymentWithDrawal",
  "documentationCategory": "Payments/Actions",
  "slug": "paymentWithDrawal",
  "exportPath": "component-manager/icons/paymentWithDrawal",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.PaymentWithDrawal.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadPaymentWithDrawalIcon() {
  const iconEntry = Framework.Icons.PaymentWithDrawal;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadPaymentWithDrawalIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
