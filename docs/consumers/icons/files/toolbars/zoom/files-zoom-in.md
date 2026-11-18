# Zoom In (`FilesZoomIn`)

از آیکون `FilesZoomIn` برای نمایش مفهوم **Zoom In** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Zoom in icon, typically used to enter fullscreen or zoom in.

**دسته‌بندی:** Files → Toolbars → Zoom  
**مسیر مستند:** `icons/files/toolbars/zoom/files-zoom-in.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `filesZoomIn` |
| نام عمومی | `FilesZoomIn` |
| دسته‌بندی | `Files/Toolbars/Zoom` |
| slug | `filesZoomIn` |
| مسیر مستقیم package | `component-manager/icons/filesZoomIn` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.FilesZoomIn.load()` |
| ViewBox | 24 × 24 |

```json
{
  "id": "filesZoomIn",
  "name": "FilesZoomIn",
  "documentationCategory": "Files/Toolbars/Zoom",
  "slug": "filesZoomIn",
  "exportPath": "component-manager/icons/filesZoomIn",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.FilesZoomIn.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadFilesZoomInIcon() {
  const iconEntry = Framework.Icons.FilesZoomIn;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadFilesZoomInIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
