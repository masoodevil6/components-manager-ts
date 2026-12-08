# Window Resize Min (`FileWindowResizeMin`)

از آیکون `FileWindowResizeMin` برای نمایش مفهوم **Window Resize Min** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Icon for minimizing a window size

**دسته‌بندی:** Files → Toolbars → Window  
**مسیر مستند:** `icons/files/toolbars/window/file-window-resize-min.md`
**دسته‌بندی‌های دیگر:** Status → Resize

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `fileWindowResizeMin` |
| نام عمومی | `FileWindowResizeMin` |
| دسته‌بندی | `Files/Toolbars/Window` |
| slug | `fileWindowResizeMin` |
| مسیر مستقیم package | `component-manager/icons/fileWindowResizeMin` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.FileWindowResizeMin.load()` |
| ViewBox | 24 × 24 |

```json
{
  "id": "fileWindowResizeMin",
  "name": "FileWindowResizeMin",
  "documentationCategory": "Files/Toolbars/Window",
  "slug": "fileWindowResizeMin",
  "exportPath": "component-manager/icons/fileWindowResizeMin",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.FileWindowResizeMin.load()",
  "additionalCategories": [
    "Status/Resize"
  ]
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadFileWindowResizeMinIcon() {
  const iconEntry = Framework.Icons.FileWindowResizeMin;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadFileWindowResizeMinIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
