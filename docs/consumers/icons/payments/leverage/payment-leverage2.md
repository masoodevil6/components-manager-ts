# Leverage 2 (`PaymentLeverage2`)

از آیکون `PaymentLeverage2` برای نمایش مفهوم **Leverage 2** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Icon for trading leverage variant 2

**دسته‌بندی:** Payments → Leverage  
**مسیر مستند:** `icons/payments/leverage/payment-leverage2.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `paymentLeverage2` |
| نام عمومی | `PaymentLeverage2` |
| دسته‌بندی | `Payments/Leverage` |
| slug | `paymentLeverage2` |
| مسیر مستقیم package | `component-manager/icons/paymentLeverage2` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.PaymentLeverage2.load()` |
| ViewBox | 340 × 260 |

```json
{
  "id": "paymentLeverage2",
  "name": "PaymentLeverage2",
  "documentationCategory": "Payments/Leverage",
  "slug": "paymentLeverage2",
  "exportPath": "component-manager/icons/paymentLeverage2",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.PaymentLeverage2.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadPaymentLeverage2Icon() {
  const iconEntry = Framework.Icons.PaymentLeverage2;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadPaymentLeverage2Icon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
