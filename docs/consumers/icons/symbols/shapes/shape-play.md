# Play (`ShapePlay`)

از آیکون `ShapePlay` برای نمایش مفهوم **Play** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Play button triangle

**دسته‌بندی:** Symbols → Shapes  
**مسیر مستند:** `icons/symbols/shapes/shape-play.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `shapePlay` |
| نام عمومی | `ShapePlay` |
| دسته‌بندی | `Symbols/Shapes` |
| slug | `shapePlay` |
| مسیر مستقیم package | `component-manager/icons/shapePlay` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.ShapePlay.load()` |
| ViewBox | 24 × 24 |

```json
{
  "id": "shapePlay",
  "name": "ShapePlay",
  "documentationCategory": "Symbols/Shapes",
  "slug": "shapePlay",
  "exportPath": "component-manager/icons/shapePlay",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.ShapePlay.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadShapePlayIcon() {
  const iconEntry = Framework.Icons.ShapePlay;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadShapePlayIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
