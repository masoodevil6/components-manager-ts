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

## ارسال header در فرم اجرایی

برای درخواست خودکار فرم، `prop_fetchHeaders` را از راه `prop_customFormFormOptions` به `componentForm` داخلی می‌فرستید:

```ts
const customForm = createCustomForm({
  prop_customFormMode: CustomFormMode.RUN,
  prop_customFormGroups: groups,
  prop_customFormFormOptions: {
    prop_url: "/api/profile",
    prop_fetchHeaders: {
      Authorization: `Bearer ${accessToken}`,
      Accept: "application/json"
    }
  }
});
```

در درخواست مبتنی بر `FormData`، `Content-Type` را دستی تنظیم نکنید تا مرورگر boundary را اضافه کند.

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

## EVENTS

callbackها با امضای `(event, dataArgs, componentArgs)` اجرا می‌شوند. `dataArgs` دادهٔ رخداد و `componentArgs` مقادیر propهایی است که در تنظیم callback تعریف شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| `TEMPLATE_CHANGE` | تغییر قالب | پس از تغییر قالب فرم فراخوانی می‌شود. | `dataArgs.GROUPS` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `VALUE_CHANGE` | تغییر مقدار | پس از تغییر مقدار فرم فراخوانی می‌شود. | `dataArgs.FIELD_ID`<br>`dataArgs.NAME`<br>`dataArgs.VALUE` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `SUBMIT` | ارسال فرم | پس از ارسال فرم فراخوانی می‌شود. | `dataArgs.URL`<br>`dataArgs.FORM`<br>`dataArgs.EXTRA_DATA` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `GET_RESPONSE` | دریافت پاسخ | برای دریافت یا آماده‌سازی پاسخ درخواست فراخوانی می‌شود. | `dataArgs.PROMISE` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `RESPONSE` | رسیدن پاسخ | پس از دریافت پاسخ درخواست فراخوانی می‌شود. | `dataArgs.RESULT_EXP`<br>`dataArgs.RESPONSE` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |

## Propهای تکمیلی

این جدول propهای مصرف‌کننده‌ای را فهرست می‌کند که در توضیحات و مثال‌های قبلی این راهنما نیامده‌اند.

| Prop | عنوان | نوع | توضیح |
|---|---|---|---|
| `selector` | سلکتور | string \| null | سلکتور عنصر هدف برای جای‌گذاری کامپوننت |
| `append` | افزودن به عنصر هدف | boolean | اگر فعال باشد، کامپوننت به عنصر هدف اضافه می‌شود؛ در غیر این صورت محتوای عنصر هدف را جایگزین می‌کند. |
| `classList` | کلاس‌های کامپوننت | string[] | فهرست کلاس‌های CSS اعمال‌شده روی عنصر اصلی کامپوننت. |
| `styles` | استایل‌های کامپوننت | Record<string, any> | استایل‌های CSS اعمال‌شده روی عنصر اصلی کامپوننت. |
| `prop_show` | نمایش | boolean | وضعیت نمایش یا مخفی‌بودن کامپوننت. |
| `prop_structureClass` | کلاس‌های ساختار | string[] | فهرست کلاس‌های CSS اعمال‌شده روی لایهٔ ساختاری کامپوننت. |
| `prop_structureStyles` | استایل‌های ساختار | Record<string, any> | استایل‌های CSS اعمال‌شده روی لایهٔ ساختاری کامپوننت. |
| `prop_workflowChildName` | نام فرزند workflow | string \| null | نام پایدار این نمونه در workflow والد؛ در slot نام‌دار می‌تواند از نام slot گرفته شود. |
