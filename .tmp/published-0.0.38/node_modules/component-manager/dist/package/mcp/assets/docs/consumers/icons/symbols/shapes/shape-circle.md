# Circle (`ShapeCircle`)

از آیکون `ShapeCircle` برای نمایش مفهوم **Circle** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: A filled circle shape

**دسته‌بندی:** Symbols → Shapes  
**مسیر مستند:** `icons/symbols/shapes/shape-circle.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `shapeCircle` |
| نام عمومی | `ShapeCircle` |
| دسته‌بندی | `Symbols/Shapes` |
| slug | `shapeCircle` |
| مسیر مستقیم package | `component-manager/icons/shapeCircle` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.ShapeCircle.load()` |
| ViewBox | 24 × 24 |

```json
{
  "id": "shapeCircle",
  "name": "ShapeCircle",
  "documentationCategory": "Symbols/Shapes",
  "slug": "shapeCircle",
  "exportPath": "component-manager/icons/shapeCircle",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.ShapeCircle.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadShapeCircleIcon() {
  const iconEntry = Framework.Icons.ShapeCircle;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadShapeCircleIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
