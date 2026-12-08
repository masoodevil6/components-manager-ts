# Plus (`CalcPlus`)

از آیکون `CalcPlus` برای نمایش مفهوم **Plus** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: The plus sign icon on the calculator

**دسته‌بندی:** Calc → Symbol  
**مسیر مستند:** `icons/calc/symbol/calc-plus.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `calcPlus` |
| نام عمومی | `CalcPlus` |
| دسته‌بندی | `Calc/Symbol` |
| slug | `calcPlus` |
| مسیر مستقیم package | `component-manager/icons/calcPlus` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.CalcPlus.load()` |
| ViewBox | 24 × 24 |

```json
{
  "id": "calcPlus",
  "name": "CalcPlus",
  "documentationCategory": "Calc/Symbol",
  "slug": "calcPlus",
  "exportPath": "component-manager/icons/calcPlus",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.CalcPlus.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadCalcPlusIcon() {
  const iconEntry = Framework.Icons.CalcPlus;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadCalcPlusIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
