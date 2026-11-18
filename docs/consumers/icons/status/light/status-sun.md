# Sun (`StatusSun`)

از آیکون `StatusSun` برای نمایش مفهوم **Sun** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Sun icon, typically used for day mode or light theme.

**دسته‌بندی:** Status → Light  
**مسیر مستند:** `icons/status/light/status-sun.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `statusSun` |
| نام عمومی | `StatusSun` |
| دسته‌بندی | `Status/Light` |
| slug | `statusSun` |
| مسیر مستقیم package | `component-manager/icons/statusSun` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.StatusSun.load()` |
| ViewBox | 24 × 24 |

```json
{
  "id": "statusSun",
  "name": "StatusSun",
  "documentationCategory": "Status/Light",
  "slug": "statusSun",
  "exportPath": "component-manager/icons/statusSun",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.StatusSun.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadStatusSunIcon() {
  const iconEntry = Framework.Icons.StatusSun;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadStatusSunIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
