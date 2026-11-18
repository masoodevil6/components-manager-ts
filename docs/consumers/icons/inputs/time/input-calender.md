# Input Calender (`InputCalender`)

از آیکون `InputCalender` برای نمایش مفهوم **Input Calender** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: برای این آیکون شرح ترجمه‌شده‌ای ثبت نشده است.

**دسته‌بندی:** Inputs → Time  
**مسیر مستند:** `icons/inputs/time/input-calender.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `inputCalender` |
| نام عمومی | `InputCalender` |
| دسته‌بندی | `Inputs/Time` |
| slug | `inputCalender` |
| مسیر مستقیم package | `component-manager/icons/inputCalender` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.InputCalender.load()` |
| ViewBox | 24 × 24 |

```json
{
  "id": "inputCalender",
  "name": "InputCalender",
  "documentationCategory": "Inputs/Time",
  "slug": "inputCalender",
  "exportPath": "component-manager/icons/inputCalender",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.InputCalender.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadInputCalenderIcon() {
  const iconEntry = Framework.Icons.InputCalender;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadInputCalenderIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
