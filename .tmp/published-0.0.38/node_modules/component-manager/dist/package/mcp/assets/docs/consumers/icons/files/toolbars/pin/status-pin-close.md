# Pin Close (`StatusPinClose`)

از آیکون `StatusPinClose` برای نمایش مفهوم **Pin Close** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Icon for closed pin and thumbtack

**دسته‌بندی:** Files → Toolbars → Pin  
**مسیر مستند:** `icons/files/toolbars/pin/status-pin-close.md`
**دسته‌بندی‌های دیگر:** Status → Pin

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `statusPinClose` |
| نام عمومی | `StatusPinClose` |
| دسته‌بندی | `Files/Toolbars/Pin` |
| slug | `statusPinClose` |
| مسیر مستقیم package | `component-manager/icons/statusPinClose` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.StatusPinClose.load()` |
| ViewBox | 24 × 24 |

```json
{
  "id": "statusPinClose",
  "name": "StatusPinClose",
  "documentationCategory": "Files/Toolbars/Pin",
  "slug": "statusPinClose",
  "exportPath": "component-manager/icons/statusPinClose",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.StatusPinClose.load()",
  "additionalCategories": [
    "Status/Pin"
  ]
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadStatusPinCloseIcon() {
  const iconEntry = Framework.Icons.StatusPinClose;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadStatusPinCloseIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
