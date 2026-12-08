# Plus (`CalcDivide`)

از آیکون `CalcDivide` برای نمایش مفهوم **Plus** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: The plus sign icon on the calculator

**دسته‌بندی:** Calc → Symbol  
**مسیر مستند:** `icons/calc/symbol/calc-divide.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `calcDivide` |
| نام عمومی | `CalcDivide` |
| دسته‌بندی | `Calc/Symbol` |
| slug | `calcDivide` |
| مسیر مستقیم package | `component-manager/icons/calcDivide` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.CalcDivide.load()` |
| ViewBox | 24 × 24 |

```json
{
  "id": "calcDivide",
  "name": "CalcDivide",
  "documentationCategory": "Calc/Symbol",
  "slug": "calcDivide",
  "exportPath": "component-manager/icons/calcDivide",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.CalcDivide.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadCalcDivideIcon() {
  const iconEntry = Framework.Icons.CalcDivide;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadCalcDivideIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
