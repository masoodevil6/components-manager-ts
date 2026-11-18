# Loading Bars Vertical (`LoadingBarsVertical`)

از آیکون `LoadingBarsVertical` برای نمایش مفهوم **Loading Bars Vertical** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Loading icon with four animated horizontal bars in vertical layout

**دسته‌بندی:** Loadings → Vertical  
**مسیر مستند:** `icons/loadings/vertical/loading-bars-vertical.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `loadingBarsVertical` |
| نام عمومی | `LoadingBarsVertical` |
| دسته‌بندی | `Loadings/Vertical` |
| slug | `loadingBarsVertical` |
| مسیر مستقیم package | `component-manager/icons/loadingBarsVertical` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.LoadingBarsVertical.load()` |
| ViewBox | 50 × 50 |

```json
{
  "id": "loadingBarsVertical",
  "name": "LoadingBarsVertical",
  "documentationCategory": "Loadings/Vertical",
  "slug": "loadingBarsVertical",
  "exportPath": "component-manager/icons/loadingBarsVertical",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.LoadingBarsVertical.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadLoadingBarsVerticalIcon() {
  const iconEntry = Framework.Icons.LoadingBarsVertical;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadLoadingBarsVerticalIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
