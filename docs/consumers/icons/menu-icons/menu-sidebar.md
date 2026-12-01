# منوی سایدبار (`MenuSidebar`)

این آیکون یک پنل کناری با سه خط منو را نشان می‌دهد و برای باز کردن یا معرفی منوی سایدبار مناسب است.

**دسته‌بندی:** `Menu Icons`  
**مسیر مستند:** `icons/menu-icons/menu-sidebar.md`

## اطلاعات مصرف‌کننده

| فیلد | مقدار |
|---|---|
| نام عمومی | `MenuSidebar` |
| عنوان | `Sidebar Menu` |
| مسیر package | `component-manager/icons/menuSidebar` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر facade | `Framework.Icons.MenuSidebar.load()` |
| ViewBox | `24 × 24` |

## بارگذاری

```ts
import {Framework} from "component-manager/lazy/icons";

const sidebarIcon = await Framework.Icons.MenuSidebar.load();
```

`load()` تعریف آیکون را برمی‌گرداند. آن را به prop آیکونی کامپوننتی بدهید که تعریف lazy آیکون را می‌پذیرد.

## منابع

- [فهرست آیکون‌ها](../README.md#menu-icons)
- [راهنمای lazy loading](../../README.md#lazy-loading)
