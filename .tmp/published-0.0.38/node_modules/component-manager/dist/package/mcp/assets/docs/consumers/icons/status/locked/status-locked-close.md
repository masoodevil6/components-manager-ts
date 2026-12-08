# Locked Close (`StatusLockedClose`)

از آیکون `StatusLockedClose` برای نمایش مفهوم **Locked Close** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Icon for locked close state

**دسته‌بندی:** Status → Locked  
**مسیر مستند:** `icons/status/locked/status-locked-close.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `statusLockedClose` |
| نام عمومی | `StatusLockedClose` |
| دسته‌بندی | `Status/Locked` |
| slug | `statusLockedClose` |
| مسیر مستقیم package | `component-manager/icons/statusLockedClose` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.StatusLockedClose.load()` |
| ViewBox | 24 × 24 |

```json
{
  "id": "statusLockedClose",
  "name": "StatusLockedClose",
  "documentationCategory": "Status/Locked",
  "slug": "statusLockedClose",
  "exportPath": "component-manager/icons/statusLockedClose",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.StatusLockedClose.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadStatusLockedCloseIcon() {
  const iconEntry = Framework.Icons.StatusLockedClose;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadStatusLockedCloseIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
