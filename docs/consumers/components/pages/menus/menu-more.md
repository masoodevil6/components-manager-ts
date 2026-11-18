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
