# True (`StatusIsTrue`)

از آیکون `StatusIsTrue` برای نمایش مفهوم **True** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Check mark icon used to show a true or confirmed status.

**دسته‌بندی:** Status → Boolean  
**مسیر مستند:** `icons/status/boolean/status-is-true.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `statusIsTrue` |
| نام عمومی | `StatusIsTrue` |
| دسته‌بندی | `Status/Boolean` |
| slug | `statusIsTrue` |
| مسیر مستقیم package | `component-manager/icons/statusIsTrue` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.StatusIsTrue.load()` |
| ViewBox | 24 × 24 |

```json
{
  "id": "statusIsTrue",
  "name": "StatusIsTrue",
  "documentationCategory": "Status/Boolean",
  "slug": "statusIsTrue",
  "exportPath": "component-manager/icons/statusIsTrue",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.StatusIsTrue.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadStatusIsTrueIcon() {
  const iconEntry = Framework.Icons.StatusIsTrue;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadStatusIsTrueIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
