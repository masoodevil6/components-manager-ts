# Input List Selector (`componentInputListSelector`)

یک پنل انتخاب ستون‌ها را از طریق آیکون باز می‌کند. مصرف‌کننده می‌تواند ترتیب‌پذیری، ستون‌های انتخاب‌شده، نمایش خلاصهٔ انتخاب و callbackهای تأیید یا لغو را کنترل کند.

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| Component ID | `component_input_list_selector` |
| نام | `componentInputListSelector` |
| نسخهٔ تعریف | `v1.0.0` |
| Slug | `input-list-selector` |
| ورودی lazy | `component-manager/lazy/framework` |
| مسیر فعلی در facade | `Framework.UI.Category.UI.Fetch.Inputs.V1.InputListSelector` |
| روش بارگذاری | `load()` |

```json
{
  "componentId": "component_input_list_selector",
  "name": "componentInputListSelector",
  "version": "v1.0.0",
  "slug": "input-list-selector",
  "consumerEntryPoint": "component-manager/lazy/framework",
  "consumerAccessPath": "Framework.UI.Category.UI.Fetch.Inputs.V1.InputListSelector",
  "loadMethod": "load",
  "methods": ["CLICK_ICON", "CLICK_ACCEPT", "CLICK_REJECT", "CALLBACK_COL_SELECTOR", "DELETE_SELECTED_ITEM"]
}
```

## دسته‌بندی

**Fetch Components → Inputs → V1** (`fetch → inputs → v1`).

## استفادهٔ پایه با lazy loading

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountColumnSelector() {
  const [createSelector, selectorIcon] = await Promise.all([
    Framework.UI.Category.UI.Fetch.Inputs.V1.InputListSelector.load(),
    Framework.Icons.InputSelectColumn.load()
  ]);
  const selector = createSelector({
    prop_labelShow: true,
    prop_labelTitle: "Visible columns",
    prop_columns: [
      {id: "name", title: "Name", selected: true},
      {id: "email", title: "Email", selected: true},
      {id: "status", title: "Status", selected: false}
    ],
    prop_icon: selectorIcon,
    prop_draggable: true,
    prop_showListSelected: true
  }, {
    CLICK_ACCEPT: (_event, _dataArgs, args) => console.log("Accepted columns", args?.COLUMNS),
    CLICK_REJECT: () => console.log("Selection cancelled")
  });

  document.querySelector<HTMLElement>("#app")!.append(selector.getElement());
}

void mountColumnSelector();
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
| `CLICK_ICON` | کلیک آیکون | پس از کلیک روی آیکون عملیاتی فراخوانی می‌شود. | — | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `CLICK_ACCEPT` | تأیید انتخاب | پس از تأیید انتخاب فراخوانی می‌شود. | `componentArgs.COLUMNS (ستون‌ها)` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `CLICK_REJECT` | رد انتخاب | پس از رد انتخاب فراخوانی می‌شود. | — | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `CALLBACK_COL_SELECTOR` | تأیید انتخاب ستون‌ها | پس از تأیید انتخاب ستون‌ها، نتیجهٔ انتخاب را اعلام می‌کند. | `componentArgs.ORDER`<br>`componentArgs.IS_COMPLETE` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `DELETE_SELECTED_ITEM` | حذف آیتم انتخاب‌شده | پس از حذف مورد انتخاب‌شده فراخوانی می‌شود. | `componentArgs.LIST`<br>`componentArgs.VALUE (مقدار فعلی)` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |

## Callbackها

| Method | زمان اجرا | اطلاعات callback |
|---|---|---|
| `CLICK_ICON` | کلیک روی آیکون بازکننده | رویداد کلیک. |
| `CLICK_ACCEPT` | تأیید انتخاب‌ها | `COLUMNS` شامل فهرست ستون‌ها و وضعیت آن‌هاست. |
| `CLICK_REJECT` | لغو پنل | رویداد لغو. |
| `CALLBACK_COL_SELECTOR` | نهایی‌شدن انتخاب/ترتیب ستون‌ها | `ORDER` و `IS_COMPLETE` از وضعیت ستون‌ها ساخته می‌شوند. |
| `DELETE_SELECTED_ITEM` | حذف یک ستون از خلاصهٔ انتخاب | `LIST` و `VALUE` وضعیت ستون‌ها را گزارش می‌کنند. |

## Propهای پرکاربرد

| Prop | نوع | پیش‌فرض | رفتار |
|---|---|---:|---|
| `prop_columns` | `{id: string; title: string; selected: boolean}[]` | `[]` | ستون‌هایی که کاربر انتخاب و مرتب می‌کند. |
| `prop_icon` | icon definition یا `null` | `null` | آیکون بازکننده. |
| `prop_labelShow` | `boolean` | `true` | نمایش label. |
| `prop_labelTitle` | `string \| null` | `null` | عنوان label. |
| `prop_showListSelected` | `boolean` | `true` | نمایش انتخاب‌های جاری. |
| `prop_draggable` | `boolean` | `true` | امکان drag برای تغییر ترتیب. |
| `prop_widthBody` | `string \| null` | `300px` | عرض پنل. |
| `prop_heightBody` | `string \| null` | `300px` | ارتفاع پنل. |
| `prop_heightItems` | `number` | `45` | ارتفاع هر ردیف بر حسب پیکسل. |
| `prop_titleAll` | `string` | `"Select All"` | عنوان گزینهٔ انتخاب همه. |

