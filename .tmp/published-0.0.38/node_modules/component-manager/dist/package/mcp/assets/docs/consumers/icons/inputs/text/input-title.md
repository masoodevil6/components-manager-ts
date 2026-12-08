# Input Title (`inputTitle`)

این آیکون عنوان متن را همراه با نشانگرهای تراز نشان می‌دهد و برای کنترل‌های مرتبط با عنوان مناسب است.

**دسته‌بندی اصلی:** Inputs → Text  
**دسته‌بندی دیگر:** Files → Toolbars → Header  
**مسیر مستند:** `icons/inputs/text/input-title.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `inputTitle` |
| نام عمومی | `InputTitle` |
| دسته‌بندی | Inputs → Text؛ Files → Toolbars → Header |
| مسیر مستقیم package | `component-manager/icons/inputTitle` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.InputTitle.load()` |
| ViewBox | `230 × 280` |

```json
{
  "id": "inputTitle",
  "name": "InputTitle",
  "documentationCategory": "Inputs/Text",
  "additionalCategories": ["Files/Toolbars/Header"],
  "slug": "inputTitle",
  "exportPath": "component-manager/icons/inputTitle",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.InputTitle.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadInputTitleIcon() {
  const icon = await Framework.Icons.InputTitle.load();
  return icon;
}

void loadInputTitleIcon();
```

`load()` تعریف آیکون را برمی‌گرداند؛ آیکون به‌تنهایی ورودی متن یا تراز آن را ایجاد نمی‌کند. عنوان و توضیح ترجمه‌شده‌اند و loader مقدار `ariaLabel` خوانا را فراهم می‌کند.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading)
