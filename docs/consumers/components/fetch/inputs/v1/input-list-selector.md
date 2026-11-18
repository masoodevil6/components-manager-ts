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
