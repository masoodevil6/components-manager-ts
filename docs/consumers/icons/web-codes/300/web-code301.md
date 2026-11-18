# Moved Permanently 301 (`WebCode301`)

از آیکون `WebCode301` برای نمایش مفهوم **Moved Permanently 301** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Web status code 301 icon, indicating a permanent redirect to a new address.

**دسته‌بندی:** Web Codes → 300  
**مسیر مستند:** `icons/web-codes/300/web-code301.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `webCode301` |
| نام عمومی | `WebCode301` |
| دسته‌بندی | `Web Codes/300` |
| slug | `webCode301` |
| مسیر مستقیم package | `component-manager/icons/webCode301` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.WebCode301.load()` |
| ViewBox | 700 × 250 |

```json
{
  "id": "webCode301",
  "name": "WebCode301",
  "documentationCategory": "Web Codes/300",
  "slug": "webCode301",
  "exportPath": "component-manager/icons/webCode301",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.WebCode301.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadWebCode301Icon() {
  const iconEntry = Framework.Icons.WebCode301;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadWebCode301Icon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
