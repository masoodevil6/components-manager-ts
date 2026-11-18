# Application (`FileApplication`)

از آیکون `FileApplication` برای نمایش مفهوم **Application** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Icon for application with AI logo

**دسته‌بندی:** Files → Logo  
**مسیر مستند:** `icons/files/logo/file-application.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `fileApplication` |
| نام عمومی | `FileApplication` |
| دسته‌بندی | `Files/Logo` |
| slug | `fileApplication` |
| مسیر مستقیم package | `component-manager/icons/fileApplication` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.FileApplication.load()` |
| ViewBox | 206 × 206 |

```json
{
  "id": "fileApplication",
  "name": "FileApplication",
  "documentationCategory": "Files/Logo",
  "slug": "fileApplication",
  "exportPath": "component-manager/icons/fileApplication",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.FileApplication.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadFileApplicationIcon() {
  const iconEntry = Framework.Icons.FileApplication;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadFileApplicationIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
