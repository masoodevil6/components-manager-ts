# Error Is Empty (`componentErrorIsEmpty`)

حالت خالی یا خطا را با آیکون و عنوان نشان می‌دهد و در صورت نیاز دکمهٔ retry ارائه می‌کند.

## خلاصهٔ مصرف‌کننده

`component_error_is_empty` · slug: `error-is-empty` · نسخهٔ `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Contents.ErrorIsEmpty` · **Content Components** (`contents`).

```json
{"componentId":"component_error_is_empty","name":"componentErrorIsEmpty","version":"v1.0.0","slug":"error-is-empty","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Contents.ErrorIsEmpty","loadMethod":"load","methods":["BTN_CLICK"]}
```

## دسته‌بندی

**Content Components**
شناسه‌ها: `contents`.

## استفادهٔ پایه

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const state = await Framework.UI.Category.UI.Contents.ErrorIsEmpty.load({
  prop_title: "No results found",
  prop_btnHas: true,
  prop_btnTitle: "Try again"
}, {
  BTN_CLICK: () => reloadResults()
});

document.querySelector<HTMLElement>("#app")!.append(state.getElement());
```

## رویدادها و Propها

`BTN_CLICK` با کلیک روی دکمه اجرا می‌شود. `componentArgs.TITLE` مقدار `prop_btnTitle` را می‌دهد.

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_title` | `string` | `""` | پیام اصلی حالت خالی/خطا. |
| `prop_icon` | تعریف آیکون یا `null` | آیکون هشدار | آیکون پیام. |
| `prop_btnHas` | `boolean` | `false` | نمایش یا پنهان‌کردن دکمه. |
| `prop_btnTitle` | `string \| null` | `null` | عنوان دکمه. |
| `prop_btnIcon` | تعریف آیکون یا `null` | آیکون reload | آیکون دکمه. |
| `prop_borderClass`, `prop_borderStyles`, `prop_borderColor` | کلاس، style و رنگ | `p-2`, خالی، رنگ warning | ظاهر قاب. |
| `prop_iconClass`, `prop_iconStyles` | کلاس و style | `font-30pt text-danger`, آیکون centered | ظاهر آیکون. |
| `prop_titleColor`, `prop_titleClass`, `prop_titleStyles` | رنگ، کلاس و style | رنگ primary، `text-center`, خالی | ظاهر عنوان. |
| `prop_btnClass`, `prop_btnStyles` | کلاس و style | `mx-auto`, cursor pointer | ظاهر دکمه. |

آیکون سفارشی را از lazy icon API بارگذاری و در `prop_icon` یا `prop_btnIcon` قرار دهید.

## مثال‌های ثبت‌شده

### Default (`error_is_empty_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const state = await Framework.UI.Category.UI.Contents.ErrorIsEmpty.load({
  prop_title: "Error is empty",
  prop_btnHas: true
}, {
  BTN_CLICK: () => console.log("[ErrorIsEmptyExample] Retry clicked")
});
document.querySelector<HTMLElement>("#app")!.append(state.getElement());
```

## منابع

- [Lazy framework](../../../README.md#lazy-loading) · [Lazy icons](../../../README.md#lazy-loading) · [Component discovery](../../../../mcp/component-discovery.md)
