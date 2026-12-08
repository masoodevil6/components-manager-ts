# File Setting (`fileSetting`)

آیکون چرخ‌دنده برای نشان‌دادن دسترسی به تنظیمات یا گزینه‌های پیکربندی است.

**دسته‌بندی:** Files → Toolbars → Header  
**مسیر مستند:** `icons/files/toolbars/header/file-setting.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `fileSetting` |
| نام عمومی | `FileSetting` |
| دسته‌بندی | Files → Toolbars → Header |
| مسیر مستقیم package | `component-manager/icons/fileSetting` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.FileSetting.load()` |
| ViewBox | `24 × 24` |

```json
{
  "id": "fileSetting",
  "name": "FileSetting",
  "documentationCategory": "Files/Toolbars/Header",
  "slug": "fileSetting",
  "exportPath": "component-manager/icons/fileSetting",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.FileSetting.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadFileSettingIcon() {
  const icon = await Framework.Icons.FileSetting.load();
  return icon;
}

void loadFileSettingIcon();
```

`load()` تعریف آیکون را برمی‌گرداند؛ برای بازکردن پنجرهٔ تنظیمات باید آن را به رفتار کنترل مربوط در برنامهٔ خود متصل کنید. عنوان و توضیح آیکون ترجمه‌شده‌اند و loader مقدار `ariaLabel` خوانا را فراهم می‌کند.

## منابع

- [راهنمای Lazy Icons](../../../../README.md#lazy-loading)
