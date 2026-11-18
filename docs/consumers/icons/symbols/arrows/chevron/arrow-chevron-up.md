# ArrowChevronUp (`arrowChevronUp`)

فلش زاویه‌دار رو به بالا برای حرکت یا جمع‌شدن محتوا.

**دسته‌بندی:** Symbols → Arrows → Chevron  
**مسیر مستند:** `icons/symbols/arrows/chevron/arrow-chevron-up.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `arrowChevronUp` |
| نام عمومی | `ArrowChevronUp` |
| دسته‌بندی | Symbols → Arrows → Chevron |
| مسیر مستقیم package | `component-manager/icons/arrowChevronUp` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.ArrowChevronUp.load()` |
| ViewBox | `24 × 24` |

```json
{
  "id": "arrowChevronUp",
  "name": "ArrowChevronUp",
  "documentationCategory": "Symbols/Arrows/Chevron",
  "slug": "arrowChevronUp",
  "exportPath": "component-manager/icons/arrowChevronUp",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.ArrowChevronUp.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadArrowChevronUpIcon() {
  const icon = await Framework.Icons.ArrowChevronUp.load();
  return icon;
}

void loadArrowChevronUpIcon();
```

`load()` تعریف آیکون را برمی‌گرداند و به‌تنهایی عملیاتی مانند پیمایش یا تغییر وضعیت رابط را اجرا نمی‌کند. این آیکون جمع‌شدن یا حرکت رو به بالا را نشان می‌دهد. عنوان و توضیح دسترس‌پذیر از ترجمه‌های framework می‌آیند.

## منابع

- [راهنمای Lazy Icons](../../../../README.md#lazy-loading)
