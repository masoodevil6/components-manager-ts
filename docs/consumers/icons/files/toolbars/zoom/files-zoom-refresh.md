# Reset Zoom (`FilesZoomRefresh`)

از آیکون `FilesZoomRefresh` برای نمایش مفهوم **Reset Zoom** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Icon to reset the zoom level to default.

**دسته‌بندی:** Files → Toolbars → Zoom  
**مسیر مستند:** `icons/files/toolbars/zoom/files-zoom-refresh.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `filesZoomRefresh` |
| نام عمومی | `FilesZoomRefresh` |
| دسته‌بندی | `Files/Toolbars/Zoom` |
| slug | `filesZoomRefresh` |
| مسیر مستقیم package | `component-manager/icons/filesZoomRefresh` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.FilesZoomRefresh.load()` |
| ViewBox | 24 × 24 |

```json
{
  "id": "filesZoomRefresh",
  "name": "FilesZoomRefresh",
  "documentationCategory": "Files/Toolbars/Zoom",
  "slug": "filesZoomRefresh",
  "exportPath": "component-manager/icons/filesZoomRefresh",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.FilesZoomRefresh.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadFilesZoomRefreshIcon() {
  const iconEntry = Framework.Icons.FilesZoomRefresh;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadFilesZoomRefreshIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
