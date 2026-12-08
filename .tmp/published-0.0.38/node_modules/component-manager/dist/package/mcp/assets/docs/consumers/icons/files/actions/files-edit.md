# Edit (`FilesEdit`)

از آیکون `FilesEdit` برای نمایش مفهوم **Edit** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Pencil icon used for editing information.

**دسته‌بندی:** Files → Actions  
**مسیر مستند:** `icons/files/actions/files-edit.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `filesEdit` |
| نام عمومی | `FilesEdit` |
| دسته‌بندی | `Files/Actions` |
| slug | `filesEdit` |
| مسیر مستقیم package | `component-manager/icons/filesEdit` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.FilesEdit.load()` |
| ViewBox | 24 × 24 |

```json
{
  "id": "filesEdit",
  "name": "FilesEdit",
  "documentationCategory": "Files/Actions",
  "slug": "filesEdit",
  "exportPath": "component-manager/icons/filesEdit",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.FilesEdit.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadFilesEditIcon() {
  const iconEntry = Framework.Icons.FilesEdit;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadFilesEditIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
