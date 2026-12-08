# ArrowChevronLeft (`arrowChevronLeft`)

فلش زاویه‌دار رو به چپ برای پیمایش یا حرکت به سمت چپ.

**دسته‌بندی:** Symbols → Arrows → Chevron  
**مسیر مستند:** `icons/symbols/arrows/chevron/arrow-chevron-left.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `arrowChevronLeft` |
| نام عمومی | `ArrowChevronLeft` |
| دسته‌بندی | Symbols → Arrows → Chevron |
| مسیر مستقیم package | `component-manager/icons/arrowChevronLeft` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.ArrowChevronLeft.load()` |
| ViewBox | `24 × 24` |

```json
{
  "id": "arrowChevronLeft",
  "name": "ArrowChevronLeft",
  "documentationCategory": "Symbols/Arrows/Chevron",
  "slug": "arrowChevronLeft",
  "exportPath": "component-manager/icons/arrowChevronLeft",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.ArrowChevronLeft.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadArrowChevronLeftIcon() {
  const icon = await Framework.Icons.ArrowChevronLeft.load();
  return icon;
}

void loadArrowChevronLeftIcon();
```

`load()` تعریف آیکون را برمی‌گرداند و به‌تنهایی عملیاتی مانند پیمایش یا تغییر وضعیت رابط را اجرا نمی‌کند. این آیکون حرکت یا پیمایش به سمت چپ را نشان می‌دهد. عنوان و توضیح دسترس‌پذیر از ترجمه‌های framework می‌آیند.

## منابع

- [راهنمای Lazy Icons](../../../../README.md#lazy-loading)
