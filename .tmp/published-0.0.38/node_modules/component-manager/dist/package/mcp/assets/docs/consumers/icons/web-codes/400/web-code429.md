# Too Many Requests 429 (`WebCode429`)

از آیکون `WebCode429` برای نمایش مفهوم **Too Many Requests 429** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Web error code 429 icon, indicating the client sent too many requests.

**دسته‌بندی:** Web Codes → 400  
**مسیر مستند:** `icons/web-codes/400/web-code429.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `webCode429` |
| نام عمومی | `WebCode429` |
| دسته‌بندی | `Web Codes/400` |
| slug | `webCode429` |
| مسیر مستقیم package | `component-manager/icons/webCode429` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.WebCode429.load()` |
| ViewBox | 700 × 250 |

```json
{
  "id": "webCode429",
  "name": "WebCode429",
  "documentationCategory": "Web Codes/400",
  "slug": "webCode429",
  "exportPath": "component-manager/icons/webCode429",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.WebCode429.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadWebCode429Icon() {
  const iconEntry = Framework.Icons.WebCode429;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadWebCode429Icon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
