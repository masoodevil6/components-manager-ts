# Window Resize Max (`FileWindowResizeMax`)

از آیکون `FileWindowResizeMax` برای نمایش مفهوم **Window Resize Max** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Icon for maximizing a window

**دسته‌بندی:** Files → Toolbars → Window  
**مسیر مستند:** `icons/files/toolbars/window/file-window-resize-max.md`
**دسته‌بندی‌های دیگر:** Status → Resize

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `fileWindowResizeMax` |
| نام عمومی | `FileWindowResizeMax` |
| دسته‌بندی | `Files/Toolbars/Window` |
| slug | `fileWindowResizeMax` |
| مسیر مستقیم package | `component-manager/icons/fileWindowResizeMax` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.FileWindowResizeMax.load()` |
| ViewBox | 24 × 24 |

```json
{
  "id": "fileWindowResizeMax",
  "name": "FileWindowResizeMax",
  "documentationCategory": "Files/Toolbars/Window",
  "slug": "fileWindowResizeMax",
  "exportPath": "component-manager/icons/fileWindowResizeMax",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.FileWindowResizeMax.load()",
  "additionalCategories": [
    "Status/Resize"
  ]
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadFileWindowResizeMaxIcon() {
  const iconEntry = Framework.Icons.FileWindowResizeMax;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadFileWindowResizeMaxIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
