# Error 504 (`WebCode504`)

از آیکون `WebCode504` برای نمایش مفهوم **Error 504** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Web error code 504 icon, indicating a gateway timeout.

**دسته‌بندی:** Web Codes → 500  
**مسیر مستند:** `icons/web-codes/500/web-code504.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `webCode504` |
| نام عمومی | `WebCode504` |
| دسته‌بندی | `Web Codes/500` |
| slug | `webCode504` |
| مسیر مستقیم package | `component-manager/icons/webCode504` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.WebCode504.load()` |
| ViewBox | 700 × 250 |

```json
{
  "id": "webCode504",
  "name": "WebCode504",
  "documentationCategory": "Web Codes/500",
  "slug": "webCode504",
  "exportPath": "component-manager/icons/webCode504",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.WebCode504.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadWebCode504Icon() {
  const iconEntry = Framework.Icons.WebCode504;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadWebCode504Icon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
