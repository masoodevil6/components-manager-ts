# Pin Open (`StatusPinOpen`)

از آیکون `StatusPinOpen` برای نمایش مفهوم **Pin Open** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Icon for open pin and thumbtack

**دسته‌بندی:** Files → Toolbars → Pin  
**مسیر مستند:** `icons/files/toolbars/pin/status-pin-open.md`
**دسته‌بندی‌های دیگر:** Status → Pin

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `statusPinOpen` |
| نام عمومی | `StatusPinOpen` |
| دسته‌بندی | `Files/Toolbars/Pin` |
| slug | `statusPinOpen` |
| مسیر مستقیم package | `component-manager/icons/statusPinOpen` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.StatusPinOpen.load()` |
| ViewBox | 24 × 24 |

```json
{
  "id": "statusPinOpen",
  "name": "StatusPinOpen",
  "documentationCategory": "Files/Toolbars/Pin",
  "slug": "statusPinOpen",
  "exportPath": "component-manager/icons/statusPinOpen",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.StatusPinOpen.load()",
  "additionalCategories": [
    "Status/Pin"
  ]
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadStatusPinOpenIcon() {
  const iconEntry = Framework.Icons.StatusPinOpen;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadStatusPinOpenIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
