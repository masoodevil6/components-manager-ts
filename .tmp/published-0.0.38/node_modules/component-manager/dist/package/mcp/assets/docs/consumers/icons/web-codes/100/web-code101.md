# Switching Protocols 101 (`WebCode101`)

از آیکون `WebCode101` برای نمایش مفهوم **Switching Protocols 101** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Web status code 101 icon, indicating a protocol switch such as to WebSocket.

**دسته‌بندی:** Web Codes → 100  
**مسیر مستند:** `icons/web-codes/100/web-code101.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `webCode101` |
| نام عمومی | `WebCode101` |
| دسته‌بندی | `Web Codes/100` |
| slug | `webCode101` |
| مسیر مستقیم package | `component-manager/icons/webCode101` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.WebCode101.load()` |
| ViewBox | 700 × 250 |

```json
{
  "id": "webCode101",
  "name": "WebCode101",
  "documentationCategory": "Web Codes/100",
  "slug": "webCode101",
  "exportPath": "component-manager/icons/webCode101",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.WebCode101.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadWebCode101Icon() {
  const iconEntry = Framework.Icons.WebCode101;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadWebCode101Icon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