آیکون بازکننده در مرکز ناحیهٔ خود قرار می‌گیرد و ارتفاع ناحیهٔ انتخاب‌شده از توکن‌های اندازهٔ کتابخانه (`borderWidth + padding + height + padding + borderWidth`) محاسبه می‌شود؛ بنابراین با خالی‌بودن فهرست انتخاب‌شده نیز ارتفاع استاندارد حفظ می‌شود.

## مثال‌های ثبت‌شده

### Default (`input_list_selector_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountListSelectorDefault() {
  const [createSelector, icon] = await Promise.all([
    Framework.UI.Category.UI.Fetch.Inputs.V1.InputListSelector.load(),
    Framework.Icons.InputSelectColumn.load()
  ]);
  const selector = createSelector({
    prop_labelTitle: "Input List Selector",
    prop_labelTooltipDescription: "this is for [input-list-selector]",
    prop_labelShow: true,
    prop_showListSelected: true,
    prop_draggable: true,
    prop_widthBody: "350px",
    prop_heightBody: "300px",
    prop_heightItems: 45,
    prop_columns: [
      {id: "col1", title: "Column 1", selected: true},
      {id: "col2", title: "Column 2", selected: true},
      {id: "col3", title: "Column 3", selected: false},
      {id: "col4", title: "Column 4", selected: true},
      {id: "col5", title: "Column 5", selected: false}
    ],
    prop_icon: icon
  }, {
    CLICK_ICON: (_event, dataArgs, args) => console.log("Icon clicked", dataArgs, args),
    CLICK_ACCEPT: (_event, dataArgs, args) => console.log("Accept", dataArgs, args),
    CLICK_REJECT: () => console.log("Reject"),
    CALLBACK_COL_SELECTOR: (_event, dataArgs, args) => console.log("Selection finalized", dataArgs, args),
    DELETE_SELECTED_ITEM: (_event, dataArgs, args) => console.log("Selected item removed", dataArgs, args)
  });

  document.querySelector<HTMLElement>("#app")!.append(selector.getElement());
}

void mountListSelectorDefault();
```

### Icon only (`input_list_selector_icon_only`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountIconOnlySelector() {
  const [createSelector, icon] = await Promise.all([
    Framework.UI.Category.UI.Fetch.Inputs.V1.InputListSelector.load(),
    Framework.Icons.InputSelectColumn.load()
  ]);
  const selector = createSelector({
    classList: ["mt-2"],
    prop_labelShow: false,
    prop_showListSelected: false,
    prop_inputBackgroundColor: null,
    prop_columns: [
      {id: "col1", title: "Column 1", selected: true},
      {id: "col2", title: "Column 2", selected: true},
      {id: "col3", title: "Column 3", selected: false},
      {id: "col4", title: "Column 4", selected: true},
      {id: "col5", title: "Column 5", selected: false}
    ],
    prop_icon: icon
  });

  document.querySelector<HTMLElement>("#app")!.append(selector.getElement());
}

void mountIconOnlySelector();
```

## منابع

- [Lazy framework](../../../../README.md#lazy-loading)
- [Lazy icons](../../../../README.md#lazy-loading)
- [Component discovery برای MCP](../../../../../mcp/component-discovery.md)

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
| `prop_inputBackgroundColor` | رنگ پس‌زمینه ورودی | string \| null | رنگ پس‌زمینه بخش اصلی انتخاب‌گر |
| `prop_menuBackgroundColor` | رنگ پس‌زمینه منو | string \| null | رنگ پس‌زمینه منوی شناور |
| `prop_menuBorderColor` | رنگ حاشیه منو | string \| null | رنگ حاشیه منوی شناور |
| `prop_labelTooltipDescription` | متن توضیحات | string \| null | محتوای tooltip؛ مقدار null آن را مخفی می‌کند |
| `prop_backgroundColorIcon` | رنگ پس‌زمینه آیکون | string \| null | رنگ پس‌زمینه آیکون انتخاب‌گر |
| `prop_colorIcon` | رنگ آیکون | string \| null | رنگ آیکون انتخاب‌گر |

## لینک‌های مرتبط

این بخش مسیرهای قابل استفاده برای مطالعهٔ مستندات و دریافت metadata یا source نسخهٔ منتشرشده را نگه می‌دارد.

### مستندات مصرف‌کننده

- [راهنمای lazy framework](../../../../README.md#lazy-loading) — بارگذاری component و metadata مسیر.
- [فهرست کامپوننت‌ها](../../../README.md) — پیدا کردن راهنماهای مرتبط.
- [راهنمای component discovery برای MCP](../../../../../mcp/component-discovery.md) — قرارداد manifest و discovery.

### منابع MCP

- سند همین component: `component-manager://consumer-docs/consumer.components.fetch.inputs.v1.input-list-selector`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentInputListSelector/props` |
| `methods` | `component-manager://source/components/componentInputListSelector/methods` |
| `schemas` | `component-manager://source/components/componentInputListSelector/schemas` |
| `main` | `component-manager://source/components/componentInputListSelector/main` |
| `definition` | `component-manager://source/components/componentInputListSelector/definition` |
