# Menu More (`componentMenuMore`)

منوی چندسطحی برای گزینه‌ها و گروه‌های مرتبط است. هر گزینه می‌تواند عنوان، آیکون، action، وضعیت disabled یا فرزندهای تو‌در‌تو داشته باشد؛ انتخاب نهایی از callback `SELECT_ITEM` گزارش می‌شود.

## خلاصهٔ مصرف‌کننده

`component_menu_more` · slug: `menu-more` · نسخهٔ `v1.0.0`  
مسیر اصلی: `Framework.UI.Category.UI.Pages.Menus.MenuMore` · **Pages Components → Menus** (`pages → menus`). مسیر `Framework.UI.Category.UI.Menus.MenuMore` نیز alias عمومی است.

```json
{"componentId":"component_menu_more","name":"componentMenuMore","version":"v1.0.0","slug":"menu-more","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Pages.Menus.MenuMore","loadMethod":"load","methods":["SELECT_ITEM"]}
```

## دسته‌بندی

**Pages Components → Menus**
شناسه‌ها: `pages → menus`.

## استفادهٔ پایه

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const createMenu = await Framework.UI.Category.UI.Pages.Menus.MenuMore.load();
const menu = createMenu({
  prop_items: [{type: "group", id: "account", items: [
    {id: "profile", title: "Profile", action: "open-profile"},
    {id: "security", title: "Security", action: "open-security"}
  ]}]
}, {
  SELECT_ITEM: (_event, args) => console.log("Selected item:", args.ITEM)
});
document.querySelector<HTMLElement>("#app")!.append(menu.getElement());
```

## ساختار گزینه‌ها

- گزینه: `{id, title?, ariaLabel?, icon?, action?, openOn?, disabled?, separator?, children?}`.
- `openOn` می‌تواند `"click"` یا `"hover"` باشد؛ `children` گزینه‌های زیرمنو را می‌سازد.
- گروه: `{type: "group", id, items, border?}`. اگر `border` تعیین نشود، گروه قاب دارد.
- `SELECT_ITEM` با `{ITEM}` اجرا می‌شود. `action` در خود گزینه است و برنامهٔ مصرف‌کننده تصمیم می‌گیرد چه کاری انجام دهد.

## HELPER METHODS

این جدول متدهای اختصاصی‌ای را نشان می‌دهد که مصرف‌کننده مستقیماً روی نمونه فراخوانی می‌کند. متدهای عمومی مشترک مانند `get`, `set`, `getElement`, `getReactiveElement` و `dispose` در اینجا تکرار نمی‌شوند؛ callbackها در بخش EVENTS مستند شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| `containsTarget(target: EventTarget \| null)` | بررسی هدف منو | بررسی می‌کند هدف رویداد داخل منو یا یکی از popupهای شناخته‌شدهٔ آن باشد. | `target` | `boolean` |

## EVENTS

callbackها با امضای `(event, dataArgs, componentArgs)` اجرا می‌شوند. `dataArgs` دادهٔ رخداد و `componentArgs` مقادیر propهایی است که در تنظیم callback تعریف شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| `SELECT_ITEM` | انتخاب آیتم | هنگام انتخاب یک گزینهٔ فعال فراخوانی می‌شود. | `dataArgs.ITEM` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |

## زیرمنوی سفارشی

برای محتوایی که فقط فهرست گزینه‌ها نیست، از ورودی `type: "custom"` استفاده کنید. این ورودی مثل گزینهٔ معمولی عنوان، آیکون و روش بازشدن دارد؛ بدنه را تابع `render` می‌سازد و اندازهٔ آن با `width` و `height` مشخص می‌شود.

```ts
import {Framework} from "component-manager";
const {Reactive: CoreReactive} = Framework;

