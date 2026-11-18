# Rial (`PaymentRial`)

از آیکون `PaymentRial` برای نمایش مفهوم **Rial** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Rial icon used to represent payment with the Iranian national currency.

**دسته‌بندی:** Payments → Types  
**مسیر مستند:** `icons/payments/types/payment-rial.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `paymentRial` |
| نام عمومی | `PaymentRial` |
| دسته‌بندی | `Payments/Types` |
| slug | `paymentRial` |
| مسیر مستقیم package | `component-manager/icons/paymentRial` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.PaymentRial.load()` |
| ViewBox | 275 × 275 |

```json
{
  "id": "paymentRial",
  "name": "PaymentRial",
  "documentationCategory": "Payments/Types",
  "slug": "paymentRial",
  "exportPath": "component-manager/icons/paymentRial",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.PaymentRial.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadPaymentRialIcon() {
  const iconEntry = Framework.Icons.PaymentRial;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadPaymentRialIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
