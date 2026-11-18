# Debug (`StatusDebug`)

از آیکون `StatusDebug` برای نمایش مفهوم **Debug** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Bug icon used for debugging and diagnostic output.

**دسته‌بندی:** Status → Debug  
**مسیر مستند:** `icons/status/debug/status-debug.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `statusDebug` |
| نام عمومی | `StatusDebug` |
| دسته‌بندی | `Status/Debug` |
| slug | `statusDebug` |
| مسیر مستقیم package | `component-manager/icons/statusDebug` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.StatusDebug.load()` |
| ViewBox | 24 × 24 |

```json
{
  "id": "statusDebug",
  "name": "StatusDebug",
  "documentationCategory": "Status/Debug",
  "slug": "statusDebug",
  "exportPath": "component-manager/icons/statusDebug",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.StatusDebug.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadStatusDebugIcon() {
  const iconEntry = Framework.Icons.StatusDebug;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadStatusDebugIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
