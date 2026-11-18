# Input (`componentInput`)

فیلد ورودی تک‌خطی با label، آیکون، دکمهٔ اختیاری و callbackهای تغییر، focus و blur. نمونه را از facade lazy بارگذاری کنید تا کد این کامپوننت هنگام نیاز دریافت شود.

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| Component ID | `component_input` |
| نام | `componentInput` |
| نسخهٔ تعریف | `v1.0.0` |
| Slug | `input` |
| ورودی lazy | `component-manager/lazy/framework` |
| مسیر فعلی در facade | `Framework.UI.Category.UI.Fetch.Inputs.V1.Input` |
| روش بارگذاری | `load()` |

```json
{
  "componentId": "component_input",
  "name": "componentInput",
  "version": "v1.0.0",
  "slug": "input",
  "consumerEntryPoint": "component-manager/lazy/framework",
  "consumerAccessPath": "Framework.UI.Category.UI.Fetch.Inputs.V1.Input",
  "loadMethod": "load",
  "methods": ["INPUT_CHANGE", "INPUT_FOCUS", "INPUT_BLUR", "CLICK_BUTTON"]
}
```

## دسته‌بندی

**Fetch Components → Inputs → V1**  
شناسه‌ها: `fetch → inputs → v1`.

## استفادهٔ پایه با lazy loading

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountEmailInput() {
  const [createInput, fileIcon] = await Promise.all([
    Framework.UI.Category.UI.Fetch.Inputs.V1.Input.load(),
    Framework.Icons.FileApplication.load()
  ]);
  const input = createInput({
    prop_name: "email",
    prop_value: "",
    prop_labelTitle: "Email",
    prop_type: "email",
    prop_placeholder: "name@example.com",
    prop_icon: fileIcon
  }, {
    INPUT_CHANGE: (_event, _dataArgs, componentArgs) => console.log("Email:", componentArgs?.VALUE),
    INPUT_FOCUS: () => console.log("Email field focused"),
    INPUT_BLUR: () => console.log("Email field blurred")
  });

  document.querySelector<HTMLElement>("#app")!.append(input.getElement());
}

void mountEmailInput();
```

## رویدادها

| Method | زمان اجرا | مقدار در `componentArgs` |
|---|---|---|
| `INPUT_CHANGE` | با تغییر متن | `VALUE` مقدار فعلی input را می‌دهد. |
| `INPUT_FOCUS` | هنگام focus | `VALUE` مقدار فعلی input را می‌دهد. |
| `INPUT_BLUR` | هنگام خروج از focus | `VALUE` مقدار فعلی input را می‌دهد. |
| `CLICK_BUTTON` | در صورت نمایش دکمه و کلیک روی آن | `VALUE` مقدار جاری input را می‌دهد. |

## Propهای پرکاربرد

| Prop | نوع | پیش‌فرض | رفتار |
|---|---|---:|---|
| `prop_name` | `string \| null` | `null` | نام فیلد. |
| `prop_value` | `string \| null` | `null` | مقدار اولیه و جاری فیلد. |
| `prop_isDisable` | `boolean` | `false` | ورودی را غیرفعال می‌کند. |
| `prop_title` | `string \| null` | `null` | متن کمکی/عنوان داخلی کامپوننت. |
| `prop_type` | نوع ورودی پشتیبانی‌شده | `string` | نوع HTML ورودی؛ مانند `email`, `number`, `password`, `search`, `tel`, `url`, `date` و `time`. |
| `prop_placeholder` | `string \| null` | `null` | متن راهنمای داخل فیلد. |
| `prop_icon` | icon definition یا `null` | `null` | آیکون کنار ورودی؛ با `Framework.Icons...load()` بارگذاری می‌شود. |
| `prop_btnAddStatus` | `boolean` | `false` | نمایش دکمهٔ کناری را فعال می‌کند. |
| `prop_btnAddTitle` | `string` | `"add item"` | عنوان دکمهٔ کناری. |
| `prop_btnAddWidth` | `number` | `120` | عرض دکمه بر حسب پیکسل. |
| `prop_hasRules` | `boolean` | `false` | نمایش/اجرای بخش اعتبارسنجی را فعال می‌کند. |
| `prop_listRules` | `ValidatorRule[]` | `[]` | قواعد اعتبارسنجی. در حال حاضر package ورودی lazy عمومی برای ساخت validatorها منتشر نمی‌کند. |

برای کنترل ظاهر از `prop_inputClass`, `prop_inputStyles`, `prop_inputBorderColor`, `prop_inputBorderColorFocus`, `prop_inputBorderWidth` و `prop_inputBorderRadius` استفاده کنید. کلاس‌ها و `styles` عمومی، wrapper کامپوننت را هدف می‌گیرند.

## به‌روزرسانی پس از ساخت

```ts
input.set("prop_value", "person@example.com");
input.set("prop_isDisable", true);
```

## مثال‌های ثبت‌شده

### Default (`input_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountInputDefault() {
  const [createInput, icon] = await Promise.all([
    Framework.UI.Category.UI.Fetch.Inputs.V1.Input.load(),
    Framework.Icons.FileApplication.load()
  ]);
  const input = createInput({
    prop_name: "email",
    prop_value: "",
    prop_labelTitle: "Email",
    prop_type: "email",
    prop_placeholder: "name@example.com",
    prop_icon: icon
  });

  document.querySelector<HTMLElement>("#app")!.append(input.getElement());
}

