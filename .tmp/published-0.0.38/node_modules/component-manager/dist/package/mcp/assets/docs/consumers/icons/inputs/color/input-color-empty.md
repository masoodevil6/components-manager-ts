# Empty Color (`InputColorEmpty`)

از آیکون `InputColorEmpty` برای نمایش مفهوم **Empty Color** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Icon indicating that no color is selected

**دسته‌بندی:** Inputs → Color  
**مسیر مستند:** `icons/inputs/color/input-color-empty.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `inputColorEmpty` |
| نام عمومی | `InputColorEmpty` |
| دسته‌بندی | `Inputs/Color` |
| slug | `inputColorEmpty` |
| مسیر مستقیم package | `component-manager/icons/inputColorEmpty` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.InputColorEmpty.load()` |
| ViewBox | 24 × 24 |

```json
{
  "id": "inputColorEmpty",
  "name": "InputColorEmpty",
  "documentationCategory": "Inputs/Color",
  "slug": "inputColorEmpty",
  "exportPath": "component-manager/icons/inputColorEmpty",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.InputColorEmpty.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadInputColorEmptyIcon() {
  const iconEntry = Framework.Icons.InputColorEmpty;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadInputColorEmptyIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
