# Created 201 (`WebCode201`)

از آیکون `WebCode201` برای نمایش مفهوم **Created 201** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Web status code 201 icon, indicating that a new resource was successfully created.

**دسته‌بندی:** Web Codes → 200  
**مسیر مستند:** `icons/web-codes/200/web-code201.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `webCode201` |
| نام عمومی | `WebCode201` |
| دسته‌بندی | `Web Codes/200` |
| slug | `webCode201` |
| مسیر مستقیم package | `component-manager/icons/webCode201` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.WebCode201.load()` |
| ViewBox | 700 × 250 |

```json
{
  "id": "webCode201",
  "name": "WebCode201",
  "documentationCategory": "Web Codes/200",
  "slug": "webCode201",
  "exportPath": "component-manager/icons/webCode201",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.WebCode201.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadWebCode201Icon() {
  const iconEntry = Framework.Icons.WebCode201;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadWebCode201Icon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
