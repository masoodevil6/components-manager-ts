# Input Select Option (`componentInputSelectOption`)

یک فهرست انتخابی با label اختیاری و دکمهٔ افزودن اختیاری می‌سازد. گزینه‌ها آرایه‌ای از `{id, name}` هستند و مقدار انتخابی از callback یا `prop_itemSelected` قابل‌دریافت است.

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| Component ID | `component_input_select_option` |
| نام | `componentInputSelectOption` |
| نسخهٔ تعریف | `v1.0.0` |
| Slug | `input-select-option` |
| ورودی lazy | `component-manager/lazy/framework` |
| مسیر فعلی در facade | `Framework.UI.Category.UI.Fetch.Inputs.V1.InputSelectOption` |
| روش بارگذاری | `load()` |

```json
{
  "componentId": "component_input_select_option",
  "name": "componentInputSelectOption",
  "version": "v1.0.0",
  "slug": "input-select-option",
  "consumerEntryPoint": "component-manager/lazy/framework",
  "consumerAccessPath": "Framework.UI.Category.UI.Fetch.Inputs.V1.InputSelectOption",
  "loadMethod": "load",
  "methods": ["SELECT_CHANGE", "CLICK_BUTTON"]
}
```

## دسته‌بندی

**Fetch Components → Inputs → V1**  
شناسه‌ها: `fetch → inputs → v1`.

## استفادهٔ پایه با lazy loading

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountCountrySelect() {
  const createSelect = await Framework.UI.Category.UI.Fetch.Inputs.V1.InputSelectOption.load();
  const select = createSelect({
    prop_name: "country",
    prop_itemSelected: 2,
    prop_options: [
      {id: 1, name: "Canada"},
      {id: 2, name: "Japan"},
      {id: 3, name: "Sweden"}
    ],
    prop_placeholder: "Choose a country",
    prop_labelShow: true,
    prop_labelTitle: "Country"
  }, {
    SELECT_CHANGE: (_event, _dataArgs, componentArgs) => {
      console.log("Selected id:", componentArgs?.VALUE);
    }
  });

  document.querySelector<HTMLElement>("#app")!.append(select.getElement());
}

void mountCountrySelect();
```

## رویدادها

| Method | زمان اجرا | دادهٔ callback |
|---|---|---|
| `SELECT_CHANGE` | انتخاب گزینه | `componentArgs.VALUE` شناسهٔ گزینهٔ انتخاب‌شده است. |
| `CLICK_BUTTON` | کلیک روی دکمهٔ افزودن، در صورت فعال بودن | مقدار انتخاب فعلی در `componentArgs.VALUE` قرار می‌گیرد. |

## Propهای پرکاربرد

| Prop | نوع | پیش‌فرض | رفتار |
|---|---|---:|---|
| `prop_name` | `string \| null` | `null` | نام فیلد. |
| `prop_itemSelected` | `string \| number \| null` | `null` | شناسهٔ گزینهٔ انتخاب‌شده. این مقدار می‌تواند reactive باشد. |
| `prop_options` | `{id: string \| number; name: string \| number}[]` | `[]` | گزینه‌هایی که در فهرست نشان داده می‌شوند؛ این مقدار می‌تواند reactive باشد. |
| `prop_placeholder` | `string \| null` | `null` | متن راهنمای فهرست. |
| `prop_isDisable` | `boolean` | `false` | انتخاب را غیرفعال می‌کند. |
| `prop_labelShow` | `boolean` | `true` | نمایش label را کنترل می‌کند. |
| `prop_labelTitle` | `string \| null` | `null` | متن label. |
| `prop_icon` | icon definition یا `null` | `null` | آیکون ابتدای فیلد. |
| `prop_btnAddStatus` | `boolean` | `false` | دکمهٔ افزودن را نمایش می‌دهد. |
| `prop_btnAddTitle` | `string` | `"add item"` | عنوان دکمهٔ افزودن. |
| `prop_btnAddWidth` | `number` | `120` | عرض دکمه بر حسب پیکسل. |
| `prop_inputClass` | `string[]` | `["form-control"]` | کلاس‌های کنترل انتخاب. |
| `prop_inputStyles` | `Record<string, string>` | `{}` | styleهای inline کنترل انتخاب. |

## به‌روزرسانی پس از ساخت

```ts
select.set("prop_itemSelected", 3);
select.set("prop_options", [
  {id: 3, name: "Sweden"},
  {id: 4, name: "Norway"}
]);
```

## مثال‌های ثبت‌شده

### Default (`input_select_option_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountSelectDefault() {
  const createSelect = await Framework.UI.Category.UI.Fetch.Inputs.V1.InputSelectOption.load();
  const select = createSelect({
    classList: ["col-md-6", "col-12"],
    prop_name: "input_select_option_example",
    prop_itemSelected: 2,
    prop_options: [{id: 1, name: "Option 1"}, {id: 2, name: "Option 2"}, {id: 3, name: "Option 3"}],
    prop_placeholder: "Choose an option",
    prop_labelShow: true,
    prop_labelTitle: "Choose an option"
  }, {
    SELECT_CHANGE: (_event, _dataArgs, componentArgs) => console.log("Selected option", componentArgs?.VALUE)
  });

  document.querySelector<HTMLElement>("#app")!.append(select.getElement());
}

