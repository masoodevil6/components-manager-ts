# منوی همبرگری (`MenuHamburger`)

این آیکون سه خط افقی هم‌اندازه دارد و برای باز کردن یا نمایش منوی ناوبری مناسب است.

**دسته‌بندی:** `Menu Icons`  
**مسیر مستند:** `icons/menu-icons/menu-hamburger.md`

## اطلاعات مصرف‌کننده

| فیلد | مقدار |
|---|---|
| نام عمومی | `MenuHamburger` |
| عنوان | `Hamburger Menu` |
| مسیر package | `component-manager/icons/menuHamburger` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر facade | `Framework.Icons.MenuHamburger.load()` |
| ViewBox | `24 × 24` |

## بارگذاری

```ts
import {Framework} from "component-manager/lazy/icons";

const menuIcon = await Framework.Icons.MenuHamburger.load();
```

`load()` تعریف آیکون را برمی‌گرداند. آن را به prop آیکونی کامپوننتی بدهید که تعریف lazy آیکون را می‌پذیرد.

## منابع

- [فهرست آیکون‌ها](../README.md#menu-icons)
- [راهنمای lazy loading](../../README.md#lazy-loading)
