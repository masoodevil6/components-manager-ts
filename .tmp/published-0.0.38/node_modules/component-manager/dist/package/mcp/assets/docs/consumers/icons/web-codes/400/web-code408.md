# Request Timeout 408 (`WebCode408`)

از آیکون `WebCode408` برای نمایش مفهوم **Request Timeout 408** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Web error code 408 icon, indicating the client request timed out.

**دسته‌بندی:** Web Codes → 400  
**مسیر مستند:** `icons/web-codes/400/web-code408.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `webCode408` |
| نام عمومی | `WebCode408` |
| دسته‌بندی | `Web Codes/400` |
| slug | `webCode408` |
| مسیر مستقیم package | `component-manager/icons/webCode408` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.WebCode408.load()` |
| ViewBox | 700 × 250 |

```json
{
  "id": "webCode408",
  "name": "WebCode408",
  "documentationCategory": "Web Codes/400",
  "slug": "webCode408",
  "exportPath": "component-manager/icons/webCode408",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.WebCode408.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadWebCode408Icon() {
  const iconEntry = Framework.Icons.WebCode408;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadWebCode408Icon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
