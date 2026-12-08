# Deposit (`PaymentDeposit`)

از آیکون `PaymentDeposit` برای نمایش مفهوم **Deposit** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Icon for depositing funds to account

**دسته‌بندی:** Payments → Actions  
**مسیر مستند:** `icons/payments/actions/payment-deposit.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `paymentDeposit` |
| نام عمومی | `PaymentDeposit` |
| دسته‌بندی | `Payments/Actions` |
| slug | `paymentDeposit` |
| مسیر مستقیم package | `component-manager/icons/paymentDeposit` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.PaymentDeposit.load()` |
| ViewBox | 350 × 358 |

```json
{
  "id": "paymentDeposit",
  "name": "PaymentDeposit",
  "documentationCategory": "Payments/Actions",
  "slug": "paymentDeposit",
  "exportPath": "component-manager/icons/paymentDeposit",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.PaymentDeposit.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadPaymentDepositIcon() {
  const iconEntry = Framework.Icons.PaymentDeposit;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadPaymentDepositIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
