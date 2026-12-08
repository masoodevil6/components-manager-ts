# ArrowDoubleRight (`arrowDoubleRight`)

دو فلش رو به راست برای انتقال همهٔ موارد به سمت راست.

**دسته‌بندی:** Symbols → Arrows → Double  
**مسیر مستند:** `icons/symbols/arrows/double/arrow-double-right.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `arrowDoubleRight` |
| نام عمومی | `ArrowDoubleRight` |
| دسته‌بندی | Symbols → Arrows → Double |
| مسیر مستقیم package | `component-manager/icons/arrowDoubleRight` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.ArrowDoubleRight.load()` |
| ViewBox | `24 × 24` |

```json
{
  "id": "arrowDoubleRight",
  "name": "ArrowDoubleRight",
  "documentationCategory": "Symbols/Arrows/Double",
  "slug": "arrowDoubleRight",
  "exportPath": "component-manager/icons/arrowDoubleRight",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.ArrowDoubleRight.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadArrowDoubleRightIcon() {
  const icon = await Framework.Icons.ArrowDoubleRight.load();
  return icon;
}

void loadArrowDoubleRightIcon();
```

`load()` تعریف آیکون را برمی‌گرداند و به‌تنهایی عملیاتی مانند پیمایش یا تغییر وضعیت رابط را اجرا نمی‌کند. این آیکون انتقال همهٔ موارد به سمت راست را نشان می‌دهد. عنوان و توضیح دسترس‌پذیر از ترجمه‌های framework می‌آیند.

## منابع

- [راهنمای Lazy Icons](../../../../README.md#lazy-loading)
