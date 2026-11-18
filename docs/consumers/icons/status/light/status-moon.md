# Moon (`StatusMoon`)

از آیکون `StatusMoon` برای نمایش مفهوم **Moon** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Moon icon, typically used for night mode or dark theme.

**دسته‌بندی:** Status → Light  
**مسیر مستند:** `icons/status/light/status-moon.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `statusMoon` |
| نام عمومی | `StatusMoon` |
| دسته‌بندی | `Status/Light` |
| slug | `statusMoon` |
| مسیر مستقیم package | `component-manager/icons/statusMoon` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.StatusMoon.load()` |
| ViewBox | 24 × 24 |

```json
{
  "id": "statusMoon",
  "name": "StatusMoon",
  "documentationCategory": "Status/Light",
  "slug": "statusMoon",
  "exportPath": "component-manager/icons/statusMoon",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.StatusMoon.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadStatusMoonIcon() {
  const iconEntry = Framework.Icons.StatusMoon;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadStatusMoonIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
