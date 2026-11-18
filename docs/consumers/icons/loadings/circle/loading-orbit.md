# Loading Orbit (`LoadingOrbit`)

از آیکون `LoadingOrbit` برای نمایش مفهوم **Loading Orbit** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Loading icon with orbital motion of two intersecting ellipses

**دسته‌بندی:** Loadings → Circle  
**مسیر مستند:** `icons/loadings/circle/loading-orbit.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `loadingOrbit` |
| نام عمومی | `LoadingOrbit` |
| دسته‌بندی | `Loadings/Circle` |
| slug | `loadingOrbit` |
| مسیر مستقیم package | `component-manager/icons/loadingOrbit` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.LoadingOrbit.load()` |
| ViewBox | 50 × 50 |

```json
{
  "id": "loadingOrbit",
  "name": "LoadingOrbit",
  "documentationCategory": "Loadings/Circle",
  "slug": "loadingOrbit",
  "exportPath": "component-manager/icons/loadingOrbit",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.LoadingOrbit.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadLoadingOrbitIcon() {
  const iconEntry = Framework.Icons.LoadingOrbit;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadLoadingOrbitIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
