# Forbidden 403 (`WebCode403`)

از آیکون `WebCode403` برای نمایش مفهوم **Forbidden 403** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Web error code 403 icon, indicating access to the resource is forbidden.

**دسته‌بندی:** Web Codes → 400  
**مسیر مستند:** `icons/web-codes/400/web-code403.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `webCode403` |
| نام عمومی | `WebCode403` |
| دسته‌بندی | `Web Codes/400` |
| slug | `webCode403` |
| مسیر مستقیم package | `component-manager/icons/webCode403` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.WebCode403.load()` |
| ViewBox | 700 × 250 |

```json
{
  "id": "webCode403",
  "name": "WebCode403",
  "documentationCategory": "Web Codes/400",
  "slug": "webCode403",
  "exportPath": "component-manager/icons/webCode403",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.WebCode403.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadWebCode403Icon() {
  const iconEntry = Framework.Icons.WebCode403;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadWebCode403Icon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
