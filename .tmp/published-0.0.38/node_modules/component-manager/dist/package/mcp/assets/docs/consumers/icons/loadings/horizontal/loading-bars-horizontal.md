# Loading Bars Horizontal (`LoadingBarsHorizontal`)

از آیکون `LoadingBarsHorizontal` برای نمایش مفهوم **Loading Bars Horizontal** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Loading icon with four animated vertical bars in horizontal layout

**دسته‌بندی:** Loadings → Horizontal  
**مسیر مستند:** `icons/loadings/horizontal/loading-bars-horizontal.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `loadingBarsHorizontal` |
| نام عمومی | `LoadingBarsHorizontal` |
| دسته‌بندی | `Loadings/Horizontal` |
| slug | `loadingBarsHorizontal` |
| مسیر مستقیم package | `component-manager/icons/loadingBarsHorizontal` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.LoadingBarsHorizontal.load()` |
| ViewBox | 50 × 50 |

```json
{
  "id": "loadingBarsHorizontal",
  "name": "LoadingBarsHorizontal",
  "documentationCategory": "Loadings/Horizontal",
  "slug": "loadingBarsHorizontal",
  "exportPath": "component-manager/icons/loadingBarsHorizontal",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.LoadingBarsHorizontal.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadLoadingBarsHorizontalIcon() {
  const iconEntry = Framework.Icons.LoadingBarsHorizontal;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadLoadingBarsHorizontalIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
