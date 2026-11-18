# ArrowDown (`arrowDown`)

فلش پرشدهٔ رو به پایین برای نمایش دریافت یا حرکت به سمت پایین.

**دسته‌بندی:** Symbols → Arrows → Basic  
**مسیر مستند:** `icons/symbols/arrows/basic/arrow-down.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `arrowDown` |
| نام عمومی | `ArrowDown` |
| دسته‌بندی | Symbols → Arrows → Basic |
| مسیر مستقیم package | `component-manager/icons/arrowDown` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.ArrowDown.load()` |
| ViewBox | `24 × 24` |

```json
{
  "id": "arrowDown",
  "name": "ArrowDown",
  "documentationCategory": "Symbols/Arrows/Basic",
  "slug": "arrowDown",
  "exportPath": "component-manager/icons/arrowDown",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.ArrowDown.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadArrowDownIcon() {
  const icon = await Framework.Icons.ArrowDown.load();
  return icon;
}

void loadArrowDownIcon();
```

`load()` تعریف آیکون را برمی‌گرداند و به‌تنهایی عملیاتی مانند پیمایش یا تغییر وضعیت رابط را اجرا نمی‌کند. این آیکون برای نمایش دانلود یا حرکت رو به پایین به کار می‌رود. عنوان و توضیح دسترس‌پذیر از ترجمه‌های framework می‌آیند.

## منابع

- [راهنمای Lazy Icons](../../../../README.md#lazy-loading)
