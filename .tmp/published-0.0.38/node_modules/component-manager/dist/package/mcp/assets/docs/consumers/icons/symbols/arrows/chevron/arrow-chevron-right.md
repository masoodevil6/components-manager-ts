# ArrowChevronRight (`arrowChevronRight`)

فلش زاویه‌دار رو به راست برای پیمایش یا حرکت به سمت راست.

**دسته‌بندی:** Symbols → Arrows → Chevron  
**مسیر مستند:** `icons/symbols/arrows/chevron/arrow-chevron-right.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `arrowChevronRight` |
| نام عمومی | `ArrowChevronRight` |
| دسته‌بندی | Symbols → Arrows → Chevron |
| مسیر مستقیم package | `component-manager/icons/arrowChevronRight` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.ArrowChevronRight.load()` |
| ViewBox | `24 × 24` |

```json
{
  "id": "arrowChevronRight",
  "name": "ArrowChevronRight",
  "documentationCategory": "Symbols/Arrows/Chevron",
  "slug": "arrowChevronRight",
  "exportPath": "component-manager/icons/arrowChevronRight",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.ArrowChevronRight.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadArrowChevronRightIcon() {
  const icon = await Framework.Icons.ArrowChevronRight.load();
  return icon;
}

void loadArrowChevronRightIcon();
```

`load()` تعریف آیکون را برمی‌گرداند و به‌تنهایی عملیاتی مانند پیمایش یا تغییر وضعیت رابط را اجرا نمی‌کند. این آیکون حرکت یا پیمایش به سمت راست را نشان می‌دهد. عنوان و توضیح دسترس‌پذیر از ترجمه‌های framework می‌آیند.

## منابع

- [راهنمای Lazy Icons](../../../../README.md#lazy-loading)
