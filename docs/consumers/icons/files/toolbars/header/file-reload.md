# File Reload (`fileReload`)

آیکون فلش چرخشی برای نمایش بارگذاری دوباره یا نوسازی محتوا به کار می‌رود.

**دسته‌بندی:** Files → Toolbars → Header  
**مسیر مستند:** `icons/files/toolbars/header/file-reload.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `fileReload` |
| نام عمومی | `FileReload` |
| دسته‌بندی | Files → Toolbars → Header |
| مسیر مستقیم package | `component-manager/icons/fileReload` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.FileReload.load()` |
| ViewBox | `320 × 325` |

```json
{
  "id": "fileReload",
  "name": "FileReload",
  "documentationCategory": "Files/Toolbars/Header",
  "slug": "fileReload",
  "exportPath": "component-manager/icons/fileReload",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.FileReload.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadFileReloadIcon() {
  const icon = await Framework.Icons.FileReload.load();
  return icon;
}

void loadFileReloadIcon();
```

`load()` تعریف آیکون را برمی‌گرداند و عملیات دریافت دوبارهٔ داده را اجرا نمی‌کند. عنوان و توضیح ترجمه‌شده‌اند؛ مقدار ViewBox این آیکون `320 × 325` است.

## منابع

- [راهنمای Lazy Icons](../../../../README.md#lazy-loading)
