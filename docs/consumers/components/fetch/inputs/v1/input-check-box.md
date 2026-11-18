# Input Check Box (`componentInputCheckBox`)

یک گزینهٔ انتخابی برای فرم‌ها نمایش می‌دهد و مقدار انتخاب‌شده را از طریق callback در اختیار برنامه می‌گذارد.

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| Component ID | `component_input_check_box` |
| نام | `componentInputCheckBox` |
| نسخهٔ تعریف | `v1.0.0` |
| Slug | `input-check-box` |
| ورودی lazy | `component-manager/lazy/framework` |
| مسیر فعلی در facade | `Framework.UI.Category.UI.Fetch.Inputs.V1.InputCheckBox` |
| روش بارگذاری | `load()` |

```json
{
  "componentId": "component_input_check_box",
  "name": "componentInputCheckBox",
  "version": "v1.0.0",
  "slug": "input-check-box",
  "consumerEntryPoint": "component-manager/lazy/framework",
  "consumerAccessPath": "Framework.UI.Category.UI.Fetch.Inputs.V1.InputCheckBox",
  "loadMethod": "load",
  "methods": ["CLICK"]
}
```

## دسته‌بندی

**Fetch Components → Inputs → V1**  
شناسه‌ها: `fetch → inputs → v1`.

## استفادهٔ پایه با lazy loading

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountTermsCheckbox() {
  const createCheckbox = await Framework.UI.Category.UI.Fetch.Inputs.V1.InputCheckBox.load();
  const checkbox = createCheckbox({
    prop_name: "termsAccepted",
    prop_value: false,
    prop_title: "Accept the terms",
    prop_labelShow: true,
    prop_labelTitle: "I agree to the terms of service"
  }, {
    CLICK: (_event, _dataArgs, componentArgs) => {
      console.log("Checkbox value:", componentArgs?.VALUE);
    }
  });

  document.querySelector<HTMLElement>("#app")!.append(checkbox.getElement());
}

void mountTermsCheckbox();
```

## رویدادها

| Method | زمان اجرا | دادهٔ callback |
|---|---|---|
| `CLICK` | با کلیک روی checkbox | `componentArgs.VALUE` مقدار فعلی و `componentArgs.IS_DISABLE` وضعیت غیرفعال بودن را می‌دهد. |

## Propهای پرکاربرد

| Prop | نوع | پیش‌فرض | رفتار |
|---|---|---:|---|
| `prop_name` | `string` | `""` | نام فیلد در فرم. |
| `prop_value` | `any` | `false` | مقدار شروع و وضعیت انتخاب‌شده. |
| `prop_isDisable` | `boolean` | `false` | گزینه را غیرفعال می‌کند. |
| `prop_title` | `string` | `""` | عنوان داخلی گزینه. |
| `prop_labelShow` | `boolean` | `true` | نمایش بخش label را کنترل می‌کند. |
| `prop_labelTitle` | `string \| null` | `null` | متن label. |
| `prop_labelTooltipDescription` | `string \| null` | `null` | توضیح tooltip مربوط به label. |
| `prop_icon` | تعریف آیکون یا `null` | `null` | آیکون کنار عنوان؛ برای آیکون از lazy icon API استفاده کنید. |
| `prop_titleShow` | `boolean` | `true` | نمایش متن عنوان گزینه. |
| `prop_listRules` | `ValidatorRule[]` | `[]` | قانون‌های اعتبارسنجی؛ این بسته فعلاً loader عمومی lazy برای سازنده‌های validator منتشر نمی‌کند. |

برای رنگ، اندازه و جزئیات آیکون حالت‌های selected، unselected و disabled، propهای `prop_borderIcon...` و `prop_titleColor_...` در facade تایپ شده‌اند؛ مقدارهای پیش‌فرض این رنگ‌ها از theme سیستم می‌آیند.

## به‌روزرسانی پس از ساخت

```ts
checkbox.set("prop_value", true);
checkbox.set("prop_isDisable", true);
```

## مثال‌های ثبت‌شده

### Default (`input_check_box_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountInputCheckBoxDefault() {
  const createCheckbox = await Framework.UI.Category.UI.Fetch.Inputs.V1.InputCheckBox.load();
  const checkbox = createCheckbox({
    classList: ["col-12", "border", "p-2"],
    prop_value: true,
    prop_title: "Item CheckBox",
    prop_labelShow: true,
    prop_labelTitle: "Input checkBox",
    prop_labelTooltipDescription: "this is for checkBox"
  }, {
    CLICK: (_event, dataArgs, componentArgs) => console.log("checkbox", dataArgs, componentArgs)
  });

  document.querySelector<HTMLElement>("#app")!.append(checkbox.getElement());
}

void mountInputCheckBoxDefault();
```

## منابع مصرف‌کننده

- [راهنمای lazy framework](../../../../README.md#lazy-loading)
- [راهنمای lazy icons](../../../../README.md#lazy-loading)
- [راهنمای component discovery برای MCP](../../../../../mcp/component-discovery.md)
