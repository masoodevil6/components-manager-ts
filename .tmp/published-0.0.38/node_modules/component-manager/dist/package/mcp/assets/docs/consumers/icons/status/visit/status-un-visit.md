# Visible (`StatusUnVisit`)

از آیکون `StatusUnVisit` برای نمایش مفهوم **Visible** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Open eye icon used to show that content is visible or can be shown.

**دسته‌بندی:** Status → Visit  
**مسیر مستند:** `icons/status/visit/status-un-visit.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `statusUnVisit` |
| نام عمومی | `StatusUnVisit` |
| دسته‌بندی | `Status/Visit` |
| slug | `statusUnVisit` |
| مسیر مستقیم package | `component-manager/icons/statusUnVisit` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.StatusUnVisit.load()` |
| ViewBox | 24 × 24 |

```json
{
  "id": "statusUnVisit",
  "name": "StatusUnVisit",
  "documentationCategory": "Status/Visit",
  "slug": "statusUnVisit",
  "exportPath": "component-manager/icons/statusUnVisit",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.StatusUnVisit.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadStatusUnVisitIcon() {
  const iconEntry = Framework.Icons.StatusUnVisit;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadStatusUnVisitIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
