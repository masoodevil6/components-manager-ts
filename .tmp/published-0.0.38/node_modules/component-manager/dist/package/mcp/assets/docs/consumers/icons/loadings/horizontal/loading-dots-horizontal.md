# Loading Dots Horizontal (`LoadingDotsHorizontal`)

از آیکون `LoadingDotsHorizontal` برای نمایش مفهوم **Loading Dots Horizontal** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Loading icon with three animated horizontal dots

**دسته‌بندی:** Loadings → Horizontal  
**مسیر مستند:** `icons/loadings/horizontal/loading-dots-horizontal.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `loadingDotsHorizontal` |
| نام عمومی | `LoadingDotsHorizontal` |
| دسته‌بندی | `Loadings/Horizontal` |
| slug | `loadingDotsHorizontal` |
| مسیر مستقیم package | `component-manager/icons/loadingDotsHorizontal` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.LoadingDotsHorizontal.load()` |
| ViewBox | 50 × 50 |

```json
{
  "id": "loadingDotsHorizontal",
  "name": "LoadingDotsHorizontal",
  "documentationCategory": "Loadings/Horizontal",
  "slug": "loadingDotsHorizontal",
  "exportPath": "component-manager/icons/loadingDotsHorizontal",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.LoadingDotsHorizontal.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadLoadingDotsHorizontalIcon() {
  const iconEntry = Framework.Icons.LoadingDotsHorizontal;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadLoadingDotsHorizontalIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
