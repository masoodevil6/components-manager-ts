# Error (`StatusError`)

از آیکون `StatusError` برای نمایش مفهوم **Error** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Error icon shown for errors and failed operations.

**دسته‌بندی:** Status → Boolean  
**مسیر مستند:** `icons/status/boolean/status-error.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `statusError` |
| نام عمومی | `StatusError` |
| دسته‌بندی | `Status/Boolean` |
| slug | `statusError` |
| مسیر مستقیم package | `component-manager/icons/statusError` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.StatusError.load()` |
| ViewBox | 24 × 24 |

```json
{
  "id": "statusError",
  "name": "StatusError",
  "documentationCategory": "Status/Boolean",
  "slug": "statusError",
  "exportPath": "component-manager/icons/statusError",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.StatusError.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadStatusErrorIcon() {
  const iconEntry = Framework.Icons.StatusError;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadStatusErrorIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
