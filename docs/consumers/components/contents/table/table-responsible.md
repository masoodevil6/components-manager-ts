# Table Responsible (`componentTableResponsible`)

جدول را با توجه به عرض viewport به‌صورت جدول یا کارت رندر می‌کند. در حالت `auto` آستانهٔ پیش‌فرض 768 پیکسل است؛ می‌توانید آن را با `prop_mobileBreakpoint` عوض کنید یا نمایش را روی یکی از دو حالت ثابت بگذارید.

## خلاصهٔ مصرف‌کننده

`component_table_responsible` · slug: `table-responsible` · نسخهٔ `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Contents.TableResponsible` · **Content Components → Table** (`contents → table`).

```json
{"componentId":"component_table_responsible","name":"componentTableResponsible","version":"v1.0.0","slug":"table-responsible","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Contents.TableResponsible","loadMethod":"load","methods":["CLICK_ROW_OPTION","CALLBACK_COL_SELECTOR","CHANGE_VIEW_MODE"]}
```

## دسته‌بندی

**Content Components → Table**
شناسه‌ها: `contents → table`.

## استفادهٔ پایه

برای نمایش کارت‌ها، ستون‌هایی را که باید در کارت بیایند با `inCards: true` مشخص کنید. ستون‌هایی با `inCards: false` فقط در نمای جدول باقی می‌مانند.

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const table = await Framework.UI.Category.UI.Contents.TableResponsible.load({
  prop_viewMode: "auto",
  prop_mobileBreakpoint: 768,
  prop_header: [
    {id: "name", content: "Name", inCards: true},
    {id: "email", content: "Email", inCards: true},
    {id: "status", content: "Status", inCards: false}
  ],
  prop_order: ["name", "email", "status"],
  prop_data: [
    {id: "u-101", name: "Ava Johnson", email: "ava@example.com", status: "Active"}
  ],
  prop_rowKey: "id"
});

document.querySelector<HTMLElement>("#app")!.append(table.getElement());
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
| `CLICK_ROW_OPTION` | انتخاب عملیات ردیف | پس از کلیک عملیات، داده رکورد و مقدار فیلد مربوط را ارسال می‌کند | `dataArgs.rowIndex`<br>`dataArgs.row`<br>`dataArgs.option`<br>`dataArgs.value` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `CALLBACK_COL_SELECTOR` | تأیید انتخاب ستون‌ها | پس از تأیید انتخاب ستون‌ها اجرا می‌شود | `dataArgs.order`<br>`dataArgs.isComplete` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `CHANGE_VIEW_MODE` | تغییر حالت نمایش | هنگام تغییر واقعی بین جدول و کارت اجرا می‌شود | `dataArgs.viewMode` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |

## رویدادها و Propها

