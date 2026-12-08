# Pin Open 2 (`StatusPin2Open`)

از آیکون `StatusPin2Open` برای نمایش مفهوم **Pin Open 2** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Icon for open pin and thumbtack variant 2

**دسته‌بندی:** Files → Toolbars → Pin  
**مسیر مستند:** `icons/files/toolbars/pin/status-pin2-open.md`
**دسته‌بندی‌های دیگر:** Status → Pin

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `statusPin2Open` |
| نام عمومی | `StatusPin2Open` |
| دسته‌بندی | `Files/Toolbars/Pin` |
| slug | `statusPin2Open` |
| مسیر مستقیم package | `component-manager/icons/statusPin2Open` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.StatusPin2Open.load()` |
| ViewBox | 201 × 239 |

```json
{
  "id": "statusPin2Open",
  "name": "StatusPin2Open",
  "documentationCategory": "Files/Toolbars/Pin",
  "slug": "statusPin2Open",
  "exportPath": "component-manager/icons/statusPin2Open",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.StatusPin2Open.load()",
  "additionalCategories": [
    "Status/Pin"
  ]
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadStatusPin2OpenIcon() {
  const iconEntry = Framework.Icons.StatusPin2Open;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadStatusPin2OpenIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
