# Table (`componentTable`)

جدولی از ستون‌های تعریف‌شده در `prop_header` و ردیف‌های object در `prop_data` می‌سازد. مقدار هر سلول با شناسهٔ ستون متناظر در دادهٔ ردیف پیدا می‌شود.

## خلاصهٔ مصرف‌کننده

`component_table` · slug: `table` · نسخهٔ `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Contents.Table` · **Content Components → Table** (`contents → table`).

```json
{"componentId":"component_table","name":"componentTable","version":"v1.0.0","slug":"table","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Contents.Table","loadMethod":"load","methods":["SELECT_COL","CLICK_OPTION_CARD","CALLBACK_COL_SELECTOR"]}
```

## دسته‌بندی

**Content Components → Table**
شناسه‌ها: `contents → table`.

## استفادهٔ پایه

`prop_order` ترتیب ستون‌ها را تعیین می‌کند. برای برنامه‌ای که انتخاب یا مرتب‌سازی ستون‌ها را لازم ندارد، `prop_hasColSelector: false` بگذارید تا selector و وابستگی‌های آن بارگذاری نشوند.

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const table = await Framework.UI.Category.UI.Contents.Table.load({
  prop_header: [
    {id: "name", content: "Name"},
    {id: "role", content: "Role"}
  ],
  prop_order: ["name", "role"],
  prop_data: [
    {name: "Ava Johnson", role: "Administrator"},
    {name: "Noah Williams", role: "Editor"}
  ],
  prop_hasColSelector: false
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
| `SELECT_COL` | انتخاب ستون | کالبک هنگام انتخاب ستون | `dataArgs.key`<br>`dataArgs.colIndex`<br>`dataArgs.rowIndex`<br>`dataArgs.value` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `CLICK_OPTION_CARD` | انتخاب عملیات کارت | کالبک هنگام کلیک روی گزینه ردیف | `dataArgs.optionName`<br>`dataArgs.optionId`<br>`dataArgs.rowIndex`<br>`dataArgs.row`<br>`dataArgs.option`<br>`dataArgs.value` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `CALLBACK_COL_SELECTOR` | تأیید انتخاب ستون‌ها | کالبک پس از نهایی‌سازی انتخاب و ترتیب ستون‌ها | `dataArgs.order`<br>`dataArgs.isComplete` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |

## رویدادها و Propها

| رویداد | دادهٔ callback |
|---|---|
| `SELECT_COL` | `{key, colIndex, rowIndex, value}` برای سلول انتخاب‌شده. |
| `CLICK_OPTION_CARD` | گزینهٔ انتخاب‌شده؛ در گزینه‌های ردیفی شامل `optionName`, `optionId`, `rowIndex`, `row`, `option`, `value` است. |
| `CALLBACK_COL_SELECTOR` | `{order: string[], isComplete: boolean}` پس از تغییر ترتیب/انتخاب ستون‌ها. |

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_header` | `{id, content?, icon?, width?}[]` | `[]` | ستون‌ها؛ `id` کلید داده و ترتیب است. |
| `prop_order` | `string[]` | `[]` | ترتیب شناسه‌های ستون. |
| `prop_data` | ردیف‌های object | `[]` | ردیف‌ها؛ کلید هر مقدار با `header.id` یکی باشد. مقدار سلول می‌تواند رشته، عدد، `null` یا `{content}` باشد. |
| `prop_hasColNumber` | `boolean` | `true` | نمایش شمارهٔ ردیف. |
| `prop_hasColSelector`, `prop_doColSelector` | `boolean` | `true` | نمایش selector ستون و امکان تعامل با آن. |
| `prop_rowOptions` | آرایهٔ گزینه‌های ردیف | `[]` | اکشن‌های هر ردیف؛ گزینهٔ ساختاریافته شامل `id`, `title`, `action`, `valueKey` و آیکون اختیاری است. |
| `prop_size` | اندازهٔ استاندارد | `M` | اندازهٔ اجزای جدول. |
| `prop_tableClass`, `prop_tableStyles` | `string[]`, `Record<string,string>` | `["table"]`, `{}` | کلاس و style جدول. |
| `prop_tableBordered`, `prop_tableStriped`, `prop_tableHover`, `prop_tableBorderless` | `boolean` | `false` | گزینه‌های ظاهری جدول. |
| `prop_tableHeadClass`, `prop_tableHeadStyles`, `prop_tableItemHeadClass`, `prop_tableItemHeadStyles` | کلاس/استایل | خالی | ظاهر header و سلول‌های header. |
| `prop_tableBodyClass`, `prop_tableBodyStyles`, `prop_tableItemBodyClass`, `prop_tableItemBodyStyles`, `prop_tableItemBodyHoverStyles` | کلاس/استایل | خالی | ظاهر body، سلول‌ها و حالت hover. |
| `prop_headerIconSize`, `prop_headerIconColor` | `number`, `string` | `20`, رنگ primary | اندازه و رنگ آیکون header. |
| `prop_backgroundColorIconColumnSelector`, `prop_colorIconColumnSelector` | `string \| null` | `null` | رنگ‌های selector ستون. |
| `prop_valueType`, `prop_valueRow`, `prop_valueCol` | نوع انتخاب، `number \| null` | `NONE`, `null`, `null` | وضعیت انتخاب جاری ردیف/ستون. |
| `prop_valueRow_backgroundColor`, `prop_valueCol_backgroundColor`, `prop_valueCol_textColor` | `string` | `""` | رنگ‌های انتخاب جاری. |
| `prop_rowOptionsColor`, `prop_rowOptionsItemColor` | `string` | `""` | رنگ منوی اکشن‌های ردیف. |

## مثال‌های ثبت‌شده

### Default (`table_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const table = await Framework.UI.Category.UI.Contents.Table.load({
  prop_header: [
    {id: "col1", content: "Column 1"},
    {id: "col2", content: "Column 2"},
    {id: "col3", content: "Column 3"}
  ],
  prop_order: ["col1", "col2", "col3"],
  prop_data: [
    {col1: "R1C1", col2: "R1C2", col3: "R1C3"},
    {col1: "R2C1", col2: "R2C2", col3: "R2C3"}
  ],
  prop_hasColNumber: true,
  prop_hasColSelector: true,
  prop_doColSelector: true
}, {
  SELECT_COL: (_event, dataArgs, componentArgs) => console.log("[TableExample] col selected", dataArgs, componentArgs),
  CLICK_OPTION_CARD: (_event, dataArgs, componentArgs) => console.log("[TableExample] option clicked", dataArgs, componentArgs),
  CALLBACK_COL_SELECTOR: (_event, dataArgs, componentArgs) => console.log("[TableExample] col selector callback", dataArgs, componentArgs)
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

- سند همین component: `component-manager://consumer-docs/consumer.components.contents.table.table`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentTable/props` |
| `methods` | `component-manager://source/components/componentTable/methods` |
| `schemas` | `component-manager://source/components/componentTable/schemas` |
| `main` | `component-manager://source/components/componentTable/main` |
| `definition` | `component-manager://source/components/componentTable/definition` |
