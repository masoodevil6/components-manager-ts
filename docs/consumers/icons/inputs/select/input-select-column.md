# Select Column (`InputSelectColumn`)

از آیکون `InputSelectColumn` برای نمایش مفهوم **Select Column** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Icon for selecting a column among multiple data columns

**دسته‌بندی:** Inputs → Select  
**مسیر مستند:** `icons/inputs/select/input-select-column.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `inputSelectColumn` |
| نام عمومی | `InputSelectColumn` |
| دسته‌بندی | `Inputs/Select` |
| slug | `inputSelectColumn` |
| مسیر مستقیم package | `component-manager/icons/inputSelectColumn` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.InputSelectColumn.load()` |
| ViewBox | 24 × 24 |

```json
{
  "id": "inputSelectColumn",
  "name": "InputSelectColumn",
  "documentationCategory": "Inputs/Select",
  "slug": "inputSelectColumn",
  "exportPath": "component-manager/icons/inputSelectColumn",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.InputSelectColumn.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadInputSelectColumnIcon() {
  const iconEntry = Framework.Icons.InputSelectColumn;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadInputSelectColumnIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
