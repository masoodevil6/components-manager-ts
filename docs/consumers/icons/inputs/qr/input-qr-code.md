# QR Code (`InputQrCode`)

از آیکون `InputQrCode` برای نمایش مفهوم **QR Code** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Icon for QR code input and data scanning

**دسته‌بندی:** Inputs → QR  
**مسیر مستند:** `icons/inputs/qr/input-qr-code.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `inputQrCode` |
| نام عمومی | `InputQrCode` |
| دسته‌بندی | `Inputs/QR` |
| slug | `inputQrCode` |
| مسیر مستقیم package | `component-manager/icons/inputQrCode` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.InputQrCode.load()` |
| ViewBox | 300 × 300 |

```json
{
  "id": "inputQrCode",
  "name": "InputQrCode",
  "documentationCategory": "Inputs/QR",
  "slug": "inputQrCode",
  "exportPath": "component-manager/icons/inputQrCode",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.InputQrCode.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadInputQrCodeIcon() {
  const iconEntry = Framework.Icons.InputQrCode;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadInputQrCodeIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
