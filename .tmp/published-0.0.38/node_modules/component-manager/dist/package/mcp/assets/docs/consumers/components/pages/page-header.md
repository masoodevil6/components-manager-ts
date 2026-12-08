# Page Header (`componentPageHeader`)

هدر صفحه را با عنوان، مسیر navigation، دکمهٔ بازگشت و منوی گزینه‌ها می‌سازد. برای بازگشت، انتخاب مسیر و انتخاب گزینه callbackهای جداگانه دارد.

## خلاصهٔ مصرف‌کننده

`component_page_header` · slug: `page-header` · نسخهٔ `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Pages.Header.PageHeader` · **Pages Components → Header** (`pages → header`).

```json
{"componentId":"component_page_header","name":"componentPageHeader","version":"v1.0.0","slug":"page-header","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Pages.Header.PageHeader","loadMethod":"load","methods":["BACK","SELECT_NAV_ITEM","SELECT_OPTION"]}
```

## دسته‌بندی

**Pages Components → Header**
شناسه‌ها: `pages → header`.

## استفادهٔ پایه

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const createHeader = await Framework.UI.Category.UI.Pages.Header.PageHeader.load();
const header = createHeader({
  prop_pageTitle: "Dashboard",
  prop_pageNav: [{name: "overview", title: "Overview"}]
}, {
  BACK: () => history.back(),
  SELECT_NAV_ITEM: (_event, args) => console.log("Navigation selected:", args.NAME)
});
document.querySelector<HTMLElement>("#app")!.append(header.getElement());
```

## HELPER METHODS

این جدول متدهای اختصاصی‌ای را نشان می‌دهد که مصرف‌کننده مستقیماً روی نمونه فراخوانی می‌کند. متدهای عمومی مشترک مانند `get`, `set`, `getElement`, `getReactiveElement` و `dispose` در اینجا تکرار نمی‌شوند؛ callbackها در بخش EVENTS مستند شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| — | بدون متد کمکی اختصاصی | این کامپوننت متد helper اختصاصی برای فراخوانی مستقیم ندارد. | — | — |

## EVENTS

callbackها با امضای `(event, dataArgs, componentArgs)` اجرا می‌شوند. `dataArgs` دادهٔ رخداد و `componentArgs` مقادیر propهایی است که در تنظیم callback تعریف شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| `BACK` | بازگشت | پس از فعال‌سازی فرمان بازگشت فراخوانی می‌شود. | — | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `SELECT_NAV_ITEM` | انتخاب ناوبری | پس از انتخاب یک مورد ناوبری فراخوانی می‌شود. | `dataArgs.NAME`<br>`dataArgs.ITEM` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `SELECT_OPTION` | انتخاب گزینه | پس از انتخاب یکی از گزینه‌ها فراخوانی می‌شود. | `dataArgs.NAME`<br>`dataArgs.ITEM` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |

## Props

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_pageTitle` | `string` | `""` | عنوان هدر. |
| `prop_pageNav` | `{name, title}[]` | `[]` | مسیر navigation و عنوان نمایشی هر مورد. |
| `prop_optionsList` | `MenuMoreEntry[]` | `[]` | گزینه‌ها، گروه‌ها و زیرمنوهای هدر. |
| `prop_hasIconBack` | `boolean` | `true` | نمایش کنترل بازگشت. |
| `prop_size` | preset اندازه | `null` | `null` | اندازه از تنظیم اندازهٔ سراسری خوانده می‌شود. |
| `prop_backgroundForm` | `string` | رنگ primary درجهٔ ۱ | پس‌زمینهٔ فرم هدر. |
| `prop_formClass` / `prop_formStyles` | `string[]` / `Record<string, any>` | `[]` / `{}` | کلاس و style فرم هدر. |
| `prop_colorIcon_primary` / `prop_colorIcon_secondary` | `string` | رنگ shan درجهٔ ۱ / primary درجهٔ ۳ | رنگ‌های آیکون بازگشت. |
| `prop_colorNav` / `prop_backgroundColorNav` | `string` | primary درجهٔ ۱ / shan درجهٔ ۱ | رنگ متن و پس‌زمینهٔ navigation. |
| `prop_colorHeader` | `string` | رنگ shan درجهٔ ۱ | رنگ متن هدر. |
| `prop_hasBtnBack` / `prop_hasDivider` | `boolean \| null` | `null` | overrideهای سازگاری برای دکمهٔ بازگشت و جداکننده؛ در `null` از `prop_hasIconBack` پیروی می‌کنند. |
| `prop_widthTitle` | `string \| null` | `null` | عرض عنوان؛ پیش‌فرض runtime برابر `60%` است. |
| `prop_hideNavigationBelow` | `number \| null` | `null` | breakpoint پنهان‌کردن navigation؛ پیش‌فرض runtime برابر `768` است. |
| `prop_backgroundColorRoot` | `string \| null` | `null` | override پس‌زمینهٔ root؛ در `null` از `prop_backgroundForm` استفاده می‌شود. |
| `prop_backIconPrimaryColor` / `prop_backIconSecondaryColor` | `string \| null` | `null` | override رنگ آیکون بازگشت. |
| `prop_menuItems` | `MenuMoreEntry[] \| null` | `null` | فهرست منوی جدید؛ اگر مقدار داشته باشد بر `prop_optionsList` مقدم است. |
| `prop_menuOrientation` | `"horizontal" \| "vertical"` | `"horizontal"` | جهت منوی گزینه‌ها. |
| `prop_menuDirection` | `"auto" \| "ltr" \| "rtl" \| "ttb" \| "btt"` | `"auto"` | جهت چیدمان و حرکت منو. |
| `prop_menuBackgroundColor` / `prop_menuItemBackgroundColorHover` | `string \| null` | `null` | پس‌زمینهٔ منو و hover؛ `null` از مقادیر پیش‌فرض هدر استفاده می‌کند. |
| `prop_menuIconColor` / `prop_menuIconSecondaryColor` | `string \| null` | `null` | رنگ‌های آیکون منو؛ `null` از رنگ آیکون هدر استفاده می‌کند. |
| `prop_menuBorderRadius` / `prop_menuBorderWidth` | preset اندازه | `null` | `null` | شعاع و ضخامت border منو. |
| `prop_menuBorder` | `boolean` | `false` | فعال‌کردن border منو. |

