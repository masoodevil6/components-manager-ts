# Custom Form (`componentCustomForm`)

فرم را از schema گروه‌بندی‌شده می‌سازد. در `EDIT` ساختار و فیلدها قابل تنظیم‌اند و در `RUN` فرم ساخته‌شده اجرا و submit می‌شود.

## خلاصهٔ مصرف‌کننده

`component_custom_form` · slug: `custom-form` · نسخه: `v1.0.0`  
Lazy path فعلی: `Framework.UI.Category.UI.Fetch.CustomForm` · دسته‌بندی: **Fetch Components → Form** (`fetch → form`).

```json
{"componentId":"component_custom_form","name":"componentCustomForm","version":"v1.0.0","slug":"custom-form","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Fetch.CustomForm","loadMethod":"load","methods":["TEMPLATE_CHANGE","VALUE_CHANGE","SUBMIT","GET_RESPONSE","RESPONSE"]}
```

مسیر فعلی facade مستقیم زیر `Fetch` است؛ category registry آن را زیر `Fetch → Form` ثبت کرده است.

## دسته‌بندی

**Fetch Components → Form**
شناسه‌ها: `fetch → form`.

## استفاده

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createCustomForm = await Framework.UI.Category.UI.Fetch.CustomForm.load();
const form = createCustomForm({
  prop_customFormMode: "RUN" as any,
  prop_customFormGroups: [{
    id: "profile",
    title: "Profile",
    columns: 2,
    fields: [
      {id: "name", name: "name", label: "Name", type: "INPUT" as any, required: true},
      {id: "bio", name: "bio", label: "About", type: "TEXTAREA" as any}
    ]
  }],
  prop_customFormFormOptions: {prop_runFetch: false}
}, {
  VALUE_CHANGE: (_event, dataArgs) => console.log("Field changed", dataArgs.FIELD_ID, dataArgs.NAME, dataArgs.VALUE),
  SUBMIT: (_event, dataArgs) => console.log("Submitted", dataArgs.FORM ? Object.fromEntries(new FormData(dataArgs.FORM).entries()) : {})
});
document.querySelector<HTMLElement>("#app")!.append(form.getElement());
```

`CustomFormMode` و `CustomFormFieldType` در types داخلی enum هستند، اما facade فعلی enumها را export مستقل نکرده است؛ به همین دلیل literalها در نمونه cast شده‌اند. فیلدها از نوع `INPUT`, `TEXTAREA`, `CHECKBOX`, `RADIO` یا `SELECT` هستند.

## Propها و callbackها

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_customFormMode` | `EDIT \| RUN` | `EDIT` | حالت ویرایش schema یا اجرای فرم. |
| `prop_customFormGroups` | `CustomFormGroup[]` | `[]` | گروه‌ها، تعداد ستون و فیلدهای فرم. |
| `prop_customFormValues` | `Record<string, unknown>` | `{}` | مقدارهای آغازین بر اساس `name` فیلد. |
| `prop_customFormFormOptions` | بخشی از گزینه‌های Form | `{prop_runFetch:false}` | تنظیمات submit و ظاهر فرم داخلی. |
| `prop_customFormLayoutClass` | `string[]` | `[]` | کلاس‌های layout. |
| `prop_customFormLayoutStyles` | `Record<string,string>` | `{}` | styleهای layout. |

`VALUE_CHANGE` مقدار تغییرکرده را در `FIELD_ID`, `NAME`, `VALUE` می‌دهد؛ `TEMPLATE_CHANGE` گروه‌ها را در `GROUPS` می‌دهد؛ `SUBMIT` فیلد form و دادهٔ اضافی را گزارش می‌کند.

## مثال‌های ثبت‌شده

### Edit mode (`custom_form_edit_mode`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createCustomForm = await Framework.UI.Category.UI.Fetch.CustomForm.load();
const form = createCustomForm({prop_customFormGroups: [
  {id: "identity", title: "Identity", columns: 2, fields: [
    {id: "full-name", name: "fullName", label: "Full name", type: "INPUT" as any, required: true},
    {id: "bio", name: "bio", label: "About", type: "TEXTAREA" as any}
  ]},
  {id: "preferences", title: "Preferences", columns: 1, fields: [
    {id: "contact", name: "contact", label: "Contact method", type: "RADIO" as any, options: [{label: "Email", value: "email"}, {label: "Phone", value: "phone"}]}
  ]}
]}, {
  TEMPLATE_CHANGE: (_event, dataArgs) => console.log("Form template", dataArgs.GROUPS),
  VALUE_CHANGE: (_event, dataArgs) => console.log("Field value", dataArgs.NAME, dataArgs.VALUE)
});
document.querySelector<HTMLElement>("#app")!.append(form.getElement());
```

### Run mode (`custom_form_run_mode`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createCustomForm = await Framework.UI.Category.UI.Fetch.CustomForm.load();
const form = createCustomForm({
  prop_customFormMode: "RUN" as any,
  prop_customFormGroups: [
    {id: "account", title: "Account details", columns: 2, fields: [
      {id: "email", name: "email", label: "Email", type: "INPUT" as any, placeholder: "name@example.com", required: true, props: {prop_type: "email"}},
      {id: "about", name: "about", label: "About", type: "TEXTAREA" as any, placeholder: "A short introduction"}
    ]},
    {id: "preferences", title: "Preferences", fields: [
      {id: "contact", name: "contact", label: "Contact method", type: "RADIO" as any, options: [{label: "Email", value: "email"}, {label: "Phone", value: "phone"}]},
      {id: "topics", name: "topics", label: "Topics", type: "SELECT" as any, options: [{label: "Design", value: "design"}, {label: "Engineering", value: "engineering"}]}
    ]}
  ],
  prop_customFormFormOptions: {prop_runFetch: false, prop_btnSubmit: {prop_title: "Preview submit"}}
}, {
  SUBMIT: (_event, dataArgs) => console.log("Submitted", dataArgs.FORM ? Object.fromEntries(new FormData(dataArgs.FORM).entries()) : {})
});
document.querySelector<HTMLElement>("#app")!.append(form.getElement());
```

## منابع

- [Lazy framework](../../../README.md#lazy-loading) · [Component discovery](../../../../mcp/component-discovery.md)
