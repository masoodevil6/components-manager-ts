# ArrowUp (`arrowUp`)

فلش پرشدهٔ رو به بالا برای نمایش حرکت یا ارسال به سمت بالا.

**دسته‌بندی:** Symbols → Arrows → Basic  
**مسیر مستند:** `icons/symbols/arrows/basic/arrow-up.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `arrowUp` |
| نام عمومی | `ArrowUp` |
| دسته‌بندی | Symbols → Arrows → Basic |
| مسیر مستقیم package | `component-manager/icons/arrowUp` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.ArrowUp.load()` |
| ViewBox | `24 × 24` |

```json
{
  "id": "arrowUp",
  "name": "ArrowUp",
  "documentationCategory": "Symbols/Arrows/Basic",
  "slug": "arrowUp",
  "exportPath": "component-manager/icons/arrowUp",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.ArrowUp.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadArrowUpIcon() {
  const icon = await Framework.Icons.ArrowUp.load();
  return icon;
}

void loadArrowUpIcon();
```

`load()` تعریف آیکون را برمی‌گرداند و به‌تنهایی عملیاتی مانند پیمایش یا تغییر وضعیت رابط را اجرا نمی‌کند. این آیکون برای نمایش ارسال، بارگذاری یا حرکت رو به بالا به کار می‌رود. عنوان و توضیح دسترس‌پذیر از ترجمه‌های framework می‌آیند.

## منابع

- [راهنمای Lazy Icons](../../../../README.md#lazy-loading)
