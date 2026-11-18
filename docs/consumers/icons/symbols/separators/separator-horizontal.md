# Horizontal separator (`SeparatorHorizontal`)

از آیکون `SeparatorHorizontal` برای نمایش مفهوم **Horizontal separator** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Icon showing a horizontal divider between two sections

**دسته‌بندی:** Symbols → Separators  
**مسیر مستند:** `icons/symbols/separators/separator-horizontal.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `separatorHorizontal` |
| نام عمومی | `SeparatorHorizontal` |
| دسته‌بندی | `Symbols/Separators` |
| slug | `separatorHorizontal` |
| مسیر مستقیم package | `component-manager/icons/separatorHorizontal` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.SeparatorHorizontal.load()` |
| ViewBox | 24 × 24 |

```json
{
  "id": "separatorHorizontal",
  "name": "SeparatorHorizontal",
  "documentationCategory": "Symbols/Separators",
  "slug": "separatorHorizontal",
  "exportPath": "component-manager/icons/separatorHorizontal",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.SeparatorHorizontal.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadSeparatorHorizontalIcon() {
  const iconEntry = Framework.Icons.SeparatorHorizontal;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadSeparatorHorizontalIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