| رویداد | دادهٔ callback |
|---|---|
| `CLICK_ROW_OPTION` | `{rowIndex, row, option, value}`؛ `value` از کلید `valueKey` گزینه در ردیف پیدا می‌شود. |
| `CALLBACK_COL_SELECTOR` | `{order: string[], isComplete: boolean}`. |
| `CHANGE_VIEW_MODE` | `{viewMode: "table" \| "cards"}` هنگام تغییر نمای فعال. |

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_viewMode` | `"auto" \| "table" \| "cards"` | `"auto"` | انتخاب خودکار، فقط جدول یا فقط کارت. |
| `prop_mobileBreakpoint` | `number \| null` | `null` (768px) | حداقل عرضی که در آن نمای جدول انتخاب می‌شود. |
| `prop_header` | `{id, content?, icon?, inCards?}[]` | `[]` | تعریف ستون‌ها؛ `inCards` مشخص می‌کند ستون در کارت بیاید یا نه. |
| `prop_order`, `prop_data` | `string[]`, ردیف‌های داده | `[]`, `[]` | ترتیب ستون‌ها و داده‌های جدول. |
| `prop_rowKey` | `string \| null` | `null` | کلید یکتای هر ردیف، برای نمونه `id`. |
| `prop_rowOptions` | گزینه‌های ردیف | `[]` | اکشن‌ها با شکل `{id,title,action,valueKey,icon?}`. |
| `prop_marginAfterHoverRow` | `boolean` | `false` | اگر `true` باشد، هنگام hover ردیف برای گزینه‌ها بعد از محتوای آخرین سلول فضا رزرو می‌شود؛ مقدار پیش‌فرض برای جلوگیری از تغییر عرض سلول‌ها خاموش است. |
| `prop_doColSelector` | `boolean` | `true` | فعال‌بودن انتخاب/مرتب‌سازی ستون‌ها در نمای جدول. |
| `prop_formClass`, `prop_formStyles` | کلاس و style | `[]`, `{}` | استایل container. |
| `prop_size` | اندازهٔ استاندارد | `M` | اندازهٔ جدول و کارت‌ها. |
| `prop_headerBackgroundColor`, `prop_headerColor`, `prop_bodyBackgroundColor`, `prop_bodyColor` | `string` | رنگ‌های theme | رنگ header و body در نمای جدول. |
| `prop_bodyHoverBackgroundColor`, `prop_bodyHoverColor` | `string` | رنگ‌های theme | رنگ ردیف هنگام hover. |
| `prop_columnSelectorBackgroundColor`, `prop_columnSelectorColor` | `string \| null` | رنگ‌های theme | رنگ‌های selector ستون. |
| `prop_cardIconColor`, `prop_headerIconSize` | `string`, `number` | رنگ primary، `20` | رنگ آیکون کارت و اندازهٔ آیکون header. |

سلول انتخاب‌گر ستون در هدر از توکن‌های `prop_size` برای عرض و ارتفاع استفاده می‌کند. رنگ `prop_columnSelectorBackgroundColor` روی ورودی انتخاب‌گر اعمال می‌شود تا گوشه‌های گرد `ComponentBorder` آن قابل مشاهده بمانند.

## مثال‌های ثبت‌شده

### Default (`table_responsible_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const [createTable, emailIcon] = await Promise.all([
  Framework.UI.Category.UI.Contents.TableResponsible.load(),
  Framework.Icons.UserEmail1.load()
]);
const header = [
  {id: "name", content: "Name", inCards: true},
  {id: "email", content: "Email", icon: emailIcon, inCards: true},
  {id: "role", content: "Role", inCards: true},
  {id: "status", content: "Status", inCards: false}
];
const data = [
  {id: "u-101", name: "Ava Johnson", email: "ava@example.com", role: "Administrator", status: "Active"},
  {id: "u-102", name: "Noah Williams", email: "noah@example.com", role: "Editor", status: "Invited"},
  {id: "u-103", name: "Mia Chen", email: "mia@example.com", role: "Viewer", status: "Active"}
];
const table = createTable({prop_header: header, prop_order: ["name", "email", "role", "status"], prop_data: data, prop_rowKey: "id", prop_doColSelector: true}, {
  CLICK_ROW_OPTION: (_event, args) => console.log("[TableResponsible] row action", args)
});
document.querySelector<HTMLElement>("#app")!.append(table.getElement());
```

### Responsive (`table_responsible_responsive`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const [createTable, emailIcon] = await Promise.all([
  Framework.UI.Category.UI.Contents.TableResponsible.load(),
  Framework.Icons.UserEmail1.load()
]);
const table = createTable({
  prop_header: [
    {id: "name", content: "Name", inCards: true},
    {id: "email", content: "Email", icon: emailIcon, inCards: true},
    {id: "department", content: "Department", inCards: true},
    {id: "lastSeen", content: "Last seen", inCards: false}
  ],
  prop_order: ["name", "email", "department", "lastSeen"],
  prop_data: [
    {id: "emp-01", name: "Sam Rivera", email: "sam@example.com", department: "Design", lastSeen: "Today"},
    {id: "emp-02", name: "Ivy Patel", email: "ivy@example.com", department: "Engineering", lastSeen: "Yesterday"}
  ],
  prop_rowKey: "id"
});
document.querySelector<HTMLElement>("#app")!.append(table.getElement());
```

