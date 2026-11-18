# File Empty (`fileEmpty`)

آیکون دایرهٔ خط‌خورده برای نشان‌دادن خالی‌بودن یا نبود داده استفاده می‌شود.

**دسته‌بندی:** Files → Toolbars → Header  
**مسیر مستند:** `icons/files/toolbars/header/file-empty.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `fileEmpty` |
| نام عمومی | `FileEmpty` |
| دسته‌بندی | Files → Toolbars → Header |
| مسیر مستقیم package | `component-manager/icons/fileEmpty` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.FileEmpty.load()` |
| ViewBox | `24 × 24` |

```json
{
  "id": "fileEmpty",
  "name": "FileEmpty",
  "documentationCategory": "Files/Toolbars/Header",
  "slug": "fileEmpty",
  "exportPath": "component-manager/icons/fileEmpty",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.FileEmpty.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadFileEmptyIcon() {
  const icon = await Framework.Icons.FileEmpty.load();
  return icon;
}

void loadFileEmptyIcon();
```

`load()` تعریف آیکون را برمی‌گرداند و خودش وضعیت خالی را تشخیص نمی‌دهد؛ نمایش آن را بر اساس state برنامه کنترل کنید. عنوان و توضیح ترجمه‌شده‌اند و loader مقدار `ariaLabel` خوانا را فراهم می‌کند.

## منابع

- [راهنمای Lazy Icons](../../../../README.md#lazy-loading)
