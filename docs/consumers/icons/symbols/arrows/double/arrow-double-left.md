# ArrowDoubleLeft (`arrowDoubleLeft`)

دو فلش رو به چپ برای انتقال همهٔ موارد به سمت چپ.

**دسته‌بندی:** Symbols → Arrows → Double  
**مسیر مستند:** `icons/symbols/arrows/double/arrow-double-left.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `arrowDoubleLeft` |
| نام عمومی | `ArrowDoubleLeft` |
| دسته‌بندی | Symbols → Arrows → Double |
| مسیر مستقیم package | `component-manager/icons/arrowDoubleLeft` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.ArrowDoubleLeft.load()` |
| ViewBox | `24 × 24` |

```json
{
  "id": "arrowDoubleLeft",
  "name": "ArrowDoubleLeft",
  "documentationCategory": "Symbols/Arrows/Double",
  "slug": "arrowDoubleLeft",
  "exportPath": "component-manager/icons/arrowDoubleLeft",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.ArrowDoubleLeft.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadArrowDoubleLeftIcon() {
  const icon = await Framework.Icons.ArrowDoubleLeft.load();
  return icon;
}

void loadArrowDoubleLeftIcon();
```

`load()` تعریف آیکون را برمی‌گرداند و به‌تنهایی عملیاتی مانند پیمایش یا تغییر وضعیت رابط را اجرا نمی‌کند. این آیکون انتقال همهٔ موارد به سمت چپ را نشان می‌دهد. عنوان و توضیح دسترس‌پذیر از ترجمه‌های framework می‌آیند.

## منابع

- [راهنمای Lazy Icons](../../../../README.md#lazy-loading)
