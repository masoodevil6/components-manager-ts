# Tag (`FileTage`)

از آیکون `FileTage` برای نمایش مفهوم **Tag** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Icon for label tag and tagging data

**دسته‌بندی:** Files → Tag  
**مسیر مستند:** `icons/files/tag/file-tage.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `fileTage` |
| نام عمومی | `FileTage` |
| دسته‌بندی | `Files/Tag` |
| slug | `fileTage` |
| مسیر مستقیم package | `component-manager/icons/fileTage` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.FileTage.load()` |
| ViewBox | 277 × 300 |

```json
{
  "id": "fileTage",
  "name": "FileTage",
  "documentationCategory": "Files/Tag",
  "slug": "fileTage",
  "exportPath": "component-manager/icons/fileTage",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.FileTage.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadFileTageIcon() {
  const iconEntry = Framework.Icons.FileTage;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadFileTageIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
