# ArrowLeft (`arrowLeft`)

فلش رو به چپ برای بازگشت یا حرکت به سمت چپ.

**دسته‌بندی:** Symbols → Arrows → Basic  
**مسیر مستند:** `icons/symbols/arrows/basic/arrow-left.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `arrowLeft` |
| نام عمومی | `ArrowLeft` |
| دسته‌بندی | Symbols → Arrows → Basic |
| مسیر مستقیم package | `component-manager/icons/arrowLeft` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.ArrowLeft.load()` |
| ViewBox | `24 × 24` |

```json
{
  "id": "arrowLeft",
  "name": "ArrowLeft",
  "documentationCategory": "Symbols/Arrows/Basic",
  "slug": "arrowLeft",
  "exportPath": "component-manager/icons/arrowLeft",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.ArrowLeft.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadArrowLeftIcon() {
  const icon = await Framework.Icons.ArrowLeft.load();
  return icon;
}

void loadArrowLeftIcon();
```

`load()` تعریف آیکون را برمی‌گرداند و به‌تنهایی عملیاتی مانند پیمایش یا تغییر وضعیت رابط را اجرا نمی‌کند. این آیکون برای بازگشت یا حرکت به سمت چپ به کار می‌رود. عنوان و توضیح دسترس‌پذیر از ترجمه‌های framework می‌آیند.

## منابع

- [راهنمای Lazy Icons](../../../../README.md#lazy-loading)
