# Calc Cross (`CalcCross`)

از آیکون `CalcCross` برای نمایش مفهوم **Calc Cross** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: برای این آیکون شرح ترجمه‌شده‌ای ثبت نشده است.

**دسته‌بندی:** Calc → Symbol  
**مسیر مستند:** `icons/calc/symbol/calc-cross.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `calcCross` |
| نام عمومی | `CalcCross` |
| دسته‌بندی | `Calc/Symbol` |
| slug | `calcCross` |
| مسیر مستقیم package | `component-manager/icons/calcCross` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.CalcCross.load()` |
| ViewBox | 24 × 24 |

```json
{
  "id": "calcCross",
  "name": "CalcCross",
  "documentationCategory": "Calc/Symbol",
  "slug": "calcCross",
  "exportPath": "component-manager/icons/calcCross",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.CalcCross.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadCalcCrossIcon() {
  const iconEntry = Framework.Icons.CalcCross;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadCalcCrossIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
