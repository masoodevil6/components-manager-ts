# Number (`InputNumber`)

از آیکون `InputNumber` برای نمایش مفهوم **Number** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Icon for a number input field

**دسته‌بندی:** Inputs → Number  
**مسیر مستند:** `icons/inputs/number/input-number.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `inputNumber` |
| نام عمومی | `InputNumber` |
| دسته‌بندی | `Inputs/Number` |
| slug | `inputNumber` |
| مسیر مستقیم package | `component-manager/icons/inputNumber` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.InputNumber.load()` |
| ViewBox | 73 × 69 |

```json
{
  "id": "inputNumber",
  "name": "InputNumber",
  "documentationCategory": "Inputs/Number",
  "slug": "inputNumber",
  "exportPath": "component-manager/icons/inputNumber",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.InputNumber.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadInputNumberIcon() {
  const iconEntry = Framework.Icons.InputNumber;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadInputNumberIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
