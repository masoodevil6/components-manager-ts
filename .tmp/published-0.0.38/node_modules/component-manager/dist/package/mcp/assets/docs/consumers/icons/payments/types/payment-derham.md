# Derham (`PaymentDerham`)

از آیکون `PaymentDerham` برای نمایش مفهوم **Derham** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Derham coin icon used to represent payment with the UAE currency.

**دسته‌بندی:** Payments → Types  
**مسیر مستند:** `icons/payments/types/payment-derham.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `paymentDerham` |
| نام عمومی | `PaymentDerham` |
| دسته‌بندی | `Payments/Types` |
| slug | `paymentDerham` |
| مسیر مستقیم package | `component-manager/icons/paymentDerham` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.PaymentDerham.load()` |
| ViewBox | 275 × 275 |

```json
{
  "id": "paymentDerham",
  "name": "PaymentDerham",
  "documentationCategory": "Payments/Types",
  "slug": "paymentDerham",
  "exportPath": "component-manager/icons/paymentDerham",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.PaymentDerham.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadPaymentDerhamIcon() {
  const iconEntry = Framework.Icons.PaymentDerham;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadPaymentDerhamIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
