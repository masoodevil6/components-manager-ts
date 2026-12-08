# Complete (`FileStatusComplete`)

از آیکون `FileStatusComplete` برای نمایش مفهوم **Complete** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Check mark icon for completed and done status

**دسته‌بندی:** Files → Status  
**مسیر مستند:** `icons/files/status/file-status-complete.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `fileStatusComplete` |
| نام عمومی | `FileStatusComplete` |
| دسته‌بندی | `Files/Status` |
| slug | `fileStatusComplete` |
| مسیر مستقیم package | `component-manager/icons/fileStatusComplete` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.FileStatusComplete.load()` |
| ViewBox | 270 × 250 |

```json
{
  "id": "fileStatusComplete",
  "name": "FileStatusComplete",
  "documentationCategory": "Files/Status",
  "slug": "fileStatusComplete",
  "exportPath": "component-manager/icons/fileStatusComplete",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.FileStatusComplete.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadFileStatusCompleteIcon() {
  const iconEntry = Framework.Icons.FileStatusComplete;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadFileStatusCompleteIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
