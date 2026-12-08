# Window Close (`FileWindowClose`)

از آیکون `FileWindowClose` برای نمایش مفهوم **Window Close** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Icon for closing and exiting a window

**دسته‌بندی:** Files → Toolbars → Window  
**مسیر مستند:** `icons/files/toolbars/window/file-window-close.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `fileWindowClose` |
| نام عمومی | `FileWindowClose` |
| دسته‌بندی | `Files/Toolbars/Window` |
| slug | `fileWindowClose` |
| مسیر مستقیم package | `component-manager/icons/fileWindowClose` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.FileWindowClose.load()` |
| ViewBox | 24 × 24 |

```json
{
  "id": "fileWindowClose",
  "name": "FileWindowClose",
  "documentationCategory": "Files/Toolbars/Window",
  "slug": "fileWindowClose",
  "exportPath": "component-manager/icons/fileWindowClose",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.FileWindowClose.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadFileWindowCloseIcon() {
  const iconEntry = Framework.Icons.FileWindowClose;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadFileWindowCloseIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
