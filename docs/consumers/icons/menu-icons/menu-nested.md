# منوی تودرتو (`MenuNested`)

این آیکون یک ردیف والد و دو ردیف فرزندِ تورفته را نشان می‌دهد و برای معرفی منوهای سلسله‌مراتبی مناسب است.

**دسته‌بندی:** `Menu Icons`  
**مسیر مستند:** `icons/menu-icons/menu-nested.md`

## اطلاعات مصرف‌کننده

| فیلد | مقدار |
|---|---|
| نام عمومی | `MenuNested` |
| عنوان | `Nested Menu` |
| مسیر package | `component-manager/icons/menuNested` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر facade | `Framework.Icons.MenuNested.load()` |
| ViewBox | `24 × 24` |

## بارگذاری

```ts
import {Framework} from "component-manager/lazy/icons";

const nestedMenuIcon = await Framework.Icons.MenuNested.load();
```

`load()` تعریف آیکون را برمی‌گرداند. آن را به prop آیکونی کامپوننتی بدهید که تعریف lazy آیکون را می‌پذیرد.

## منابع

- [فهرست آیکون‌ها](../README.md#menu-icons)
- [راهنمای lazy loading](../../README.md#lazy-loading)
