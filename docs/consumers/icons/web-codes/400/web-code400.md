# Bad Request 400 (`WebCode400`)

از آیکون `WebCode400` برای نمایش پاسخ HTTP 400 یا درخواست نامعتبر استفاده کنید.

**دسته‌بندی:** Web Codes → 400  
**مسیر مستند:** `icons/web-codes/400/web-code400.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `webCode400` |
| نام عمومی | `WebCode400` |
| دسته‌بندی | Web Codes/400 |
| slug | `webCode400` |
| مسیر مستقیم package | `component-manager/icons/webCode400` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.WebCode400.load()` |
| ViewBox | 700 × 250 |

```json
{
  "id": "webCode400",
  "name": "WebCode400",
  "documentationCategory": "Web Codes/400",
  "slug": "webCode400",
  "exportPath": "component-manager/icons/webCode400",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.WebCode400.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadWebCode400Icon() {
  const iconEntry = Framework.Icons.WebCode400;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadWebCode400Icon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