const menu = createMenu({prop_items: [{
  type: "custom",
  id: "account-panel",
  title: "Account",
  openOn: "click",
  width: "20rem",
  height: "14rem",
  scrollMode: "content", // پیش‌فرض: اسکرول را محتوای سفارشی مدیریت می‌کند.
  render: ({close}) => CoreReactive.App.section({
    className: ["d-flex", "flex-column", "gap-2", "p-3"],
    children: [
      CoreReactive.App.b({children: ["Account settings"]}),
      CoreReactive.App.input({attrs: {placeholder: "Display name"}, className: ["form-control"]}),
      CoreReactive.App.button({
        attrs: {type: "button", class: "btn btn-primary mt-auto"},
        children: ["Done"],
        on: {click: close}
      })
    ]
  })
}]});
```

تابع `render` هنگام ساخته‌شدن زیرمنو اجرا می‌شود و می‌تواند عنصر reactive، عنصر DOM، نمونهٔ کامپوننت، متن یا آرایه‌ای از آن‌ها را برگرداند. مقدار `scrollMode` مالک اسکرول را مشخص می‌کند: `"content"` (پیش‌فرض) محدودیت ارتفاع popup را نگه می‌دارد و اسکرول را به محتوای برگردانده‌شده واگذار می‌کند؛ `"menu"` اسکرول داخلی پنل منو را فعال می‌کند. برای ثابت نگه‌داشتن جست‌وجو و اسکرول‌دادن فقط فهرست، از `"content"` استفاده کنید و روی ظرف فهرست `overflow-y: auto` و `min-height: 0` بگذارید. callback شناسهٔ پایدار `id` و تابع `close()` را می‌گیرد. اکشن‌های محتوای سفارشی handler خودشان را دارند؛ `SELECT_ITEM` برای گزینه‌های عادی باقی می‌ماند.

مثال‌های ثبت‌شدهٔ `menu_more_custom_profile`، `menu_more_custom_search` و `menu_more_custom_scrollable` پنل خلاصه، پنل ورودی و پنل اسکرول‌پذیر را نشان می‌دهند. مثال اسکرول‌پذیر برای حفظ اسکرول داخلی پنل، `scrollMode: "menu"` را صریح تنظیم می‌کند.

## Props

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_items` | `MenuMoreEntry[]` | `[]` | گزینه‌ها و گروه‌های منو. |
| `prop_orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | جهت چیدمان منو. |
| `prop_isFullWidth` | `boolean` | `true` | در حالت عمودی منو را به عرض والد می‌رساند. |
| `prop_direction` | `"auto" \| "ltr" \| "rtl" \| "ttb" \| "btt"` | `"auto"` | جهت افقی یا عمودی؛ مقدار `auto` از جهت صفحه استفاده می‌کند. |
| `prop_directionRtl` | `boolean \| null` | `null` | override جهت RTL؛ در `null` جهت از تنظیم برنامه خوانده می‌شود. |
| `prop_menuBackgroundColor` | `string` | رنگ primary درجهٔ ۱ | پس‌زمینهٔ قاب منو. |
| `prop_itemBackgroundColorHover` | `string` | رنگ primary درجهٔ ۴ | پس‌زمینهٔ گزینه در hover. |
| `prop_menuIconColor` | `string` | رنگ shan درجهٔ ۱ | رنگ آیکون‌ها. |
| `prop_menuIconSecondaryColor` | `string \| null` | `null` | رنگ ثانویهٔ آیکون‌ها. |
| `prop_menuBorderRadius` / `prop_menuBorderWidth` | preset اندازه | `null` | `null` | شعاع گوشه و ضخامت قاب. |
| `prop_menuBorder` | `boolean` | `false` | نمایش border قاب. |

## مثال‌های ثبت‌شده

### Default (`menu_more_default`)

نمونهٔ گروه‌بندی‌شده با گزینهٔ disabled و چند سطح زیرمنو.

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const createMenu = await Framework.UI.Category.UI.Pages.Menus.MenuMore.load();
const menu = createMenu({prop_items: [
  {type: "group", id: "file-actions", items: [
    {id: "copy", title: "Copy", openOn: "hover", children: [
      {id: "copy-name", title: "Copy name", action: "copyName"},
      {id: "copy-path", title: "Copy path", action: "copyPath"},
      {id: "copy-format", title: "Copy with format", children: [
        {id: "copy-plain", title: "Plain text", action: "copyPlain"},
        {id: "copy-rich", title: "Rich text", children: [
          {id: "copy-html", title: "HTML", action: "copyHtml"},
          {id: "copy-markdown", title: "Markdown", action: "copyMarkdown"}
        ]}
      ]},
      {id: "copy-link", title: "Copy link", action: "copyLink", disabled: true}
    ]},
    {id: "edit", title: "Edit", action: "edit"},
    {id: "print", title: "Print", action: "print"}
  ]},
  {type: "group", id: "export-actions", items: [
    {id: "export", title: "Export", children: [
      {id: "json", title: "Export as JSON", children: [
        {id: "compact", title: "Compact JSON", action: "exportCompact"},
        {id: "pretty", title: "Pretty JSON", action: "exportPretty"}
      ]},
      {id: "csv", title: "Export as CSV", action: "exportCsv"}
    ]},
    {id: "delete", title: "Delete", action: "delete"}
  ]}
]}, {
  SELECT_ITEM: (_event, args) => console.log("Selected:", args.ITEM.action)
});
document.querySelector<HTMLElement>("#app")!.append(menu.getElement());
```

