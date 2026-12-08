# C++ (`ProgrammingCpp`)

از آیکون `ProgrammingCpp` برای نمایش مفهوم **C++** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: C Plus Plus programming language icon

**دسته‌بندی:** Programming Languages  
**مسیر مستند:** `icons/programming-languages/programming-cpp.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `programmingLanguage:Cpp` |
| نام عمومی | `ProgrammingCpp` |
| دسته‌بندی | `Programming Languages` |
| slug | `programmingLanguage` |
| مسیر مستقیم package | `component-manager/icons/programmingLanguage` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.ProgrammingCpp.load()` |
| ViewBox | 24 × 24 |

```json
{
  "id": "programmingLanguage:Cpp",
  "name": "ProgrammingCpp",
  "documentationCategory": "Programming Languages",
  "slug": "programmingLanguage",
  "exportPath": "component-manager/icons/programmingLanguage",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.ProgrammingCpp.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadProgrammingCppIcon() {
  const iconEntry = Framework.Icons.ProgrammingCpp;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadProgrammingCppIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
