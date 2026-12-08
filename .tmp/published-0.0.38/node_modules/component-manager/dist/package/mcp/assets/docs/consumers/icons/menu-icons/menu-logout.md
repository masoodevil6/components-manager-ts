# خروج از حساب (`MenuLogout`)

این آیکون یک درِ خروج همراه با پیکان رو به بیرون را نشان می‌دهد و برای گزینهٔ خروج از حساب کاربری مناسب است.

**دسته‌بندی:** `Menu Icons`  
**مسیر مستند:** `icons/menu-icons/menu-logout.md`

## اطلاعات مصرف‌کننده

| فیلد | مقدار |
|---|---|
| نام عمومی | `MenuLogout` |
| عنوان | `Logout` |
| مسیر package | `component-manager/icons/menuLogout` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر facade | `Framework.Icons.MenuLogout.load()` |
| ViewBox | `24 × 24` |

## بارگذاری

```ts
import {Framework} from "component-manager/lazy/icons";

const logoutIcon = await Framework.Icons.MenuLogout.load();
```

`load()` تعریف آیکون را برمی‌گرداند. آن را به prop آیکونی کامپوننتی بدهید که تعریف lazy آیکون را می‌پذیرد.

## منابع

- [فهرست آیکون‌ها](../README.md#menu-icons)
- [راهنمای lazy loading](../../README.md#lazy-loading)
