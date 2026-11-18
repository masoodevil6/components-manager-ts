# Locked Open (`StatusLockedOpen`)

از آیکون `StatusLockedOpen` برای نمایش مفهوم **Locked Open** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Icon for locked open state

**دسته‌بندی:** Status → Locked  
**مسیر مستند:** `icons/status/locked/status-locked-open.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `statusLockedOpen` |
| نام عمومی | `StatusLockedOpen` |
| دسته‌بندی | `Status/Locked` |
| slug | `statusLockedOpen` |
| مسیر مستقیم package | `component-manager/icons/statusLockedOpen` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.StatusLockedOpen.load()` |
| ViewBox | 24 × 24 |

```json
{
  "id": "statusLockedOpen",
  "name": "StatusLockedOpen",
  "documentationCategory": "Status/Locked",
  "slug": "statusLockedOpen",
  "exportPath": "component-manager/icons/statusLockedOpen",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.StatusLockedOpen.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadStatusLockedOpenIcon() {
  const iconEntry = Framework.Icons.StatusLockedOpen;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadStatusLockedOpenIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
