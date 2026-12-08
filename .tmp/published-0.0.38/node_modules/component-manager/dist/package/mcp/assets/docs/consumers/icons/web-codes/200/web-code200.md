# OK 200 (`WebCode200`)

از آیکون `WebCode200` برای نمایش مفهوم **OK 200** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Web status code 200 icon, indicating a successful request.

**دسته‌بندی:** Web Codes → 200  
**مسیر مستند:** `icons/web-codes/200/web-code200.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `webCode200` |
| نام عمومی | `WebCode200` |
| دسته‌بندی | `Web Codes/200` |
| slug | `webCode200` |
| مسیر مستقیم package | `component-manager/icons/webCode200` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.WebCode200.load()` |
| ViewBox | 700 × 250 |

```json
{
  "id": "webCode200",
  "name": "WebCode200",
  "documentationCategory": "Web Codes/200",
  "slug": "webCode200",
  "exportPath": "component-manager/icons/webCode200",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.WebCode200.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadWebCode200Icon() {
  const iconEntry = Framework.Icons.WebCode200;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadWebCode200Icon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
