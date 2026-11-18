# Input Radio Box (`componentInputRadioBox`)

چند گزینهٔ رادیویی را به‌صورت عمودی یا افقی نمایش می‌دهد و مقدار انتخاب‌شده را گزارش می‌کند. هر گزینه با `id`, `name` و در صورت نیاز `body` تعریف می‌شود.

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| Component ID | `component_input_radio_box` |
| نام | `componentInputRadioBox` |
| نسخهٔ تعریف | `v1.0.0` |
| Slug | `input-radio-box` |
| ورودی lazy | `component-manager/lazy/framework` |
| مسیر فعلی در facade | `Framework.UI.Category.UI.Fetch.Inputs.V1.InputRadioBox` |
| روش بارگذاری | `load()` |

```json
{
  "componentId": "component_input_radio_box",
  "name": "componentInputRadioBox",
  "version": "v1.0.0",
  "slug": "input-radio-box",
  "consumerEntryPoint": "component-manager/lazy/framework",
  "consumerAccessPath": "Framework.UI.Category.UI.Fetch.Inputs.V1.InputRadioBox",
  "loadMethod": "load",
  "methods": ["SELECT_ITEM"]
}
```

## دسته‌بندی

**Fetch Components → Inputs → V1** (`fetch → inputs → v1`).

## استفادهٔ پایه با lazy loading

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountPlanPicker() {
  const createRadio = await Framework.UI.Category.UI.Fetch.Inputs.V1.InputRadioBox.load();
  const radio = createRadio({
    prop_labelShow: true,
    prop_labelTitle: "Choose a plan",
    prop_options: [
      {id: "starter", name: "Starter", body: "For a personal project."},
      {id: "team", name: "Team", body: "For a small team."}
    ],
    prop_itemSelected: "starter",
    prop_direction: "vertical"
  }, {
    SELECT_ITEM: (_event, args) => console.log("Selected option:", args)
  });

  document.querySelector<HTMLElement>("#app")!.append(radio.getElement());
}

void mountPlanPicker();
```

## رویداد

`SELECT_ITEM` هنگام انتخاب گزینه اجرا می‌شود؛ آرگومان‌های component شامل مقدار انتخاب‌شده و وضعیت disable است.

## Propهای پرکاربرد

| Prop | نوع | پیش‌فرض | رفتار |
|---|---|---:|---|
| `prop_name` | `string \| null` | `null` | نام فیلد. |
| `prop_options` | `{id: string \| number; name: string; body?: any}[]` | `[]` | گزینه‌ها و محتوای اختیاری هر گزینه. |
| `prop_itemSelected` | `string \| number \| null` | `null` | شناسهٔ گزینهٔ انتخاب‌شده؛ مقدار reactive نیز پذیرفته می‌شود. |
| `prop_direction` | `"vertical" \| "horizontal"` | `"vertical"` | چینش گزینه‌ها. |
| `prop_firstCallback` | `boolean` | `false` | اجرای callback برای انتخاب آغازین را کنترل می‌کند. |
| `prop_isDisable` | `boolean` | `false` | گروه انتخاب را غیرفعال می‌کند. |
| `prop_labelShow` | `boolean` | `true` | نمایش label. |
| `prop_labelTitle` | `string \| null` | `null` | عنوان label. |
| `prop_listRules` | `ValidatorRule[]` | `[]` | قوانین اعتبارسنجی؛ سازندهٔ validator هنوز از lazy consumer API در دسترس نیست. |

## به‌روزرسانی

```ts
radio.set("prop_itemSelected", "team");
```

## مثال‌های ثبت‌شده

### Default (`input_radio_box_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountRadioDefault() {
  const createRadio = await Framework.UI.Category.UI.Fetch.Inputs.V1.InputRadioBox.load();
  const radio = createRadio({
    classList: ["col-12", "p-2"],
    prop_labelShow: true,
    prop_labelTitle: "Choose an option",
    prop_options: [
      {id: "basic", name: "Basic", body: "The basic option is selected."},
      {id: "advanced", name: "Advanced", body: "Advanced option details."},
      {id: "custom", name: "Custom"}
    ],
    prop_itemSelected: "basic",
    prop_direction: "vertical",
    prop_firstCallback: true
  }, {
    SELECT_ITEM: (_event, args) => console.log("radio option", args)
  });

  document.querySelector<HTMLElement>("#app")!.append(radio.getElement());
}

void mountRadioDefault();
```

### Horizontal (`input_radio_box_horizontal`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountHorizontalRadio() {
  const createRadio = await Framework.UI.Category.UI.Fetch.Inputs.V1.InputRadioBox.load();
  const radio = createRadio({
    classList: ["col-12", "p-2"],
    prop_options: [
      {id: "compact", name: "Compact", body: "Compact layout selected."},
      {id: "spacious", name: "Spacious", body: "Spacious layout selected."}
    ],
    prop_itemSelected: "compact",
    prop_direction: "horizontal"
  });

  document.querySelector<HTMLElement>("#app")!.append(radio.getElement());
}

void mountHorizontalRadio();
```

### Validation (`input_radio_box_validation`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountRadioValidationSlot() {
  const createRadio = await Framework.UI.Category.UI.Fetch.Inputs.V1.InputRadioBox.load();
  const radio = createRadio({
    classList: ["col-12", "p-2"],
    prop_labelShow: true,
    prop_labelTitle: "Plan",
    prop_title: "Plan selection",
    prop_options: [{id: "starter", name: "Starter"}, {id: "team", name: "Team"}],
    prop_msgRules: {Required: "Please choose a plan"},
    prop_isAbsoluteRule: false
  });

  document.querySelector<HTMLElement>("#app")!.append(radio.getElement());
}

void mountRadioValidationSlot();
```

مثال داخلی از validator `NotEmpty` استفاده می‌کند. facade فعلی validator را در اختیار مصرف‌کننده نمی‌گذارد؛ این کد تنظیم label و پیام را نشان می‌دهد، اما قانون اعتبارسنجی باید از برنامهٔ مصرف‌کننده تأمین شود.

## منابع

- [Lazy framework](../../../../README.md#lazy-loading)
- [Component discovery برای MCP](../../../../../mcp/component-discovery.md)
