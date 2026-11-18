# Page Setting (`componentPageSetting`)

یک sidebar برای تنظیمات صفحه ایجاد می‌کند. محتوای پنل می‌تواند رشته یا عنصر DOM باشد؛ وضعیت بازبودن با `prop_sidebarIsOpen` کنترل می‌شود و محتوا به‌طور پیش‌فرض اسکرول عمودی دارد.

## خلاصهٔ مصرف‌کننده

`component_page_setting` · slug: `page-setting` · نسخهٔ `v1.0.0`  
مسیر اصلی: `Framework.UI.Category.UI.Pages.Menus.PageSetting` · **Pages Components → Menus** (`pages → menus`). مسیرهای `Basic.PageSetting` و `UI.Menus.PageSetting` نیز alias هستند.

```json
{"componentId":"component_page_setting","name":"componentPageSetting","version":"v1.0.0","slug":"page-setting","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Pages.Menus.PageSetting","loadMethod":"load","methods":[]}
```

## دسته‌بندی

**Pages Components → Menus**
شناسه‌ها: `pages → menus`.

## استفادهٔ پایه

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const createPageSetting = await Framework.UI.Category.UI.Pages.Menus.PageSetting.load();
const panel = createPageSetting({
  prop_content: "Page preferences go here.",
  prop_sidebarWidth: 320,
  prop_sidebarIsOpen: true
});
document.querySelector<HTMLElement>("#app")!.append(panel.getElement());
```

## Props

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_content` | string، `HTMLElement`، component slot | `null` | `""` | محتوای sidebar. |
| `prop_contentScrollY` | `boolean` | `true` | فعال‌کردن اسکرول عمودی محتوا. |
| `prop_sidebarWidth` | `number \| string` | `320` | عرض sidebar؛ عدد بر حسب پیکسل است و رشته می‌تواند CSS مانند `"24rem"` باشد. |
| `prop_sidebarIsOpen` | `boolean` | `false` | وضعیت اولیهٔ sidebar. |
| `prop_sidebarHasOpenIcon` | `boolean` | `true` | نمایش کنترل بازکردن در حالت بسته؛ وقتی `false` است، در حالت باز کنترل بستن همچنان دیده می‌شود. |

## مثال ثبت‌شده

### Default (`component_page_setting_default`)

نمونهٔ ثبت‌شده پنل را درون `Page` قرار می‌دهد؛ پنل ابتدا بسته است و کنترل لبهٔ صفحه آن را باز می‌کند.

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const createPage = await Framework.UI.Category.UI.Pages.Page.load();
const page = createPage({
  prop_isFullHeight: true,
  prop_header: "Current page",
  prop_navigation: "Settings / Preview",
  prop_content: "The settings panel starts closed. Open it with the page-edge control.",
  prop_setting: "Page settings appear in this sidebar."
});
document.querySelector<HTMLElement>("#app")!.append(page.getElement());
```

## منابع

- [راهنمای lazy framework](../../../README.md#lazy-loading) · [Component discovery برای MCP](../../../../mcp/component-discovery.md)
