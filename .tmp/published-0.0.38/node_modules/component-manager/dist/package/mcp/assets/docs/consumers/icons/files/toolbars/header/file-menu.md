# File Menu (`fileMenu`)

آیکون منوی همبرگری برای کنترل یا نمایش گزینه‌های پیمایش در رابط کاربری است.

**دسته‌بندی:** Files → Toolbars → Header  
**مسیر مستند:** `icons/files/toolbars/header/file-menu.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `fileMenu` |
| نام عمومی | `FileMenu` |
| دسته‌بندی | Files → Toolbars → Header |
| مسیر مستقیم package | `component-manager/icons/fileMenu` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.FileMenu.load()` |
| ViewBox | `24 × 24` |

```json
{
  "id": "fileMenu",
  "name": "FileMenu",
  "documentationCategory": "Files/Toolbars/Header",
  "slug": "fileMenu",
  "exportPath": "component-manager/icons/fileMenu",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.FileMenu.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadFileMenuIcon() {
  const icon = await Framework.Icons.FileMenu.load();
  return icon;
}

void loadFileMenuIcon();
```

`load()` تعریف آیکون را برمی‌گرداند؛ این تابع خودش آیکون را در صفحه قرار نمی‌دهد. عنوان و توضیح آیکون از ترجمه‌های framework می‌آیند و loader برای آن `ariaLabel` قابل‌خواندن فراهم می‌کند.

## منابع

- [راهنمای Lazy Icons](../../../../README.md#lazy-loading)
