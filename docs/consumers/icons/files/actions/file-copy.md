# Copy (`FileCopy`)

از آیکون `FileCopy` برای نمایش مفهوم **Copy** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Icon showing two overlapping documents to copy content

**دسته‌بندی:** Files → Actions  
**مسیر مستند:** `icons/files/actions/file-copy.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `fileCopy` |
| نام عمومی | `FileCopy` |
| دسته‌بندی | `Files/Actions` |
| slug | `fileCopy` |
| مسیر مستقیم package | `component-manager/icons/fileCopy` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.FileCopy.load()` |
| ViewBox | 24 × 24 |

```json
{
  "id": "fileCopy",
  "name": "FileCopy",
  "documentationCategory": "Files/Actions",
  "slug": "fileCopy",
  "exportPath": "component-manager/icons/fileCopy",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.FileCopy.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadFileCopyIcon() {
  const iconEntry = Framework.Icons.FileCopy;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadFileCopyIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
