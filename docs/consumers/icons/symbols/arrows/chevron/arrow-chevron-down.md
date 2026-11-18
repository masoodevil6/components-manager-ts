# ArrowChevronDown (`arrowChevronDown`)

فلش زاویه‌دار رو به پایین برای بازشدن یا حرکت به پایین.

**دسته‌بندی:** Symbols → Arrows → Chevron  
**مسیر مستند:** `icons/symbols/arrows/chevron/arrow-chevron-down.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `arrowChevronDown` |
| نام عمومی | `ArrowChevronDown` |
| دسته‌بندی | Symbols → Arrows → Chevron |
| مسیر مستقیم package | `component-manager/icons/arrowChevronDown` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.ArrowChevronDown.load()` |
| ViewBox | `24 × 24` |

```json
{
  "id": "arrowChevronDown",
  "name": "ArrowChevronDown",
  "documentationCategory": "Symbols/Arrows/Chevron",
  "slug": "arrowChevronDown",
  "exportPath": "component-manager/icons/arrowChevronDown",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.ArrowChevronDown.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadArrowChevronDownIcon() {
  const icon = await Framework.Icons.ArrowChevronDown.load();
  return icon;
}

void loadArrowChevronDownIcon();
```

`load()` تعریف آیکون را برمی‌گرداند و به‌تنهایی عملیاتی مانند پیمایش یا تغییر وضعیت رابط را اجرا نمی‌کند. این آیکون بازشدن یا حرکت رو به پایین را نشان می‌دهد. عنوان و توضیح دسترس‌پذیر از ترجمه‌های framework می‌آیند.

## منابع

- [راهنمای Lazy Icons](../../../../README.md#lazy-loading)
