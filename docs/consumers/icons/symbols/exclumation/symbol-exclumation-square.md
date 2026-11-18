# Exclamation Square (`SymbolExclumationSquare`)

از آیکون `SymbolExclumationSquare` برای نمایش مفهوم **Exclamation Square** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Icon for exclamation mark inside a square

**دسته‌بندی:** Symbols → Exclamation  
**مسیر مستند:** `icons/symbols/exclumation/symbol-exclumation-square.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `symbolExclumationSquare` |
| نام عمومی | `SymbolExclumationSquare` |
| دسته‌بندی | `Symbols/Exclamation` |
| slug | `symbolExclumationSquare` |
| مسیر مستقیم package | `component-manager/icons/symbolExclumationSquare` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.SymbolExclumationSquare.load()` |
| ViewBox | 24 × 24 |

```json
{
  "id": "symbolExclumationSquare",
  "name": "SymbolExclumationSquare",
  "documentationCategory": "Symbols/Exclamation",
  "slug": "symbolExclumationSquare",
  "exportPath": "component-manager/icons/symbolExclumationSquare",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.SymbolExclumationSquare.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadSymbolExclumationSquareIcon() {
  const iconEntry = Framework.Icons.SymbolExclumationSquare;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadSymbolExclumationSquareIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
