# File Type (`FileType`)

از آیکون `FileType` برای نمایش مفهوم **File Type** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Icon for stacked documents representing file type

**دسته‌بندی:** Files → Type  
**مسیر مستند:** `icons/files/type/file-type.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `fileType` |
| نام عمومی | `FileType` |
| دسته‌بندی | `Files/Type` |
| slug | `fileType` |
| مسیر مستقیم package | `component-manager/icons/fileType` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.FileType.load()` |
| ViewBox | 150 × 160 |

```json
{
  "id": "fileType",
  "name": "FileType",
  "documentationCategory": "Files/Type",
  "slug": "fileType",
  "exportPath": "component-manager/icons/fileType",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.FileType.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadFileTypeIcon() {
  const iconEntry = Framework.Icons.FileType;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadFileTypeIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
