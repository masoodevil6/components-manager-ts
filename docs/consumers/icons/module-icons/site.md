# Site (`Site`)

این آیکون کرهٔ زمین را همراه با نماد یک صفحهٔ وب نشان می‌دهد و برای نمایش سایت یا ماژول‌های سایت مناسب است.

**دسته‌بندی:** `Module Icons`  
**مسیر مستند:** `icons/module-icons/site.md`

## اطلاعات مصرف‌کننده

| فیلد | مقدار |
|---|---|
| نام عمومی | `Site` |
| عنوان | `Site` |
| مسیر package | `component-manager/icons/site` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر facade | `Framework.Icons.Site.load()` |
| ViewBox | `24 × 24` |

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

const siteIcon = await Framework.Icons.Site.load();

console.log(siteIcon.ariaLabel);
```

`load()` تعریف آیکون را برمی‌گرداند. آن را به prop آیکونی کامپوننتی بدهید که در قرارداد عمومی خودش از تعریف آیکون پشتیبانی می‌کند.

## منابع

- [فهرست آیکون‌ها](../README.md#module-icons)
- [راهنمای lazy loading](../../README.md#lazy-loading)
