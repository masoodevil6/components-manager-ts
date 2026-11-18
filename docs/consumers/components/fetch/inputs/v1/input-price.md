# Input Price (`componentInputPrice`)

ورودی مبلغ همراه با نمایش محاسبه‌های جانبی، اطلاعات تکمیلی و دکمهٔ اختیاری می‌سازد.

## خلاصهٔ مصرف‌کننده

| Component ID | Slug | مسیر lazy |
|---|---|---|
| `component_input_price` | `input-price` | `Framework.UI.Category.UI.Fetch.Inputs.V1.InputPrice` |

مسیر دسته‌بندی: **Fetch Components → Inputs → V1** (`fetch → inputs → v1`). نسخهٔ تعریف `v1.0.0` است.

```json
{"componentId":"component_input_price","name":"componentInputPrice","version":"v1.0.0","slug":"input-price","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Fetch.Inputs.V1.InputPrice","loadMethod":"load","methods":["INPUT","FOCUS","BLUR","CLICK_BUTTON"]}
```

## دسته‌بندی

**Fetch Components → Inputs → V1**
شناسه‌ها: `fetch → inputs → v1`.

## استفادهٔ پایه

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountPrice() {
  const [createPrice, amountIcon] = await Promise.all([
    Framework.UI.Category.UI.Fetch.Inputs.V1.InputPrice.load(),
    Framework.Icons.PaymentAmount.load()
  ]);
  const price = createPrice({prop_name: "price", prop_labelTitle: "Price", prop_value: "1250", prop_icon: amountIcon}, {
    INPUT: (_event, _dataArgs, args) => console.log("Price:", args?.VALUE),
    CLICK_BUTTON: (_event, _dataArgs, args) => console.log("Add price:", args?.VALUE)
  });
  document.querySelector<HTMLElement>("#app")!.append(price.getElement());
}

void mountPrice();
```

## Propهای مهم

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_value` | `string \| number \| null` | `null` | مبلغ؛ مقدار reactive نیز پشتیبانی می‌شود. |
| `prop_calculator` | `{name; title; coefficient; extension}[] \| null` | `null` | ردیف محاسبه؛ coefficient در محاسبهٔ مقدار پایه ضرب می‌شود. |
| `prop_information` | فهرست اطلاعات یا `null` | `null` | اطلاعات کمکی کنار مبلغ. |
| `prop_calculatorColor` | `string \| null` | `null` | رنگ بخش محاسبات. |
| `prop_hasRules` | `boolean` | `true` | در این کامپوننت به‌صورت پیش‌فرض روشن است. |
| `prop_btnAddStatus` | `boolean` | `false` | نمایش دکمهٔ کناری. |
| `prop_btnAddTitle` | `string` | `"add item"` | عنوان دکمه. |
| `prop_labelTitle` | `string \| null` | `null` | عنوان label. |

## مثال‌های ثبت‌شده

### Default (`input_price_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const [createPrice, icon] = await Promise.all([Framework.UI.Category.UI.Fetch.Inputs.V1.InputPrice.load(), Framework.Icons.PaymentAmount.load()]);
const price = createPrice({prop_labelTitle: "Price", prop_name: "price", prop_value: "1250", prop_placeholder: "Enter amount", prop_icon: icon, prop_hasRules: true});
document.querySelector<HTMLElement>("#app")!.append(price.getElement());
```

این نمونهٔ داخلی علاوه بر propها از validator `NotEmpty` استفاده می‌کند. package فعلاً loader عمومی lazy برای validatorها منتشر نمی‌کند؛ در نتیجه snippet بالا بخش مربوط به مبلغ را می‌سازد، ولی قانون NotEmpty را اجرا نمی‌کند تا زمانی که مصرف‌کننده validator سازگار خود را فراهم کند.

### Calculator (`input_price_calculator`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createPrice = await Framework.UI.Category.UI.Fetch.Inputs.V1.InputPrice.load();
const price = createPrice({prop_labelTitle: "Price", prop_value: "1250", prop_calculator: [{name: "tax", title: "Tax (9%)", coefficient: 0.09, extension: "$"}, {name: "total", title: "Total", coefficient: 1.09, extension: "$"}]});
document.querySelector<HTMLElement>("#app")!.append(price.getElement());
```

### Add button (`input_price_add_button`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createPrice = await Framework.UI.Category.UI.Fetch.Inputs.V1.InputPrice.load();
const price = createPrice({prop_labelTitle: "Price", prop_value: "1250", prop_btnAddStatus: true, prop_btnAddTitle: "Add price"}, {
  CLICK_BUTTON: (_event, _dataArgs, args) => window.dispatchEvent(new CustomEvent("price-add", {detail: args?.VALUE}))
});
document.querySelector<HTMLElement>("#app")!.append(price.getElement());
```

## منابع

- [Lazy framework](../../../../README.md#lazy-loading) · [Lazy icons](../../../../README.md#lazy-loading) · [Component discovery](../../../../../mcp/component-discovery.md)
