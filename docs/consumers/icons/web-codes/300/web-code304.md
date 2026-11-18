# Not Modified 304 (`WebCode304`)

از آیکون `WebCode304` برای نمایش مفهوم **Not Modified 304** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Web status code 304 icon, indicating that the cached version is still valid.

**دسته‌بندی:** Web Codes → 300  
**مسیر مستند:** `icons/web-codes/300/web-code304.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `webCode304` |
| نام عمومی | `WebCode304` |
| دسته‌بندی | `Web Codes/300` |
| slug | `webCode304` |
| مسیر مستقیم package | `component-manager/icons/webCode304` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.WebCode304.load()` |
| ViewBox | 700 × 250 |

```json
{
  "id": "webCode304",
  "name": "WebCode304",
  "documentationCategory": "Web Codes/300",
  "slug": "webCode304",
  "exportPath": "component-manager/icons/webCode304",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.WebCode304.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadWebCode304Icon() {
  const iconEntry = Framework.Icons.WebCode304;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadWebCode304Icon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
