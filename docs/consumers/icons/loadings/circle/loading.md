# Loading (`Loading`)

از آیکون `Loading` برای نمایش مفهوم **Loading** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Loading icon with rotating dual arc segments

**دسته‌بندی:** Loadings → Circle  
**مسیر مستند:** `icons/loadings/circle/loading.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `loading` |
| نام عمومی | `Loading` |
| دسته‌بندی | `Loadings/Circle` |
| slug | `loading` |
| مسیر مستقیم package | `component-manager/icons/loading` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.Loading.load()` |
| ViewBox | 50 × 50 |

```json
{
  "id": "loading",
  "name": "Loading",
  "documentationCategory": "Loadings/Circle",
  "slug": "loading",
  "exportPath": "component-manager/icons/loading",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.Loading.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadLoadingIcon() {
  const iconEntry = Framework.Icons.Loading;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadLoadingIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
