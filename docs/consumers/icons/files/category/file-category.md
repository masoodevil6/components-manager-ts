# Category (`FileCategory`)

از آیکون `FileCategory` برای نمایش مفهوم **Category** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Icon for categories and data classification

**دسته‌بندی:** Files → Category  
**مسیر مستند:** `icons/files/category/file-category.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `fileCategory` |
| نام عمومی | `FileCategory` |
| دسته‌بندی | `Files/Category` |
| slug | `fileCategory` |
| مسیر مستقیم package | `component-manager/icons/fileCategory` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.FileCategory.load()` |
| ViewBox | 379 × 344 |

```json
{
  "id": "fileCategory",
  "name": "FileCategory",
  "documentationCategory": "Files/Category",
  "slug": "fileCategory",
  "exportPath": "component-manager/icons/fileCategory",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.FileCategory.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadFileCategoryIcon() {
  const iconEntry = Framework.Icons.FileCategory;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadFileCategoryIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
