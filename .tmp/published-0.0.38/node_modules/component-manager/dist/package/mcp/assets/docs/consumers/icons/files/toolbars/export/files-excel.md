# Excel (`FilesExcel`)

از آیکون `FilesExcel` برای نمایش مفهوم **Excel** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Excel file icon used for exporting data to Excel format.

**دسته‌بندی:** Files → Toolbars → Export  
**مسیر مستند:** `icons/files/toolbars/export/files-excel.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `filesExcel` |
| نام عمومی | `FilesExcel` |
| دسته‌بندی | `Files/Toolbars/Export` |
| slug | `filesExcel` |
| مسیر مستقیم package | `component-manager/icons/filesExcel` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.FilesExcel.load()` |
| ViewBox | 340 × 380 |

```json
{
  "id": "filesExcel",
  "name": "FilesExcel",
  "documentationCategory": "Files/Toolbars/Export",
  "slug": "filesExcel",
  "exportPath": "component-manager/icons/filesExcel",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.FilesExcel.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadFilesExcelIcon() {
  const iconEntry = Framework.Icons.FilesExcel;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadFilesExcelIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
