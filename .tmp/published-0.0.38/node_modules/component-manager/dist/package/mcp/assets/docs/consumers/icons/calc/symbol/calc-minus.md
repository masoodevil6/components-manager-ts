# Minus (`CalcMinus`)

از آیکون `CalcMinus` برای نمایش مفهوم **Minus** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: The minus sign icon on the calculator

**دسته‌بندی:** Calc → Symbol  
**مسیر مستند:** `icons/calc/symbol/calc-minus.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `calcMinus` |
| نام عمومی | `CalcMinus` |
| دسته‌بندی | `Calc/Symbol` |
| slug | `calcMinus` |
| مسیر مستقیم package | `component-manager/icons/calcMinus` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.CalcMinus.load()` |
| ViewBox | 24 × 24 |

```json
{
  "id": "calcMinus",
  "name": "CalcMinus",
  "documentationCategory": "Calc/Symbol",
  "slug": "calcMinus",
  "exportPath": "component-manager/icons/calcMinus",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.CalcMinus.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadCalcMinusIcon() {
  const iconEntry = Framework.Icons.CalcMinus;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadCalcMinusIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
