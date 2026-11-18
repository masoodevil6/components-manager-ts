# Input Phone (`componentInputPhone`)

ورودی شماره تلفن با انتخاب کشور و شهر اختیاری. گزینه‌های کشور/شهر را برنامهٔ مصرف‌کننده به کامپوننت می‌دهد و callbackها مقدارها را همراه شماره گزارش می‌کنند.

## خلاصهٔ مصرف‌کننده

`component_input_phone` · slug: `input-phone` · نسخه: `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Fetch.Inputs.V1.InputPhone`  
دسته‌بندی: **Fetch Components → Inputs → V1** (`fetch → inputs → v1`).

```json
{"componentId":"component_input_phone","name":"componentInputPhone","version":"v1.0.0","slug":"input-phone","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Fetch.Inputs.V1.InputPhone","loadMethod":"load","methods":["SELECT_COUNTRY_CHANGE","SELECT_CITY_CHANGE","INPUT_CHANGE","INPUT_FOCUS","INPUT_BLUR"]}
```

## دسته‌بندی

**Fetch Components → Inputs → V1**
شناسه‌ها: `fetch → inputs → v1`.

## استفاده

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createPhone = await Framework.UI.Category.UI.Fetch.Inputs.V1.InputPhone.load();
const phone = createPhone({
  prop_name: "phone", prop_labelTitle: "Phone number", prop_placeholder: "Enter phone number...", prop_value: "2636617530",
  prop_countryValue: 1,
  prop_countryOptions: [{id: 1, name: "Iran", code: "+98"}, {id: 2, name: "USA", code: "+1"}],
  prop_cityValue: 101,
  prop_cityOptions: [{id: 101, name: "Tehran", code: "021", countryId: 1}, {id: 201, name: "New York", code: "212", countryId: 2}]
}, {
  INPUT_CHANGE: (_event, _dataArgs, args) => console.log("Phone value", args?.VALUE, args?.COUNTRY, args?.CITY),
  SELECT_COUNTRY_CHANGE: (_event, _dataArgs, args) => console.log("Country changed", args?.COUNTRY),
  SELECT_CITY_CHANGE: (_event, _dataArgs, args) => console.log("City changed", args?.CITY)
});
document.querySelector<HTMLElement>("#app")!.append(phone.getElement());
```

## Propهای اصلی

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_name` | `string \| null` | `null` | نام فیلد. |
| `prop_value` | `string \| null` | `""` | شمارهٔ جاری. |
| `prop_countryHas` / `prop_cityHas` | `boolean` | `true` | نمایش انتخاب‌گر کشور و شهر. |
| `prop_countryOptions` | `{id; name; code}[]` | `[]` | کشورها و پیش‌شماره‌ها. |
| `prop_cityOptions` | `{id; name; code; countryId}[]` | `[]` | شهرها و کد منطقه، متصل به کشور. |
| `prop_countryValue` / `prop_cityValue` | `string \| number \| null` | `1` / `101` | گزینه‌های فعال. |
| `prop_countryWidth` / `prop_cityWidth` | `number` | `80` | عرض انتخاب‌گرها. |
| `prop_isDisable` | `boolean` | `false` | غیرفعال‌سازی ورودی. |

## مثال‌های ثبت‌شده

### Default (`input_phone_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createPhone = await Framework.UI.Category.UI.Fetch.Inputs.V1.InputPhone.load();
const phone = createPhone({prop_labelTitle: "Phone number", prop_title: "Phone number", prop_placeholder: "Enter phone number...", prop_name: "input_example_phone", prop_value: "2636617530", prop_countryValue: 1, prop_countryOptions: [{id: 1, name: "Iran", code: "+98"}, {id: 2, name: "USA", code: "+1"}, {id: 3, name: "UK", code: "+44"}, {id: 4, name: "Germany", code: "+49"}], prop_cityValue: 101, prop_cityOptions: [{id: 101, name: "Tehran", code: "021", countryId: 1}, {id: 102, name: "Shiraz", code: "071", countryId: 1}, {id: 201, name: "New York", code: "212", countryId: 2}, {id: 301, name: "London", code: "020", countryId: 3}]});
document.querySelector<HTMLElement>("#app")!.append(phone.getElement());
```

### Without location selectors (`input_phone_without_location_selectors`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createPhone = await Framework.UI.Category.UI.Fetch.Inputs.V1.InputPhone.load();
const phone = createPhone({prop_labelTitle: "Phone number", prop_countryHas: false, prop_cityHas: false, prop_placeholder: "Enter phone number..."});
document.querySelector<HTMLElement>("#app")!.append(phone.getElement());
```

## منابع

- [Lazy framework](../../../../README.md#lazy-loading) · [Component discovery](../../../../../mcp/component-discovery.md)