void mountSelectDefault();
```

### With icon and button (`input_select_option_with_icon_and_button`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountSelectWithIconAndButton() {
  const [createSelect, searchIcon] = await Promise.all([
    Framework.UI.Category.UI.Fetch.Inputs.V1.InputSelectOption.load(),
    Framework.Icons.FileSearch.load()
  ]);
  const select = createSelect({
    classList: ["col-md-6", "col-12"],
    prop_name: "input_select_option_with_icon_and_button",
    prop_itemSelected: 2,
    prop_options: [{id: 1, name: "Option 1"}, {id: 2, name: "Option 2"}, {id: 3, name: "Option 3"}],
    prop_placeholder: "Choose an option",
    prop_labelShow: true,
    prop_labelTitle: "Icon and button",
    prop_icon: searchIcon,
    prop_btnAddStatus: true,
    prop_btnAddTitle: "Add"
  }, {
    SELECT_CHANGE: (_event, _dataArgs, componentArgs) => console.log("Selected option", componentArgs?.VALUE),
    CLICK_BUTTON: () => console.log("Add option clicked")
  });

  document.querySelector<HTMLElement>("#app")!.append(select.getElement());
}

void mountSelectWithIconAndButton();
```

### With icon (`input_select_option_with_icon`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountSelectWithIcon() {
  const [createSelect, searchIcon] = await Promise.all([
    Framework.UI.Category.UI.Fetch.Inputs.V1.InputSelectOption.load(),
    Framework.Icons.FileSearch.load()
  ]);
  const select = createSelect({
    classList: ["col-md-6", "col-12"],
    prop_name: "input_select_option_with_icon",
    prop_itemSelected: 2,
    prop_options: [{id: 1, name: "Option 1"}, {id: 2, name: "Option 2"}, {id: 3, name: "Option 3"}],
    prop_placeholder: "Choose an option",
    prop_labelShow: true,
    prop_labelTitle: "Icon only",
    prop_icon: searchIcon
  }, {
    SELECT_CHANGE: (_event, _dataArgs, componentArgs) => console.log("Selected option", componentArgs?.VALUE)
  });

  document.querySelector<HTMLElement>("#app")!.append(select.getElement());
}

void mountSelectWithIcon();
```

### With button (`input_select_option_with_button`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountSelectWithButton() {
  const createSelect = await Framework.UI.Category.UI.Fetch.Inputs.V1.InputSelectOption.load();
  const select = createSelect({
    classList: ["col-md-6", "col-12"],
    prop_name: "input_select_option_with_button",
    prop_itemSelected: 2,
    prop_options: [{id: 1, name: "Option 1"}, {id: 2, name: "Option 2"}, {id: 3, name: "Option 3"}],
    prop_placeholder: "Choose an option",
    prop_labelShow: true,
    prop_labelTitle: "Button only",
    prop_btnAddStatus: true,
    prop_btnAddTitle: "Add"
  }, {
    SELECT_CHANGE: (_event, _dataArgs, componentArgs) => console.log("Selected option", componentArgs?.VALUE),
    CLICK_BUTTON: () => console.log("Add option clicked")
  });

  document.querySelector<HTMLElement>("#app")!.append(select.getElement());
}

void mountSelectWithButton();
```

## منابع مصرف‌کننده

- [راهنمای lazy framework](../../../../README.md#lazy-loading)
- [راهنمای lazy icons](../../../../README.md#lazy-loading)
- [راهنمای component discovery برای MCP](../../../../../mcp/component-discovery.md)
