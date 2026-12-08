# Delete (`FilesDelete`)

از آیکون `FilesDelete` برای نمایش مفهوم **Delete** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Trash bin icon used for deleting information.

**دسته‌بندی:** Files → Actions  
**مسیر مستند:** `icons/files/actions/files-delete.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `filesDelete` |
| نام عمومی | `FilesDelete` |
| دسته‌بندی | `Files/Actions` |
| slug | `filesDelete` |
| مسیر مستقیم package | `component-manager/icons/filesDelete` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.FilesDelete.load()` |
| ViewBox | 24 × 24 |

```json
{
  "id": "filesDelete",
  "name": "FilesDelete",
  "documentationCategory": "Files/Actions",
  "slug": "filesDelete",
  "exportPath": "component-manager/icons/filesDelete",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.FilesDelete.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadFilesDeleteIcon() {
  const iconEntry = Framework.Icons.FilesDelete;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadFilesDeleteIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
