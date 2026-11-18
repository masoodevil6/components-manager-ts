# Input Size (`componentInputSize`)

ورودی عددی با کنترل‌های افزایش و کاهش مقدار ارائه می‌دهد. مقدار آغازین، حداقل و حداکثر و آیکون ورودی قابل تنظیم‌اند.

## خلاصهٔ مصرف‌کننده

| Component ID | Slug | مسیر lazy |
|---|---|---|
| `component_input_size` | `input-size` | `Framework.UI.Category.UI.Fetch.Inputs.V1.InputSize` |

**Fetch Components → Inputs → V1** (`fetch → inputs → v1`)، نسخهٔ `v1.0.0`.

```json
{"componentId":"component_input_size","name":"componentInputSize","version":"v1.0.0","slug":"input-size","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Fetch.Inputs.V1.InputSize","loadMethod":"load","methods":["INPUT_CHANGE","INPUT_FOCUS","INPUT_BLUR"]}
```

## دسته‌بندی

**Fetch Components → Inputs → V1**
شناسه‌ها: `fetch → inputs → v1`.

## استفاده

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountQuantity() {
  const [createSize, icon] = await Promise.all([
    Framework.UI.Category.UI.Fetch.Inputs.V1.InputSize.load(),
    Framework.Icons.CalcPlus.load()
  ]);
  const quantity = createSize({prop_name: "quantity", prop_labelTitle: "Quantity", prop_value: 3, prop_min: 0, prop_max: 10, prop_icon: icon}, {
    INPUT_CHANGE: (_event, _dataArgs, args) => console.log("Quantity:", args?.VALUE)
  });
  document.querySelector<HTMLElement>("#app")!.append(quantity.getElement());
}

void mountQuantity();
```

## Propهای پرکاربرد

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_name` | `string \| null` | `null` | نام فیلد. |
| `prop_value` | `number \| null` | `null` | مقدار عددی فعلی. |
| `prop_isDisable` | `boolean` | `false` | غیرفعال‌سازی کنترل. |
| `prop_min` | `number \| null` | `null` | حد پایین. |
| `prop_max` | `number \| null` | `null` | حد بالا. |
| `prop_buttonsWidth` | `number` | `45` | عرض دکمه‌های کم/زیاد. |
| `prop_icon` | icon definition یا `null` | `null` | آیکون کنار مقدار. |
| `prop_iconIncrement` / `prop_iconDecrement` | icon definition | آیکون‌های محاسبهٔ داخلی | آیکون‌های دکمه‌های افزایش و کاهش. |
| `prop_hasRules` | `boolean` | `false` | فعال‌کردن validation. |
| `prop_listRules` | `ValidatorRule[]` | `[]` | قواعد validation؛ lazy validator API منتشر نشده است. |

## مثال‌های ثبت‌شده

### Default (`input_size_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createSize = await Framework.UI.Category.UI.Fetch.Inputs.V1.InputSize.load();
const quantity = createSize({prop_labelTitle: "Quantity", prop_value: 3});
document.querySelector<HTMLElement>("#app")!.append(quantity.getElement());
```

### With bounds (`input_size_with_bounds`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createSize = await Framework.UI.Category.UI.Fetch.Inputs.V1.InputSize.load();
const quantity = createSize({prop_labelTitle: "Quantity", prop_value: 2, prop_min: 0, prop_max: 10});
document.querySelector<HTMLElement>("#app")!.append(quantity.getElement());
```

### With icon (`input_size_with_icon`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const [createSize, icon] = await Promise.all([Framework.UI.Category.UI.Fetch.Inputs.V1.InputSize.load(), Framework.Icons.CalcPlus.load()]);
const quantity = createSize({prop_labelTitle: "Quantity", prop_value: 3, prop_icon: icon});
document.querySelector<HTMLElement>("#app")!.append(quantity.getElement());
```

### With validation (`input_size_with_validation`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createSize = await Framework.UI.Category.UI.Fetch.Inputs.V1.InputSize.load();
const quantity = createSize({prop_labelTitle: "Quantity", prop_value: 2, prop_hasRules: true});
document.querySelector<HTMLElement>("#app")!.append(quantity.getElement());
```

مثال داخلی قاعدهٔ `NumLength` را اضافه می‌کند. برای اجرای همان قاعده باید ValidatorRule سازگار را از برنامهٔ مصرف‌کننده فراهم کنید؛ package فعلی آن را در facade lazy export نکرده است.

## منابع

- [Lazy framework](../../../../README.md#lazy-loading) · [Lazy icons](../../../../README.md#lazy-loading) · [Component discovery](../../../../../mcp/component-discovery.md)
