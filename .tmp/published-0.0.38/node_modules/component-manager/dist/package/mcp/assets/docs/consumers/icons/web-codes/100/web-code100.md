# Continue 100 (`WebCode100`)

از آیکون `WebCode100` برای نمایش مفهوم **Continue 100** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Web status code 100 icon, indicating that the client should continue its request.

**دسته‌بندی:** Web Codes → 100  
**مسیر مستند:** `icons/web-codes/100/web-code100.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `webCode100` |
| نام عمومی | `WebCode100` |
| دسته‌بندی | `Web Codes/100` |
| slug | `webCode100` |
| مسیر مستقیم package | `component-manager/icons/webCode100` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.WebCode100.load()` |
| ViewBox | 700 × 250 |

```json
{
  "id": "webCode100",
  "name": "WebCode100",
  "documentationCategory": "Web Codes/100",
  "slug": "webCode100",
  "exportPath": "component-manager/icons/webCode100",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.WebCode100.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadWebCode100Icon() {
  const iconEntry = Framework.Icons.WebCode100;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadWebCode100Icon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
