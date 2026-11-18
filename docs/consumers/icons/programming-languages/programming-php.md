# PHP (`ProgrammingPhp`)

از آیکون `ProgrammingPhp` برای نمایش مفهوم **PHP** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: PHP programming language icon

**دسته‌بندی:** Programming Languages  
**مسیر مستند:** `icons/programming-languages/programming-php.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `programmingLanguage:Php` |
| نام عمومی | `ProgrammingPhp` |
| دسته‌بندی | `Programming Languages` |
| slug | `programmingLanguage` |
| مسیر مستقیم package | `component-manager/icons/programmingLanguage` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.ProgrammingPhp.load()` |
| ViewBox | 24 × 24 |

```json
{
  "id": "programmingLanguage:Php",
  "name": "ProgrammingPhp",
  "documentationCategory": "Programming Languages",
  "slug": "programmingLanguage",
  "exportPath": "component-manager/icons/programmingLanguage",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.ProgrammingPhp.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadProgrammingPhpIcon() {
  const iconEntry = Framework.Icons.ProgrammingPhp;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadProgrammingPhpIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
