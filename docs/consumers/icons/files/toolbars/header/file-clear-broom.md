# File Clear Broom (`fileClearBroom`)

آیکون جارو برای نمایش پاک‌سازی یا خالی‌کردن داده‌ها به کار می‌رود.

**دسته‌بندی اصلی:** Files → Toolbars → Header  
**دسته‌بندی دیگر:** Inputs → Tools  
**مسیر مستند:** `icons/files/toolbars/header/file-clear-broom.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `fileClearBroom` |
| نام عمومی | `FileClearBroom` |
| دسته‌بندی | Files → Toolbars → Header؛ Inputs → Tools |
| مسیر مستقیم package | `component-manager/icons/fileClearBroom` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.FileClearBroom.load()` |
| ViewBox | `24 × 24` |

```json
{
  "id": "fileClearBroom",
  "name": "FileClearBroom",
  "documentationCategory": "Files/Toolbars/Header",
  "additionalCategories": ["Inputs/Tools"],
  "slug": "fileClearBroom",
  "exportPath": "component-manager/icons/fileClearBroom",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.FileClearBroom.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadFileClearBroomIcon() {
  const icon = await Framework.Icons.FileClearBroom.load();
  return icon;
}

void loadFileClearBroomIcon();
```

`load()` تعریف آیکون را برمی‌گرداند و هیچ داده‌ای را پاک نمی‌کند. عملیات پاک‌سازی باید جداگانه به رفتار برنامه متصل شود. عنوان و توضیح ترجمه‌شده‌اند و loader مقدار `ariaLabel` خوانا را فراهم می‌کند.

## منابع

- [راهنمای Lazy Icons](../../../../README.md#lazy-loading)
