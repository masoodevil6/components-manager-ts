# Leverage (`PaymentLeverage`)

از آیکون `PaymentLeverage` برای نمایش مفهوم **Leverage** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Icon for trading leverage

**دسته‌بندی:** Payments → Leverage  
**مسیر مستند:** `icons/payments/leverage/payment-leverage.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `paymentLeverage` |
| نام عمومی | `PaymentLeverage` |
| دسته‌بندی | `Payments/Leverage` |
| slug | `paymentLeverage` |
| مسیر مستقیم package | `component-manager/icons/paymentLeverage` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.PaymentLeverage.load()` |
| ViewBox | 236 × 164 |

```json
{
  "id": "paymentLeverage",
  "name": "PaymentLeverage",
  "documentationCategory": "Payments/Leverage",
  "slug": "paymentLeverage",
  "exportPath": "component-manager/icons/paymentLeverage",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.PaymentLeverage.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadPaymentLeverageIcon() {
  const iconEntry = Framework.Icons.PaymentLeverage;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadPaymentLeverageIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
