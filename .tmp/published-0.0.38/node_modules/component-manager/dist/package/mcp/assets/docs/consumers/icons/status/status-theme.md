# Color theme (`StatusTheme`)

از آیکون `StatusTheme` برای نمایش مفهوم تم رنگی در رابط کاربری استفاده کنید.

**دسته‌بندی:** Status  
**مسیر مستند:** `icons/status/status-theme.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `statusTheme` |
| نام عمومی | `StatusTheme` |
| دسته‌بندی | Status |
| slug | `statusTheme` |
| مسیر مستقیم package | `component-manager/icons/statusTheme` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.StatusTheme.load()` |
| ViewBox | 24 × 24 |

```json
{
  "id": "statusTheme",
  "name": "StatusTheme",
  "documentationCategory": "Status",
  "slug": "statusTheme",
  "exportPath": "component-manager/icons/statusTheme",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.StatusTheme.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadStatusThemeIcon() {
  const iconEntry = Framework.Icons.StatusTheme;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadStatusThemeIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
