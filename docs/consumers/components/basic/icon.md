# Icon (`componentIcon`)

یک آیکون را با عنوان و کلاس‌های دلخواه رندر می‌کند و رویدادهای کلیک، hover و خروج pointer را گزارش می‌دهد.

## خلاصهٔ مصرف‌کننده

`component_icon` · slug: `icon` · نسخهٔ `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Basic.Icon` · **Basic Components** (`basic`).

```json
{"componentId":"component_icon","name":"componentIcon","version":"v1.0.0","slug":"icon","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Basic.Icon","loadMethod":"load","methods":["CLICK","HOVER","BLUR"]}
```

## دسته‌بندی

**Basic Components**
شناسه‌ها: `basic`.

## Propها و رویدادها

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_icon` | آیکون ساخته‌شده با `CreateIcon` یا `null` | `null` | محتوای آیکون. |
| `prop_iconTitle` | `string` | `""` | عنوان دسترس‌پذیر/tooltip. |
| `prop_iconClass` | `string[]` | `[]` | کلاس‌های عنصر آیکون. |
| `prop_iconStyles` | `Record<string,string>` | `{}` | styleهای عنصر آیکون. |

`CLICK`, `HOVER` و `BLUR` به‌ترتیب هنگام کلیک، ورود pointer و خروج pointer اجرا می‌شوند. `componentArgs.ICON` مقدار فعلی آیکون است.

## دسترسی از lazy consumer API

در حال حاضر lazy icon API با `Framework.Icons.*.load()` یک **icon definition** برمی‌گرداند، اما `componentIcon.prop_icon` نیازمند icon instance ساخته‌شده با `CreateIcon` است و lazy facade متد `CreateIcon` را صادر نمی‌کند. به همین دلیل نمونه‌های ثبت‌شدهٔ `Default` و `Clickable` که از `UiIcons.CreateIcon(...)` استفاده می‌کنند، در API lazy مصرف‌کننده معادل قابل‌اجرا ندارند. مستند عمداً import داخلی یا API هم‌نام فرضی پیشنهاد نمی‌کند.

## مثال‌های ثبت‌شده در source

### Default (`icon_default`)

نمونهٔ source آیکون `ArrowUp` را با `CreateIcon` می‌سازد. تا زمان ارائهٔ سازندهٔ آیکون در API عمومی lazy، این مثال برای مصرف‌کننده قابل‌اجرا نیست.

### Clickable (`icon_clickable`)

نمونهٔ source آیکون `ArrowDown` را با `CreateIcon` می‌سازد و callback `CLICK` دارد. مانع lazy API همان مورد مثال `Default` است.

## منابع

- [Lazy icons](../../README.md#lazy-loading) · [Lazy framework](../../README.md#lazy-loading) · [Component discovery](../../../mcp/component-discovery.md)
