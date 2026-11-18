# HTML (`MarkupHtml`)

آیکون **HTML** از facade عمومی قابل بارگذاری است، اما در درخت دسته‌بندی آیکون‌های framework هنوز دسته‌ای برای آن ثبت نشده است. این صفحه دسترسی مصرف‌کننده و metadata واقعی را ثبت می‌کند و دسته‌ای حدسی به آن نسبت نمی‌دهد.

**دسته‌بندی:** ثبت‌نشده در درخت دسته‌بندی  
**مسیر مستند:** `icons/uncategorized/markup-html.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `programmingLanguage:Html` |
| نام عمومی | `MarkupHtml` |
| دسته‌بندی | ثبت‌نشده |
| slug | `programmingLanguage` |
| مسیر مستقیم package | `component-manager/icons/programmingLanguage` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.MarkupHtml.load()` |
| ViewBox | 24 × 24 |

```json
{
  "id": "programmingLanguage:Html",
  "name": "MarkupHtml",
  "documentationCategory": "unassigned",
  "slug": "programmingLanguage",
  "exportPath": "component-manager/icons/programmingLanguage",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.MarkupHtml.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadMarkupHtmlIcon() {
  const iconEntry = Framework.Icons.MarkupHtml;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadMarkupHtmlIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
