# Loading Dots Vertical (`LoadingDotsVertical`)

از آیکون `LoadingDotsVertical` برای نمایش مفهوم **Loading Dots Vertical** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Loading icon with three animated vertical dots

**دسته‌بندی:** Loadings → Vertical  
**مسیر مستند:** `icons/loadings/vertical/loading-dots-vertical.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `loadingDotsVertical` |
| نام عمومی | `LoadingDotsVertical` |
| دسته‌بندی | `Loadings/Vertical` |
| slug | `loadingDotsVertical` |
| مسیر مستقیم package | `component-manager/icons/loadingDotsVertical` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.LoadingDotsVertical.load()` |
| ViewBox | 50 × 50 |

```json
{
  "id": "loadingDotsVertical",
  "name": "LoadingDotsVertical",
  "documentationCategory": "Loadings/Vertical",
  "slug": "loadingDotsVertical",
  "exportPath": "component-manager/icons/loadingDotsVertical",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.LoadingDotsVertical.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadLoadingDotsVerticalIcon() {
  const iconEntry = Framework.Icons.LoadingDotsVertical;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadLoadingDotsVerticalIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
