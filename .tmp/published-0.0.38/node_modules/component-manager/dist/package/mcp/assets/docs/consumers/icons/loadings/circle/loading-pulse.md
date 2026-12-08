# Loading Pulse (`LoadingPulse`)

از آیکون `LoadingPulse` برای نمایش مفهوم **Loading Pulse** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Loading icon with pulsing animation of two varying circles

**دسته‌بندی:** Loadings → Circle  
**مسیر مستند:** `icons/loadings/circle/loading-pulse.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `loadingPulse` |
| نام عمومی | `LoadingPulse` |
| دسته‌بندی | `Loadings/Circle` |
| slug | `loadingPulse` |
| مسیر مستقیم package | `component-manager/icons/loadingPulse` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.LoadingPulse.load()` |
| ViewBox | 50 × 50 |

```json
{
  "id": "loadingPulse",
  "name": "LoadingPulse",
  "documentationCategory": "Loadings/Circle",
  "slug": "loadingPulse",
  "exportPath": "component-manager/icons/loadingPulse",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.LoadingPulse.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadLoadingPulseIcon() {
  const iconEntry = Framework.Icons.LoadingPulse;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadLoadingPulseIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
