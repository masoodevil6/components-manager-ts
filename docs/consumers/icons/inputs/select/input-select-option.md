# Select Option (`InputSelectOption`)

از آیکون `InputSelectOption` برای نمایش مفهوم **Select Option** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Icon for a select dropdown with a chevron arrow for choosing an option

**دسته‌بندی:** Inputs → Select  
**مسیر مستند:** `icons/inputs/select/input-select-option.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `inputSelectOption` |
| نام عمومی | `InputSelectOption` |
| دسته‌بندی | `Inputs/Select` |
| slug | `inputSelectOption` |
| مسیر مستقیم package | `component-manager/icons/inputSelectOption` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.InputSelectOption.load()` |
| ViewBox | 24 × 24 |

```json
{
  "id": "inputSelectOption",
  "name": "InputSelectOption",
  "documentationCategory": "Inputs/Select",
  "slug": "inputSelectOption",
  "exportPath": "component-manager/icons/inputSelectOption",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.InputSelectOption.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadInputSelectOptionIcon() {
  const iconEntry = Framework.Icons.InputSelectOption;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadInputSelectOptionIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
