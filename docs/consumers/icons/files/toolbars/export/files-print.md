# Print (`FilesPrint`)

از آیکون `FilesPrint` برای نمایش مفهوم **Print** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Printer icon used for printing documents and reports.

**دسته‌بندی:** Files → Toolbars → Export  
**مسیر مستند:** `icons/files/toolbars/export/files-print.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `filesPrint` |
| نام عمومی | `FilesPrint` |
| دسته‌بندی | `Files/Toolbars/Export` |
| slug | `filesPrint` |
| مسیر مستقیم package | `component-manager/icons/filesPrint` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.FilesPrint.load()` |
| ViewBox | 350 × 205 |

```json
{
  "id": "filesPrint",
  "name": "FilesPrint",
  "documentationCategory": "Files/Toolbars/Export",
  "slug": "filesPrint",
  "exportPath": "component-manager/icons/filesPrint",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.FilesPrint.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadFilesPrintIcon() {
  const iconEntry = Framework.Icons.FilesPrint;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadFilesPrintIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
