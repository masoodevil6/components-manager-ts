# Zoom Out (`FilesZoomOut`)

از آیکون `FilesZoomOut` برای نمایش مفهوم **Zoom Out** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Zoom out icon, typically used to exit zoom mode.

**دسته‌بندی:** Files → Toolbars → Zoom  
**مسیر مستند:** `icons/files/toolbars/zoom/files-zoom-out.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `filesZoomOut` |
| نام عمومی | `FilesZoomOut` |
| دسته‌بندی | `Files/Toolbars/Zoom` |
| slug | `filesZoomOut` |
| مسیر مستقیم package | `component-manager/icons/filesZoomOut` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.FilesZoomOut.load()` |
| ViewBox | 24 × 24 |

```json
{
  "id": "filesZoomOut",
  "name": "FilesZoomOut",
  "documentationCategory": "Files/Toolbars/Zoom",
  "slug": "filesZoomOut",
  "exportPath": "component-manager/icons/filesZoomOut",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.FilesZoomOut.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadFilesZoomOutIcon() {
  const iconEntry = Framework.Icons.FilesZoomOut;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadFilesZoomOutIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
