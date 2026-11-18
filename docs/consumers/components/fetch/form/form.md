# Form (`componentForm`)

یک فرم HTML را از componentهای فرزند می‌سازد و می‌تواند داده را به URL بفرستد، از controller استفاده کند یا submit را به برنامهٔ مصرف‌کننده بسپارد.

## خلاصهٔ مصرف‌کننده

`component_form` · slug: `form` · نسخه: `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Fetch.Form` · **Fetch Components → Form** (`fetch → form`).

```json
{"componentId":"component_form","name":"componentForm","version":"v1.0.0","slug":"form","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Fetch.Form","loadMethod":"load","methods":["SUBMIT","GET_RESPONSE","RESPONSE"]}
```

## دسته‌بندی

**Fetch Components → Form**
شناسه‌ها: `fetch → form`.

## استفاده با lazy loading

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const [createForm, createInput] = await Promise.all([
  Framework.UI.Category.UI.Fetch.Form.load(),
  Framework.UI.Category.UI.Fetch.Inputs.V1.Input.load()
]);
const name = createInput({prop_name: "name", prop_labelTitle: "Name", prop_placeholder: "Your name"});
const form = createForm({prop_forms: [name.getReactiveElement()], prop_runFetch: false}, {
  SUBMIT: (_event, dataArgs, args) => {
    const values = dataArgs.FORM ? Object.fromEntries(new FormData(dataArgs.FORM).entries()) : {};
    console.log("Form submitted", args.URL, values, dataArgs.EXTRA_DATA);
  }
});
document.querySelector<HTMLElement>("#app")!.append(form.getElement());
```

`prop_runFetch: false` از ارسال خودکار HTTP جلوگیری می‌کند و با submit، `SUBMIT` را اجرا می‌کند. برای controller مصرف‌کننده، از registry برنامه در [راهنمای controller](../../../controllers/README.md) استفاده کنید و پاسخ `RequestState` را به `prop_controller` بدهید.

## رویدادها و Propهای مهم

| مورد | نوع/پیش‌فرض | کاربرد |
|---|---|---|
| `prop_forms` | فرزندهای form / `null` | componentهای ورودی؛ در نمونهٔ lazy، `getReactiveElement()` را در این آرایه قرار دهید. |
| `prop_url` | `string` / `""` | آدرس درخواست HTTP. |
| `prop_data` | دادهٔ اضافی / `[]` | دادهٔ همراه submit. |
| `prop_controller` | controller/handler / `null` | منبعی که `RequestState` برمی‌گرداند. |
| `prop_runFetch` | `boolean` / `true` | ارسال خودکار؛ `false` callback دستی submit را فعال می‌کند. |
| `prop_btnSubmit` | object / عنوان `Submit` | عنوان و استایل دکمه. |

`SUBMIT` اطلاعات `URL`, `FORM` و `EXTRA_DATA` را می‌دهد. `GET_RESPONSE` شروع promise درخواست را گزارش می‌کند و `RESPONSE` نتیجهٔ نهایی را در `RESULT_EXP` و `RESPONSE` می‌دهد.

## مثال‌های ثبت‌شده

### Default (`component_form_default`)

نمونهٔ اصلی دو ورودی Name و Email و یک controller داخلی آزمایشی دارد. نمونهٔ مصرف‌کننده زیر همان فرم را می‌سازد و برای وصل‌کردن endpoint/controller از API عمومی برنامه استفاده می‌کند:

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const [createForm, createInput] = await Promise.all([Framework.UI.Category.UI.Fetch.Form.load(), Framework.UI.Category.UI.Fetch.Inputs.V1.Input.load()]);
const name = createInput({prop_name: "name", prop_labelTitle: "Name", prop_placeholder: "Your name"});
const email = createInput({prop_name: "email", prop_labelTitle: "Email", prop_type: "email", prop_placeholder: "name@example.com"});
const form = createForm({prop_forms: [name.getReactiveElement(), email.getReactiveElement()], prop_runFetch: false}, {
  SUBMIT: (_event, dataArgs) => console.log("Submitted", dataArgs.FORM ? Object.fromEntries(new FormData(dataArgs.FORM).entries()) : {})
});
document.querySelector<HTMLElement>("#app")!.append(form.getElement());
```

### Manual submit (`component_form_manual_submit`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const [createForm, createInput] = await Promise.all([Framework.UI.Category.UI.Fetch.Form.load(), Framework.UI.Category.UI.Fetch.Inputs.V1.Input.load()]);
const field = createInput({prop_name: "query", prop_labelTitle: "Search query", prop_placeholder: "Enter a value"});
const form = createForm({prop_forms: [field.getReactiveElement()], prop_url: "/search", prop_data: [{name: "source", value: "component-form-example"}], prop_runFetch: false}, {
  SUBMIT: (_event, dataArgs, args) => console.info("Manual submit", {url: args.URL, fields: dataArgs.FORM ? new FormData(dataArgs.FORM) : null, extraData: dataArgs.EXTRA_DATA})
});
document.querySelector<HTMLElement>("#app")!.append(form.getElement());
```

### Validation (`component_form_validation`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const [createForm, createInput] = await Promise.all([Framework.UI.Category.UI.Fetch.Form.load(), Framework.UI.Category.UI.Fetch.Inputs.V1.Input.load()]);
const email = createInput({prop_name: "email", prop_labelTitle: "Email", prop_value: "", prop_hasRules: true});
const form = createForm({prop_forms: [email.getReactiveElement()], prop_runFetch: false}, {
  SUBMIT: (_event, dataArgs) => console.log("Submitted", dataArgs.FORM)
});
document.querySelector<HTMLElement>("#app")!.append(form.getElement());
```

نمونهٔ داخلی validation از `NotEmpty` استفاده می‌کند. package validator factory را در lazy API ارائه نمی‌دهد؛ برای validation واقعی باید ValidatorRule سازگار را از برنامهٔ خود تأمین کنید.

## منابع

- [Lazy framework](../../../README.md#lazy-loading) · [Controllers](../../../controllers/README.md) · [Component discovery](../../../../mcp/component-discovery.md)