### Row options (`table_responsible_row_options`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const [createTable, editIcon, emailIcon] = await Promise.all([
  Framework.UI.Category.UI.Contents.TableResponsible.load(),
  Framework.Icons.FilesEdit.load(),
  Framework.Icons.UserEmail1.load()
]);
const table = createTable({
  prop_viewMode: "auto",
  prop_header: [
    {id: "name", content: "Customer", inCards: true},
    {id: "email", content: "Email", icon: emailIcon, inCards: true},
    {id: "accountId", content: "Account ID", inCards: true}
  ],
  prop_order: ["name", "email", "accountId"],
  prop_data: [
    {id: "c-18", name: "Alex Morgan", email: "alex@example.com", accountId: "AC-018"},
    {id: "c-24", name: "Riley Brooks", email: "riley@example.com", accountId: "AC-024"}
  ],
  prop_rowKey: "id",
  prop_rowOptions: [
    {id: "open", title: "Open account", action: "open-account", valueKey: "accountId", icon: editIcon},
    {id: "email", title: "Send email", action: "send-email", valueKey: "email", icon: emailIcon}
  ]
}, {
  CLICK_ROW_OPTION: (_event, args) => console.log("[TableResponsible] action/value", args.option.action, args.value, args.row)
});
document.querySelector<HTMLElement>("#app")!.append(table.getElement());
```

### Table only (`table_responsible_table_only`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const table = await Framework.UI.Category.UI.Contents.TableResponsible.load({
  prop_viewMode: "table",
  prop_header: [
    {id: "code", content: "Code"},
    {id: "product", content: "Product"},
    {id: "stock", content: "Stock"}
  ],
  prop_order: ["code", "product", "stock"],
  prop_data: [
    {code: "P-104", product: "Desk lamp", stock: 18},
    {code: "P-205", product: "Notebook", stock: 42}
  ],
  prop_doColSelector: true
});
document.querySelector<HTMLElement>("#app")!.append(table.getElement());
```

### Cards only (`table_responsible_cards_only`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const [createTable, emailIcon, editIcon] = await Promise.all([
  Framework.UI.Category.UI.Contents.TableResponsible.load(),
  Framework.Icons.UserEmail1.load(),
  Framework.Icons.FilesEdit.load()
]);
const table = createTable({
  prop_viewMode: "cards",
  prop_header: [
    {id: "name", content: "Contact", inCards: true},
    {id: "email", content: "Email", icon: emailIcon, inCards: true},
    {id: "visits", content: "Visits", inCards: true}
  ],
  prop_order: ["name", "email", "visits"],
  prop_data: [
    {id: 51, name: "Taylor Reed", email: "taylor@example.com", visits: 8},
    {id: 52, name: "Jordan Kim", email: "jordan@example.com", visits: 3}
  ],
  prop_rowKey: "id",
  prop_rowOptions: [
    {id: "open", title: "Open contact", action: "open-contact", valueKey: "id", icon: editIcon},
    {id: "email", title: "Send email", action: "send-email", valueKey: "email", icon: emailIcon}
  ]
}, {
  CLICK_ROW_OPTION: (_event, args) => console.log("[TableResponsible] action/value", args.option.action, args.value, args.row)
});
document.querySelector<HTMLElement>("#app")!.append(table.getElement());
```

## منابع

- [Lazy framework](../../../README.md#lazy-loading) · [Lazy icons](../../../README.md#lazy-loading) · [Component discovery](../../../../mcp/component-discovery.md)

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

- سند همین component: `component-manager://consumer-docs/consumer.components.contents.table.table-responsible`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentTableResponsible/props` |
| `methods` | `component-manager://source/components/componentTableResponsible/methods` |
| `schemas` | `component-manager://source/components/componentTableResponsible/schemas` |
| `main` | `component-manager://source/components/componentTableResponsible/main` |
| `definition` | `component-manager://source/components/componentTableResponsible/definition` |
