# False (`StatusIsFalse`)

از آیکون `StatusIsFalse` برای نمایش مفهوم **False** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Cross mark icon used to show a false or rejected status.

**دسته‌بندی:** Status → Boolean  
**مسیر مستند:** `icons/status/boolean/status-is-false.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `statusIsFalse` |
| نام عمومی | `StatusIsFalse` |
| دسته‌بندی | `Status/Boolean` |
| slug | `statusIsFalse` |
| مسیر مستقیم package | `component-manager/icons/statusIsFalse` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.StatusIsFalse.load()` |
| ViewBox | 24 × 24 |

```json
{
  "id": "statusIsFalse",
  "name": "StatusIsFalse",
  "documentationCategory": "Status/Boolean",
  "slug": "statusIsFalse",
  "exportPath": "component-manager/icons/statusIsFalse",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.StatusIsFalse.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadStatusIsFalseIcon() {
  const iconEntry = Framework.Icons.StatusIsFalse;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadStatusIsFalseIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
