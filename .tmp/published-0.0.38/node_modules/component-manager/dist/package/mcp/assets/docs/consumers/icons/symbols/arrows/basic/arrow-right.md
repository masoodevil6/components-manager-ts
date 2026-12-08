# ArrowRight (`arrowRight`)

فلش رو به راست برای حرکت یا پیمایش به سمت راست.

**دسته‌بندی:** Symbols → Arrows → Basic  
**مسیر مستند:** `icons/symbols/arrows/basic/arrow-right.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `arrowRight` |
| نام عمومی | `ArrowRight` |
| دسته‌بندی | Symbols → Arrows → Basic |
| مسیر مستقیم package | `component-manager/icons/arrowRight` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.ArrowRight.load()` |
| ViewBox | `24 × 24` |

```json
{
  "id": "arrowRight",
  "name": "ArrowRight",
  "documentationCategory": "Symbols/Arrows/Basic",
  "slug": "arrowRight",
  "exportPath": "component-manager/icons/arrowRight",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.ArrowRight.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadArrowRightIcon() {
  const icon = await Framework.Icons.ArrowRight.load();
  return icon;
}

void loadArrowRightIcon();
```

`load()` تعریف آیکون را برمی‌گرداند و به‌تنهایی عملیاتی مانند پیمایش یا تغییر وضعیت رابط را اجرا نمی‌کند. این آیکون برای حرکت یا پیمایش به سمت راست به کار می‌رود. عنوان و توضیح دسترس‌پذیر از ترجمه‌های framework می‌آیند.

## منابع

- [راهنمای Lazy Icons](../../../../README.md#lazy-loading)
