# Method Not Allowed 405 (`WebCode405`)

از آیکون `WebCode405` برای نمایش مفهوم **Method Not Allowed 405** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Web error code 405 icon, indicating the HTTP method is not supported.

**دسته‌بندی:** Web Codes → 400  
**مسیر مستند:** `icons/web-codes/400/web-code405.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `webCode405` |
| نام عمومی | `WebCode405` |
| دسته‌بندی | `Web Codes/400` |
| slug | `webCode405` |
| مسیر مستقیم package | `component-manager/icons/webCode405` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.WebCode405.load()` |
| ViewBox | 700 × 250 |

```json
{
  "id": "webCode405",
  "name": "WebCode405",
  "documentationCategory": "Web Codes/400",
  "slug": "webCode405",
  "exportPath": "component-manager/icons/webCode405",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.WebCode405.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadWebCode405Icon() {
  const iconEntry = Framework.Icons.WebCode405;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadWebCode405Icon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
