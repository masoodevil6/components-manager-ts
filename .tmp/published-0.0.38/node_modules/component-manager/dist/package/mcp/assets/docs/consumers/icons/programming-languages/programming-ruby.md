# Ruby (`ProgrammingRuby`)

از آیکون `ProgrammingRuby` برای نمایش مفهوم **Ruby** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Ruby programming language icon

**دسته‌بندی:** Programming Languages  
**مسیر مستند:** `icons/programming-languages/programming-ruby.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `programmingLanguage:Ruby` |
| نام عمومی | `ProgrammingRuby` |
| دسته‌بندی | `Programming Languages` |
| slug | `programmingLanguage` |
| مسیر مستقیم package | `component-manager/icons/programmingLanguage` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.ProgrammingRuby.load()` |
| ViewBox | 24 × 24 |

```json
{
  "id": "programmingLanguage:Ruby",
  "name": "ProgrammingRuby",
  "documentationCategory": "Programming Languages",
  "slug": "programmingLanguage",
  "exportPath": "component-manager/icons/programmingLanguage",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.ProgrammingRuby.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadProgrammingRubyIcon() {
  const iconEntry = Framework.Icons.ProgrammingRuby;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadProgrammingRubyIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
