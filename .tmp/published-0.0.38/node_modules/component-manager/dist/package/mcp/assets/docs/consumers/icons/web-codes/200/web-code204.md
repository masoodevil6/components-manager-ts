# No Content 204 (`WebCode204`)

از آیکون `WebCode204` برای نمایش مفهوم **No Content 204** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Web status code 204 icon, indicating a successful request with no content to return.

**دسته‌بندی:** Web Codes → 200  
**مسیر مستند:** `icons/web-codes/200/web-code204.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `webCode204` |
| نام عمومی | `WebCode204` |
| دسته‌بندی | `Web Codes/200` |
| slug | `webCode204` |
| مسیر مستقیم package | `component-manager/icons/webCode204` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.WebCode204.load()` |
| ViewBox | 700 × 250 |

```json
{
  "id": "webCode204",
  "name": "WebCode204",
  "documentationCategory": "Web Codes/200",
  "slug": "webCode204",
  "exportPath": "component-manager/icons/webCode204",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.WebCode204.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadWebCode204Icon() {
  const iconEntry = Framework.Icons.WebCode204;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadWebCode204Icon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
