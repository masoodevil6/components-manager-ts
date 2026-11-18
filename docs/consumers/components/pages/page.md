# Page (`componentPage`)

صفحه را به بخش‌های اختیاری header، navigation، content، aside، footer و setting تقسیم می‌کند. مقدار هر slot می‌تواند رشته، `HTMLElement` یا نمونهٔ سازگار کامپوننت باشد. با `prop_isFullHeight` حداقل ارتفاع صفحه را کنترل کنید.

## خلاصهٔ مصرف‌کننده

`component_page` · slug: `page` · نسخهٔ `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Pages.Page` · **Pages Components → Page** (`pages`).

```json
{"componentId":"component_page","name":"componentPage","version":"v1.0.0","slug":"page","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Pages.Page","loadMethod":"load","methods":[]}
```

## دسته‌بندی

**Pages Components → Page**
شناسه‌ها: `pages`.

## استفادهٔ پایه

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const createPage = await Framework.UI.Category.UI.Pages.Page.load();
const page = createPage({
  prop_isFullHeight: false,
  prop_header: "Workspace",
  prop_navigation: "Home / Projects",
  prop_content: "Project content appears here.",
  prop_aside: "Related links",
  prop_footer: "© Example"
});

document.querySelector<HTMLElement>("#app")!.append(page.getElement());
```

## Props

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_setting` | slot | `null` | `null` | محتوای پنل تنظیمات صفحه؛ پنل در ابتدا بسته است. |
| `prop_header` | slot | `null` | `null` | ناحیهٔ header. |
| `prop_navigation` | slot | `null` | `null` | ناحیهٔ navigation زیر header. |
| `prop_content` | slot | `""` | محتوای اصلی صفحه. |
| `prop_contentBackgroundColor` | `string` | رنگ secondary درجهٔ ۵ | پس‌زمینهٔ محتوای اصلی. |
| `prop_isFullHeight` | `boolean` | `true` | حداقل ارتفاع صفحه را برابر ارتفاع viewport می‌کند. |
| `prop_aside` | slot | `null` | `null` | محتوای کنار ستون اصلی. |
| `prop_asideWidth` | مقدار CSS اندازه | `25%` | عرض aside؛ می‌توان مقدار CSS مانند `"280px"` داد. |
| `prop_footer` | slot | `null` | `null` | ناحیهٔ footer. |

## مثال‌های ثبت‌شده

هر مثال مستقل است و از lazy API مصرف‌کننده استفاده می‌کند.

### Default (`page_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const createPage = await Framework.UI.Category.UI.Pages.Page.load();
const page = createPage({
  prop_isFullHeight: false,
  prop_header: "Page header",
  prop_navigation: "Dashboard / Overview",
  prop_content: "Main page content goes here.",
  prop_aside: "Related information",
  prop_footer: "Page footer"
});
document.querySelector<HTMLElement>("#app")!.append(page.getElement());
```

### With navigation and aside (`page_navigation_aside`)

یک `PageHeader` بارگذاری‌شده را در slot هدر قرار می‌دهد و عرض aside را مشخص می‌کند.

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const [createPage, createHeader] = await Promise.all([
  Framework.UI.Category.UI.Pages.Page.load(),
  Framework.UI.Category.UI.Pages.Header.PageHeader.load()
]);
const header = createHeader({prop_pageTitle: "Workspace", prop_hasIconBack: false});
const page = createPage({
  prop_isFullHeight: false,
  prop_header: header,
  prop_navigation: "Overview · Activity · Members",
  prop_content: "The main column uses the remaining space.",
  prop_aside: "Related information",
  prop_asideWidth: "280px",
  prop_footer: "Workspace footer"
});
document.querySelector<HTMLElement>("#app")!.append(page.getElement());
```

### Content only (`page_content_only`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const createPage = await Framework.UI.Category.UI.Pages.Page.load();
const page = createPage({
  prop_isFullHeight: false,
  prop_content: "Only the main content region is populated."
});
document.querySelector<HTMLElement>("#app")!.append(page.getElement());
```

### CoreEvent setting (`page_core_event_setting`)

این مثال ثبت‌شده با `CoreEvent` درخواست بازکردن پنل تنظیمات را به workflow صفحه می‌فرستد. lazy facade مصرف‌کننده در حال حاضر CoreEvent و API ساخت workflow را صادر نمی‌کند؛ بنابراین نمونهٔ اجرایی آن با API عمومی فعلی قابل بازنویسی نیست. `prop_setting` محتوای پنل را تعیین می‌کند، اما به‌تنهایی پنل را باز نمی‌کند.

### Workflow composition (`page_workflow_composition`)

این مثال ثبت‌شده، workflow بین `Page`، `Layout` و دو `Input` را به هم متصل می‌کند و به جست‌وجوی node و ارسال CoreEvent وابسته است. این APIها در lazy facade فعلی منتشر نشده‌اند؛ بنابراین مثال فقط از صفحهٔ مثال‌های داخلی فریم‌ورک قابل اجراست.

## نکته‌های runtime

- محتوای `prop_setting` به‌تنهایی پنل تنظیمات را باز نمی‌کند؛ بازکردن آن در مثال‌های داخلی از workflow صفحه انجام می‌شود.
- برای slotها از رشته، `HTMLElement` یا نمونه‌ای که از factory lazy ساخته شده استفاده کنید؛ مسیرهای داخلی `src/...` API مصرف‌کننده نیستند.

## منابع

- [راهنمای lazy framework](../../README.md#lazy-loading) · [Component discovery برای MCP](../../../mcp/component-discovery.md)
