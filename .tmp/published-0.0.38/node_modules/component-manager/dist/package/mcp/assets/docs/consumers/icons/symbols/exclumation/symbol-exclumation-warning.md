# Warning (`SymbolExclumationWarning`)

از آیکون `SymbolExclumationWarning` برای نمایش مفهوم **Warning** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Icon for warning and alert triangle

**دسته‌بندی:** Symbols → Exclamation  
**مسیر مستند:** `icons/symbols/exclumation/symbol-exclumation-warning.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `symbolExclumationWarning` |
| نام عمومی | `SymbolExclumationWarning` |
| دسته‌بندی | `Symbols/Exclamation` |
| slug | `symbolExclumationWarning` |
| مسیر مستقیم package | `component-manager/icons/symbolExclumationWarning` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.SymbolExclumationWarning.load()` |
| ViewBox | 300 × 290 |

```json
{
  "id": "symbolExclumationWarning",
  "name": "SymbolExclumationWarning",
  "documentationCategory": "Symbols/Exclamation",
  "slug": "symbolExclumationWarning",
  "exportPath": "component-manager/icons/symbolExclumationWarning",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.SymbolExclumationWarning.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadSymbolExclumationWarningIcon() {
  const iconEntry = Framework.Icons.SymbolExclumationWarning;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadSymbolExclumationWarningIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
