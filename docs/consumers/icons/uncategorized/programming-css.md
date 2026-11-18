# CSS (`ProgrammingCss`)

آیکون **CSS** از facade عمومی قابل بارگذاری است، اما در درخت دسته‌بندی آیکون‌های framework هنوز دسته‌ای برای آن ثبت نشده است. این صفحه دسترسی مصرف‌کننده و metadata واقعی را ثبت می‌کند و دسته‌ای حدسی به آن نسبت نمی‌دهد.

**دسته‌بندی:** ثبت‌نشده در درخت دسته‌بندی  
**مسیر مستند:** `icons/uncategorized/programming-css.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `programmingLanguage:Css` |
| نام عمومی | `ProgrammingCss` |
| دسته‌بندی | ثبت‌نشده |
| slug | `programmingLanguage` |
| مسیر مستقیم package | `component-manager/icons/programmingLanguage` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.ProgrammingCss.load()` |
| ViewBox | 24 × 24 |

```json
{
  "id": "programmingLanguage:Css",
  "name": "ProgrammingCss",
  "documentationCategory": "unassigned",
  "slug": "programmingLanguage",
  "exportPath": "component-manager/icons/programmingLanguage",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.ProgrammingCss.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadProgrammingCssIcon() {
  const iconEntry = Framework.Icons.ProgrammingCss;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadProgrammingCssIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
