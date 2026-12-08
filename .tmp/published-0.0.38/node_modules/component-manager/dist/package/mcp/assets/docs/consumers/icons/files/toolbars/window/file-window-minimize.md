# Window Minimize (`FileWindowMinimize`)

از آیکون `FileWindowMinimize` برای نمایش مفهوم **Window Minimize** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Icon for minimizing a window

**دسته‌بندی:** Files → Toolbars → Window  
**مسیر مستند:** `icons/files/toolbars/window/file-window-minimize.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `fileWindowMinimize` |
| نام عمومی | `FileWindowMinimize` |
| دسته‌بندی | `Files/Toolbars/Window` |
| slug | `fileWindowMinimize` |
| مسیر مستقیم package | `component-manager/icons/fileWindowMinimize` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.FileWindowMinimize.load()` |
| ViewBox | 24 × 24 |

```json
{
  "id": "fileWindowMinimize",
  "name": "FileWindowMinimize",
  "documentationCategory": "Files/Toolbars/Window",
  "slug": "fileWindowMinimize",
  "exportPath": "component-manager/icons/fileWindowMinimize",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.FileWindowMinimize.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadFileWindowMinimizeIcon() {
  const iconEntry = Framework.Icons.FileWindowMinimize;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadFileWindowMinimizeIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
