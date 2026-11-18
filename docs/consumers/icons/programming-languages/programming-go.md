# Go (`ProgrammingGo`)

از آیکون `ProgrammingGo` برای نمایش مفهوم **Go** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Go programming language icon

**دسته‌بندی:** Programming Languages  
**مسیر مستند:** `icons/programming-languages/programming-go.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `programmingLanguage:Go` |
| نام عمومی | `ProgrammingGo` |
| دسته‌بندی | `Programming Languages` |
| slug | `programmingLanguage` |
| مسیر مستقیم package | `component-manager/icons/programmingLanguage` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.ProgrammingGo.load()` |
| ViewBox | 24 × 24 |

```json
{
  "id": "programmingLanguage:Go",
  "name": "ProgrammingGo",
  "documentationCategory": "Programming Languages",
  "slug": "programmingLanguage",
  "exportPath": "component-manager/icons/programmingLanguage",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.ProgrammingGo.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadProgrammingGoIcon() {
  const iconEntry = Framework.Icons.ProgrammingGo;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadProgrammingGoIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
