# Note (`FileTypeNote`)

از آیکون `FileTypeNote` برای نمایش مفهوم **Note** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Notepad icon with spiral binding and bullet list

**دسته‌بندی:** Files → Type  
**مسیر مستند:** `icons/files/type/file-type-note.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `fileTypeNote` |
| نام عمومی | `FileTypeNote` |
| دسته‌بندی | `Files/Type` |
| slug | `fileTypeNote` |
| مسیر مستقیم package | `component-manager/icons/fileTypeNote` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.FileTypeNote.load()` |
| ViewBox | 201 × 239 |

```json
{
  "id": "fileTypeNote",
  "name": "FileTypeNote",
  "documentationCategory": "Files/Type",
  "slug": "fileTypeNote",
  "exportPath": "component-manager/icons/fileTypeNote",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.FileTypeNote.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadFileTypeNoteIcon() {
  const iconEntry = Framework.Icons.FileTypeNote;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadFileTypeNoteIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
