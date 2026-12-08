# انتخاب زبان (`MenuLanguage`)

این آیکون کرهٔ زمین را همراه با دو نویسهٔ زبانی نشان می‌دهد و برای گزینه یا منویی که زبان رابط کاربری را تغییر می‌دهد مناسب است.

**دسته‌بندی:** `Menu Icons`  
**مسیر مستند:** `icons/menu-icons/menu-language.md`

## اطلاعات مصرف‌کننده

| فیلد | مقدار |
|---|---|
| نام عمومی | `MenuLanguage` |
| عنوان | `Language Selector` |
| مسیر package | `component-manager/icons/menuLanguage` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر facade | `Framework.Icons.MenuLanguage.load()` |
| ViewBox | `24 × 24` |

## بارگذاری

```ts
import {Framework} from "component-manager/lazy/icons";

const languageIcon = await Framework.Icons.MenuLanguage.load();
```

`load()` تعریف آیکون را برمی‌گرداند. آن را به prop آیکونی کامپوننتی بدهید که تعریف lazy آیکون را می‌پذیرد.

## منابع

- [فهرست آیکون‌ها](../README.md#menu-icons)
- [راهنمای lazy loading](../../README.md#lazy-loading)
