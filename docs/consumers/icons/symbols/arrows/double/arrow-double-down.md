# ArrowDoubleDown (`arrowDoubleDown`)

دو فلش رو به پایین برای بازکردن یا جابه‌جایی چند مورد به پایین.

**دسته‌بندی:** Symbols → Arrows → Double  
**مسیر مستند:** `icons/symbols/arrows/double/arrow-double-down.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `arrowDoubleDown` |
| نام عمومی | `ArrowDoubleDown` |
| دسته‌بندی | Symbols → Arrows → Double |
| مسیر مستقیم package | `component-manager/icons/arrowDoubleDown` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.ArrowDoubleDown.load()` |
| ViewBox | `24 × 24` |

```json
{
  "id": "arrowDoubleDown",
  "name": "ArrowDoubleDown",
  "documentationCategory": "Symbols/Arrows/Double",
  "slug": "arrowDoubleDown",
  "exportPath": "component-manager/icons/arrowDoubleDown",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.ArrowDoubleDown.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadArrowDoubleDownIcon() {
  const icon = await Framework.Icons.ArrowDoubleDown.load();
  return icon;
}

void loadArrowDoubleDownIcon();
```

`load()` تعریف آیکون را برمی‌گرداند و به‌تنهایی عملیاتی مانند پیمایش یا تغییر وضعیت رابط را اجرا نمی‌کند. این آیکون بازکردن یا حرکت همهٔ موارد به پایین را نشان می‌دهد. عنوان و توضیح دسترس‌پذیر از ترجمه‌های framework می‌آیند.

## منابع

- [راهنمای Lazy Icons](../../../../README.md#lazy-loading)
