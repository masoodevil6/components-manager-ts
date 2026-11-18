# Clock (`InputClock`)

از آیکون `InputClock` برای نمایش مفهوم **Clock** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Clock icon related to time

**دسته‌بندی:** Inputs → Time  
**مسیر مستند:** `icons/inputs/time/input-clock.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `inputClock` |
| نام عمومی | `InputClock` |
| دسته‌بندی | `Inputs/Time` |
| slug | `inputClock` |
| مسیر مستقیم package | `component-manager/icons/inputClock` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.InputClock.load()` |
| ViewBox | 313 × 346 |

```json
{
  "id": "inputClock",
  "name": "InputClock",
  "documentationCategory": "Inputs/Time",
  "slug": "inputClock",
  "exportPath": "component-manager/icons/inputClock",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.InputClock.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadInputClockIcon() {
  const iconEntry = Framework.Icons.InputClock;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadInputClockIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