## Callbackها

| Callback | زمان اجرا | داده |
|---|---|---|
| `BACK` | کلیک روی بازگشت | بدون دادهٔ اضافی. |
| `SELECT_NAV_ITEM` | انتخاب مسیر | `{NAME: string, ITEM: {name, title}}`. |
| `SELECT_OPTION` | انتخاب گزینه | `{NAME: string, ITEM: MenuMoreItem}`. |

## مثال‌های ثبت‌شده

### Default (`page_header_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const [createHeader, reloadIcon, settingsIcon] = await Promise.all([
  Framework.UI.Category.UI.Pages.Header.PageHeader.load(),
  Framework.Icons.FileReload.load(),
  Framework.Icons.FileSetting.load()
]);
const header = createHeader({
  prop_pageTitle: "Dashboard",
  prop_optionsList: [
    {id: "refresh", title: "Refresh", icon: reloadIcon, action: "refresh"},
    {id: "settings", title: "Settings", icon: settingsIcon, action: "settings"}
  ]
}, {
  BACK: () => console.log("Back"),
  SELECT_OPTION: (_event, args) => console.log("Option:", args.NAME)
});
document.querySelector<HTMLElement>("#app")!.append(header.getElement());
```

### Navigation (`page_header_navigation`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const createHeader = await Framework.UI.Category.UI.Pages.Header.PageHeader.load();
const header = createHeader({
  prop_pageTitle: "Project settings",
  prop_pageNav: [
    {name: "overview", title: "Overview"},
    {name: "members", title: "Members"},
    {name: "activity", title: "Activity"}
  ],
  prop_optionsList: [{id: "help", title: "Help", action: "help"}]
}, {
  SELECT_NAV_ITEM: (_event, args) => console.log("Navigation:", args.NAME)
});
document.querySelector<HTMLElement>("#app")!.append(header.getElement());
```

### Options (`page_header_options`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const [createHeader, fileIcon, deleteIcon] = await Promise.all([
  Framework.UI.Category.UI.Pages.Header.PageHeader.load(),
  Framework.Icons.FileApplication.load(),
  Framework.Icons.FilesDelete.load()
]);
const header = createHeader({
  prop_pageTitle: "Documents",
  prop_optionsList: [
    {type: "group", id: "file-actions", items: [
      {id: "copy", title: "Copy", icon: fileIcon, children: [
        {id: "copy-name", title: "Copy name", action: "copyName"},
        {id: "copy-link", title: "Copy link", action: "copyLink"}
      ]},
      {id: "download", title: "Download", icon: fileIcon, action: "download"}
    ]},
    {id: "delete", title: "Delete", icon: deleteIcon, action: "delete", disabled: true}
  ]
}, {
  SELECT_OPTION: (_event, args) => console.log("Selected:", args.NAME, args.ITEM)
});
document.querySelector<HTMLElement>("#app")!.append(header.getElement());
```

### Without back (`page_header_without_back`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const createHeader = await Framework.UI.Category.UI.Pages.Header.PageHeader.load();
const header = createHeader({
  prop_pageTitle: "Reports",
  prop_pageNav: [{name: "daily", title: "Daily"}, {name: "monthly", title: "Monthly"}],
  prop_hasIconBack: false,
  prop_optionsList: []
});
document.querySelector<HTMLElement>("#app")!.append(header.getElement());
```

## منابع

- [راهنمای lazy framework](../../README.md#lazy-loading) · [راهنمای lazy icons](../../README.md#lazy-loading) · [Component discovery برای MCP](../../../mcp/component-discovery.md)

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

- [راهنمای lazy framework](../../README.md#lazy-loading) — بارگذاری component و metadata مسیر.
- [فهرست کامپوننت‌ها](../README.md) — پیدا کردن راهنماهای مرتبط.
- [راهنمای component discovery برای MCP](../../../mcp/component-discovery.md) — قرارداد manifest و discovery.

### منابع MCP

- سند همین component: `component-manager://consumer-docs/consumer.components.pages.page-header`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentPageHeader/props` |
| `methods` | `component-manager://source/components/componentPageHeader/methods` |
| `schemas` | `component-manager://source/components/componentPageHeader/schemas` |
| `main` | `component-manager://source/components/componentPageHeader/main` |
| `definition` | `component-manager://source/components/componentPageHeader/definition` |
