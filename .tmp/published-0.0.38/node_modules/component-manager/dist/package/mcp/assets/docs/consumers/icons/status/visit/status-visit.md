# Unvisited (`StatusVisit`)

از آیکون `StatusVisit` برای نمایش مفهوم **Unvisited** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Crossed-out eye icon used to show a hidden or unseen content status.

**دسته‌بندی:** Status → Visit  
**مسیر مستند:** `icons/status/visit/status-visit.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `statusVisit` |
| نام عمومی | `StatusVisit` |
| دسته‌بندی | `Status/Visit` |
| slug | `statusVisit` |
| مسیر مستقیم package | `component-manager/icons/statusVisit` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.StatusVisit.load()` |
| ViewBox | 24 × 24 |

```json
{
  "id": "statusVisit",
  "name": "StatusVisit",
  "documentationCategory": "Status/Visit",
  "slug": "statusVisit",
  "exportPath": "component-manager/icons/statusVisit",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.StatusVisit.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadStatusVisitIcon() {
  const iconEntry = Framework.Icons.StatusVisit;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadStatusVisitIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
