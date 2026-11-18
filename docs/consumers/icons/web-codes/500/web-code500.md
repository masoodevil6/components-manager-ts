# Error 500 (`WebCode500`)

از آیکون `WebCode500` برای نمایش مفهوم **Error 500** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Web error code 500 icon, indicating an internal server error.

**دسته‌بندی:** Web Codes → 500  
**مسیر مستند:** `icons/web-codes/500/web-code500.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `webCode500` |
| نام عمومی | `WebCode500` |
| دسته‌بندی | `Web Codes/500` |
| slug | `webCode500` |
| مسیر مستقیم package | `component-manager/icons/webCode500` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.WebCode500.load()` |
| ViewBox | 700 × 250 |

```json
{
  "id": "webCode500",
  "name": "WebCode500",
  "documentationCategory": "Web Codes/500",
  "slug": "webCode500",
  "exportPath": "component-manager/icons/webCode500",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.WebCode500.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadWebCode500Icon() {
  const iconEntry = Framework.Icons.WebCode500;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadWebCode500Icon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
