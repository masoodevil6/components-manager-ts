# منوی شناور (`MenuFloat`)

این آیکون چهار مربع هم‌اندازه را در دو ردیف و دو ستون نشان می‌دهد و برای منوی شناور یا نمای شبکه‌ای گزینه‌ها کاربرد دارد.

**دسته‌بندی:** `Menu Icons`  
**مسیر مستند:** `icons/menu-icons/menu-float.md`

## اطلاعات مصرف‌کننده

| فیلد | مقدار |
|---|---|
| نام عمومی | `MenuFloat` |
| عنوان | `Floating Menu` |
| مسیر package | `component-manager/icons/menuFloat` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر facade | `Framework.Icons.MenuFloat.load()` |
| ViewBox | `24 × 24` |

## بارگذاری

```ts
import {Framework} from "component-manager/lazy/icons";

const floatingMenuIcon = await Framework.Icons.MenuFloat.load();
```

`load()` تعریف آیکون را برمی‌گرداند. آن را به prop آیکونی کامپوننتی بدهید که تعریف lazy آیکون را می‌پذیرد.

## منابع

- [فهرست آیکون‌ها](../README.md#menu-icons)
- [راهنمای lazy loading](../../README.md#lazy-loading)
