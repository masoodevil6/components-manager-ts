# ArrowDoubleUp (`arrowDoubleUp`)

دو فلش رو به بالا برای جمع‌کردن یا جابه‌جایی چند مورد به بالا.

**دسته‌بندی:** Symbols → Arrows → Double  
**مسیر مستند:** `icons/symbols/arrows/double/arrow-double-up.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `arrowDoubleUp` |
| نام عمومی | `ArrowDoubleUp` |
| دسته‌بندی | Symbols → Arrows → Double |
| مسیر مستقیم package | `component-manager/icons/arrowDoubleUp` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.ArrowDoubleUp.load()` |
| ViewBox | `24 × 24` |

```json
{
  "id": "arrowDoubleUp",
  "name": "ArrowDoubleUp",
  "documentationCategory": "Symbols/Arrows/Double",
  "slug": "arrowDoubleUp",
  "exportPath": "component-manager/icons/arrowDoubleUp",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.ArrowDoubleUp.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadArrowDoubleUpIcon() {
  const icon = await Framework.Icons.ArrowDoubleUp.load();
  return icon;
}

void loadArrowDoubleUpIcon();
```

`load()` تعریف آیکون را برمی‌گرداند و به‌تنهایی عملیاتی مانند پیمایش یا تغییر وضعیت رابط را اجرا نمی‌کند. این آیکون جمع‌کردن یا حرکت همهٔ موارد به بالا را نشان می‌دهد. عنوان و توضیح دسترس‌پذیر از ترجمه‌های framework می‌آیند.

## منابع

- [راهنمای Lazy Icons](../../../../README.md#lazy-loading)