### Vertical (`menu_more_vertical`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const createMenu = await Framework.UI.Category.UI.Pages.Menus.MenuMore.load();
const menu = createMenu({
  prop_orientation: "vertical",
  prop_items: [
    {type: "group", id: "sharing", items: [
      {id: "share", title: "Share", children: [
        {id: "link", title: "Copy link", children: [
          {id: "short-link", title: "Short link", action: "copyShortLink"},
          {id: "format", title: "Link format", children: [
            {id: "markdown", title: "Markdown", action: "copyMarkdown"},
            {id: "html", title: "HTML", action: "copyHtml"}
          ]}
        ]},
        {id: "email", title: "Email", action: "email"}
      ]}
    ]},
    {type: "group", id: "file-actions", items: [
      {id: "rename", title: "Rename", action: "rename"},
      {id: "archive", title: "Archive", action: "archive"}
    ]}
  ]
}, {
  SELECT_ITEM: (_event, args) => console.log("Selected:", args.ITEM.id)
});
document.querySelector<HTMLElement>("#app")!.append(menu.getElement());
```

### Opposite direction (`menu_more_opposite_direction`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const createMenu = await Framework.UI.Category.UI.Pages.Menus.MenuMore.load();
const menu = createMenu({
  prop_orientation: "vertical",
  prop_directionRtl: true,
  prop_items: [{type: "group", id: "workspace", items: [
    {id: "workspace-menu", title: "Workspace", children: [
      {id: "settings", title: "Settings", children: [
        {id: "profile", title: "Profile", action: "profile"},
        {id: "preferences", title: "Preferences", action: "preferences"}
      ]},
      {id: "members", title: "Members", action: "members"}
    ]},
    {id: "help", title: "Help", action: "help"}
  ]}]
}, {
  SELECT_ITEM: (_event, args) => console.log("Selected:", args.ITEM.action)
});
document.querySelector<HTMLElement>("#app")!.append(menu.getElement());
```

## منابع

- [راهنمای lazy framework](../../../README.md#lazy-loading) · [راهنمای lazy icons](../../../README.md#lazy-loading) · [Component discovery برای MCP](../../../../mcp/component-discovery.md)

## Propهای تکمیلی

این جدول propهای مصرف‌کننده‌ای را فهرست می‌کند که در توضیحات و مثال‌های قبلی این راهنما نیامده‌اند.

| Prop | عنوان | نوع | توضیح |
|---|---|---|---|
| `selector` | سلکتور | string \| null | سلکتور عنصر هدف برای جای‌گذاری کامپوننت |
| `append` | افزودن به عنصر هدف | boolean | اگر فعال باشد، کامپوننت به عنصر هدف اضافه می‌شود؛ در غیر این صورت محتوای عنصر هدف را جایگزین می‌کند. |
| `classList` | کلاس‌های کامپوننت | string[] | فهرست کلاس‌های CSS اعمال‌شده روی عنصر اصلی کامپوننت. |
| `styles` | استایل‌های کامپوننت | Record<string, any> | استایل‌های CSS اعمال‌شده روی عنصر اصلی کامپوننت. |
| `prop_show` | نمایش | boolean | وضعیت نمایش یا مخفی‌بودن کامپوننت. |
| `prop_structureClass` | کلاس‌های ساختار | string[] | فهرست کلاس‌های CSS اعمال‌شده روی لایهٔ ساختاری کامپوننت. |
| `prop_structureStyles` | استایل‌های ساختار | Record<string, any> | استایل‌های CSS اعمال‌شده روی لایهٔ ساختاری کامپوننت. |
| `prop_workflowChildName` | نام فرزند workflow | string \| null | نام پایدار این نمونه در workflow والد؛ در slot نام‌دار می‌تواند از نام slot گرفته شود. |

## لینک‌های مرتبط

این بخش مسیرهای قابل استفاده برای مطالعهٔ مستندات و دریافت metadata یا source نسخهٔ منتشرشده را نگه می‌دارد.

### مستندات مصرف‌کننده

- [راهنمای lazy framework](../../../README.md#lazy-loading) — بارگذاری component و metadata مسیر.
- [فهرست کامپوننت‌ها](../../README.md) — پیدا کردن راهنماهای مرتبط.
- [راهنمای component discovery برای MCP](../../../../mcp/component-discovery.md) — قرارداد manifest و discovery.

### منابع MCP

- سند همین component: `component-manager://consumer-docs/consumer.components.pages.menus.menu-more`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentMenuMore/props` |
| `methods` | `component-manager://source/components/componentMenuMore/methods` |
| `schemas` | `component-manager://source/components/componentMenuMore/schemas` |
| `main` | `component-manager://source/components/componentMenuMore/main` |
| `definition` | `component-manager://source/components/componentMenuMore/definition` |