void mountInputDefault();
```

### With icon (`input_with_icon`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountInputWithIcon() {
  const [createInput, icon] = await Promise.all([
    Framework.UI.Category.UI.Fetch.Inputs.V1.Input.load(),
    Framework.Icons.FileSearch.load()
  ]);
  const input = createInput({
    prop_name: "search",
    prop_labelTitle: "Search",
    prop_placeholder: "Search...",
    prop_icon: icon
  });

  document.querySelector<HTMLElement>("#app")!.append(input.getElement());
}

void mountInputWithIcon();
```

### With add button (`input_with_add_button`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountInputWithAddButton() {
  const createInput = await Framework.UI.Category.UI.Fetch.Inputs.V1.Input.load();
  const input = createInput({
    prop_name: "item",
    prop_labelTitle: "New item",
    prop_placeholder: "Item name",
    prop_btnAddStatus: true,
    prop_btnAddTitle: "Add"
  }, {
    CLICK_BUTTON: () => console.log("Add item clicked")
  });

  document.querySelector<HTMLElement>("#app")!.append(input.getElement());
}

void mountInputWithAddButton();
```

### With validation (`input_with_validation`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountInputWithValidationSlot() {
  const createInput = await Framework.UI.Category.UI.Fetch.Inputs.V1.Input.load();
  const input = createInput({
    prop_name: "email",
    prop_labelTitle: "Email",
    prop_title: "Email",
    prop_type: "email",
    prop_placeholder: "name@example.com",
    prop_hasRules: true
  });

  document.querySelector<HTMLElement>("#app")!.append(input.getElement());
}

void mountInputWithValidationSlot();
```

نمونهٔ داخلی `input_with_validation` از validator `NotEmpty` استفاده می‌کند. facade عمومی فعلی سازنده‌های validator را export نمی‌کند؛ بنابراین کد بالا بخش اعتبارسنجی را روشن می‌کند، اما برای اجرای قاعدهٔ واقعی باید validator سازگار را از برنامهٔ خود تأمین کنید. مستند این محدودیت را پنهان نمی‌کند.

## منابع مصرف‌کننده

- [راهنمای lazy framework](../../../../README.md#lazy-loading)
- [راهنمای lazy icons](../../../../README.md#lazy-loading)
- [راهنمای component discovery برای MCP](../../../../../mcp/component-discovery.md)
