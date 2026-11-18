# Service Unavailable 503 (`WebCode503`)

از آیکون `WebCode503` برای نمایش پاسخ HTTP 503 یا در دسترس نبودن موقت سرویس استفاده کنید.

**دسته‌بندی:** Web Codes → 500  
**مسیر مستند:** `icons/web-codes/500/web-code503.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `webCode503` |
| نام عمومی | `WebCode503` |
| دسته‌بندی | Web Codes/500 |
| slug | `webCode503` |
| مسیر مستقیم package | `component-manager/icons/webCode503` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.WebCode503.load()` |
| ViewBox | 700 × 250 |

```json
{
  "id": "webCode503",
  "name": "WebCode503",
  "documentationCategory": "Web Codes/500",
  "slug": "webCode503",
  "exportPath": "component-manager/icons/webCode503",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.WebCode503.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadWebCode503Icon() {
  const iconEntry = Framework.Icons.WebCode503;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadWebCode503Icon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
