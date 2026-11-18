# Zoom (`FilesZoom`)

از آیکون `FilesZoom` برای نمایش مفهوم **Zoom** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: This group contains icons related to zooming.

**دسته‌بندی:** Files → Toolbars → Zoom  
**مسیر مستند:** `icons/files/toolbars/zoom/files-zoom.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `filesZoom` |
| نام عمومی | `FilesZoom` |
| دسته‌بندی | `Files/Toolbars/Zoom` |
| slug | `filesZoom` |
| مسیر مستقیم package | `component-manager/icons/filesZoom` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.FilesZoom.load()` |
| ViewBox | 24 × 24 |

```json
{
  "id": "filesZoom",
  "name": "FilesZoom",
  "documentationCategory": "Files/Toolbars/Zoom",
  "slug": "filesZoom",
  "exportPath": "component-manager/icons/filesZoom",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.FilesZoom.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadFilesZoomIcon() {
  const iconEntry = Framework.Icons.FilesZoom;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadFilesZoomIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
