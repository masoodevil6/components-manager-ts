# Gone 410 (`WebCode410`)

از آیکون `WebCode410` برای نمایش مفهوم **Gone 410** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Web error code 410 icon, indicating the resource is permanently gone.

**دسته‌بندی:** Web Codes → 400  
**مسیر مستند:** `icons/web-codes/400/web-code410.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `webCode410` |
| نام عمومی | `WebCode410` |
| دسته‌بندی | `Web Codes/400` |
| slug | `webCode410` |
| مسیر مستقیم package | `component-manager/icons/webCode410` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.WebCode410.load()` |
| ViewBox | 700 × 250 |

```json
{
  "id": "webCode410",
  "name": "WebCode410",
  "documentationCategory": "Web Codes/400",
  "slug": "webCode410",
  "exportPath": "component-manager/icons/webCode410",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.WebCode410.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadWebCode410Icon() {
  const iconEntry = Framework.Icons.WebCode410;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadWebCode410Icon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
