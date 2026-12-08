# File Filter (`fileFilter`)

آیکون قیف برای نمایش فیلترکردن فایل‌ها یا محدودکردن نتایج فهرست است.

**دسته‌بندی:** Files → Toolbars → Header  
**مسیر مستند:** `icons/files/toolbars/header/file-filter.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `fileFilter` |
| نام عمومی | `FileFilter` |
| دسته‌بندی | Files → Toolbars → Header |
| مسیر مستقیم package | `component-manager/icons/fileFilter` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.FileFilter.load()` |
| ViewBox | `24 × 24` |

```json
{
  "id": "fileFilter",
  "name": "FileFilter",
  "documentationCategory": "Files/Toolbars/Header",
  "slug": "fileFilter",
  "exportPath": "component-manager/icons/fileFilter",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.FileFilter.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadFileFilterIcon() {
  const icon = await Framework.Icons.FileFilter.load();
  return icon;
}

void loadFileFilterIcon();
```

`load()` فقط تعریف آیکون را آماده می‌کند؛ منطق اعمال فیلتر باید در برنامهٔ مصرف‌کننده پیاده شود. عنوان و توضیح ترجمه‌شده‌اند و loader مقدار `ariaLabel` خوانا را فراهم می‌کند.

## منابع

- [راهنمای Lazy Icons](../../../../README.md#lazy-loading)
