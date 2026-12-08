# Card Row Info (`componentCardRowInfo`)

کارت اطلاعات را به شکل ردیف‌های عنوان/محتوا می‌سازد و می‌تواند منوی گزینه‌ها را روی کارت نمایش دهد.

## خلاصهٔ مصرف‌کننده

`component_card_row_info` · slug: `card-row-info` · نسخهٔ `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Contents.CardRowInfo` · دسته‌بندی: **Content Components → Cards** (`contents → cards`).

```json
{"componentId":"component_card_row_info","name":"componentCardRowInfo","version":"v1.0.0","slug":"card-row-info","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Contents.CardRowInfo","loadMethod":"load","methods":["SELECT_OPTION"]}
```

## دسته‌بندی

**Content Components → Cards**
شناسه‌ها: `contents → cards`.

## Propها و رویداد

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_rows` | `{id; title?; icon?; iconColor?; iconSize?; content?}[]` | `[]` | ردیف‌های کارت. |
| `prop_titleWidth` | `string` | `"120px"` | عرض ستون عنوان. |
| `prop_options` | `MenuMoreEntry[]` | `[]` | گزینه‌های منو. |
| `prop_optionsOpacity` | `number` | `45` | opacity اولیهٔ منو. |
| `prop_menuBackgroundColor` | `string` | رنگ primary grade 1 | پس‌زمینهٔ منو. |
| `prop_borderClass` | `string[]` | `border rounded shadow-sm` | کلاس قاب کارت. |

`SELECT_OPTION` گزینهٔ انتخاب‌شده را در `dataArgs.ITEM` می‌دهد. آیکون‌های row و menu را با lazy icon API بارگذاری کنید.

## مثال‌های ثبت‌شده

### Default (`card_row_info_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const [createCard, file, email, account] = await Promise.all([
  Framework.UI.Category.UI.Contents.CardRowInfo.load(), Framework.Icons.FileApplication.load(),
  Framework.Icons.UserEmail1.load(), Framework.Icons.UserAccount.load()
]);
const card = createCard({classList: ["col-12", "col-md-6"], prop_rows: [
  {id: "summary", title: "Summary", icon: file, content: "A simple content card without an action menu."},
  {id: "email", title: "Email", icon: email, content: "hello@example.com"},
  {id: "profile", title: "Profile", icon: account, content: "Profile details are ready to review."}
]});
document.querySelector<HTMLElement>("#app")!.append(card.getElement());
```

### Custom content (`card_row_info_custom_content`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const [createCard, email, account] = await Promise.all([Framework.UI.Category.UI.Contents.CardRowInfo.load(), Framework.Icons.UserEmail1.load(), Framework.Icons.UserAccount.load()]);
const card = createCard({classList: ["col-12", "col-md-6"], prop_rows: [
  {id: "email", title: "Email", icon: email, content: "hello@example.com"},
  {id: "profile", title: "Profile", icon: account, content: "Profile details are ready to review."}
]});
document.querySelector<HTMLElement>("#app")!.append(card.getElement());
```

### With options (`card_row_info_with_options`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const [createCard, note, email, account, edit, copy] = await Promise.all([
  Framework.UI.Category.UI.Contents.CardRowInfo.load(), Framework.Icons.SymbolExclumationSquare.load(),
  Framework.Icons.UserEmail1.load(), Framework.Icons.UserAccount.load(),
  Framework.Icons.FilesEdit.load(), Framework.Icons.FileCopy.load()
]);
const card = createCard({classList: ["col-12", "col-md-6"], prop_rows: [
  {id: "description", title: "Description", icon: note, content: "Options are provided by the menu."},
  {id: "email", title: "Email", icon: email, content: "hello@example.com"},
  {id: "profile", title: "Profile", icon: account, content: "Profile details are ready to review."}
], prop_options: [
  {id: "edit", title: "Edit", icon: edit, action: "edit"},
  {id: "copy", title: "Copy", icon: copy, action: "copy"},
  {id: "more", title: "More", children: [{id: "details", title: "View details", action: "details"}]}
]}, {SELECT_OPTION: (_event, dataArgs) => console.log("Card option", dataArgs.ITEM)});
document.querySelector<HTMLElement>("#app")!.append(card.getElement());
```

## منابع

- [Lazy framework](../../../README.md#lazy-loading) · [Lazy icons](../../../README.md#lazy-loading) · [Component discovery](../../../../mcp/component-discovery.md)

## HELPER METHODS

این جدول متدهای اختصاصی‌ای را نشان می‌دهد که مصرف‌کننده مستقیماً روی نمونه فراخوانی می‌کند. متدهای عمومی مشترک مانند `get`, `set`, `getElement`, `getReactiveElement` و `dispose` در اینجا تکرار نمی‌شوند؛ callbackها در بخش EVENTS مستند شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| — | بدون متد کمکی اختصاصی | این کامپوننت متد helper اختصاصی برای فراخوانی مستقیم ندارد. | — | — |

## EVENTS

callbackها با امضای `(event, dataArgs, componentArgs)` اجرا می‌شوند. `dataArgs` دادهٔ رخداد و `componentArgs` مقادیر propهایی است که در تنظیم callback تعریف شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| `SELECT_OPTION` | انتخاب گزینه | پس از انتخاب آیتم منوی عملیاتی فراخوانی می‌شود | `dataArgs.ITEM` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |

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
| `prop_borderStyles` | استایل‌های حاشیه | Record<string, string> | استایل‌های اعمال‌شده به حاشیهٔ کارت |
| `prop_itemBackgroundColorHover` | پس‌زمینهٔ گزینه هنگام هاور | string | رنگ پس‌زمینهٔ آیتم منو هنگام هاور |

## لینک‌های مرتبط

این بخش مسیرهای قابل استفاده برای مطالعهٔ مستندات و دریافت metadata یا source نسخهٔ منتشرشده را نگه می‌دارد.

### مستندات مصرف‌کننده

- [راهنمای lazy framework](../../../README.md#lazy-loading) — بارگذاری component و metadata مسیر.
- [فهرست کامپوننت‌ها](../../README.md) — پیدا کردن راهنماهای مرتبط.
- [راهنمای component discovery برای MCP](../../../../mcp/component-discovery.md) — قرارداد manifest و discovery.

### منابع MCP

- سند همین component: `component-manager://consumer-docs/consumer.components.contents.cards.card-row-info`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentCardRowInfo/props` |
| `methods` | `component-manager://source/components/componentCardRowInfo/methods` |
| `schemas` | `component-manager://source/components/componentCardRowInfo/schemas` |
| `main` | `component-manager://source/components/componentCardRowInfo/main` |
| `definition` | `component-manager://source/components/componentCardRowInfo/definition` |
