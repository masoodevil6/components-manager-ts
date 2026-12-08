# Form (`componentForm`)

یک فرم HTML را از componentهای فرزند می‌سازد و می‌تواند داده را به URL بفرستد، از controller استفاده کند یا submit را به برنامهٔ مصرف‌کننده بسپارد.

`prop_formBefore` محتوای اختیاری داخل کادر فرم و پیش از عنصر بومی `<form>` است. مانند `prop_forms` محتوای DOM، reactive یا کامپوننت می‌پذیرد، اما ورودی‌های آن به فرم بومی متصل نیستند و markerهای `component-validate` در این ناحیه در اعتبارسنجی ارسال لحاظ نمی‌شوند. برای محتوای مقدماتی و ورودی‌های موقت استفاده کنید؛ داده‌های قابل ارسال را در `prop_forms` قرار دهید. به ورودی‌های موقت، ویژگی `form` مرتبط با فرم بومی ندهید.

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

## ارسال header در POST خودکار

در حالت ارسال خودکار، headerهای دلخواه را با `prop_fetchHeaders` تنظیم کنید:

```ts
const form = createForm({
  prop_forms: [email.getReactiveElement()],
  prop_url: "/api/profile",
  prop_fetchHeaders: {
    Authorization: `Bearer ${accessToken}`,
    Accept: "application/json"
  }
});
```

این prop فقط روی درخواست خودکار `componentForm` اثر می‌گذارد. برای ارسال دستی یا `prop_controller`، درخواست را در handler خودتان تنظیم کنید. چون فرم با `FormData` ارسال می‌شود، `Content-Type` را دستی تعیین نکنید تا مرورگر boundary را درست اضافه کند.

## HELPER METHODS

این جدول متدهای اختصاصی‌ای را نشان می‌دهد که مصرف‌کننده مستقیماً روی نمونه فراخوانی می‌کند. متدهای عمومی مشترک مانند `get`, `set`, `getElement`, `getReactiveElement` و `dispose` در اینجا تکرار نمی‌شوند؛ callbackها در بخش EVENTS مستند شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| `fn_submit(event?)` | ارسال از والد | اجرای اعتبارسنجی و مسیر ارسال فعلی فرم؛ پس از dispose بدون عملیات. | `Event` اختیاری | `Promise<void>` |
| `fn_checkValidation()` | بررسی اعتبارسنجی | دریافت همهٔ خطاهای فعلی بدون ارسال یا تغییر پیام‌های ارسال؛ پس از dispose نتیجه نامعتبر است. | — | `{status: boolean; errors: string[]}` |

## EVENTS

callbackها با امضای `(event, dataArgs, componentArgs)` اجرا می‌شوند. `dataArgs` دادهٔ رخداد و `componentArgs` مقادیر propهایی است که در تنظیم callback تعریف شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| `SUBMIT` | ارسال فرم | پس از ارسال فرم فراخوانی می‌شود. | `componentArgs.URL`<br>`dataArgs.FORM`<br>`dataArgs.EXTRA_DATA` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `GET_RESPONSE` | دریافت پاسخ | برای دریافت یا آماده‌سازی پاسخ درخواست فراخوانی می‌شود. | `dataArgs.PROMISE` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `RESPONSE` | رسیدن پاسخ | پس از دریافت پاسخ درخواست فراخوانی می‌شود. | `dataArgs.RESULT_EXP`<br>`dataArgs.RESPONSE` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |

## رویدادها و Propهای مهم

| مورد | نوع/پیش‌فرض | کاربرد |
|---|---|---|
| `prop_forms` | فرزندهای form / `null` | componentهای ورودی؛ در نمونهٔ lazy، `getReactiveElement()` را در این آرایه قرار دهید. |
| `prop_url` | `string` / `""` | آدرس درخواست HTTP. |
| `prop_fetchHeaders` | `HeadersInit` / `{}` | سربرگ‌های HTTP درخواست خودکار. |
| `prop_data` | دادهٔ اضافی / `[]` | دادهٔ همراه submit. |
| `prop_controller` | controller/handler / `null` | منبعی که `RequestState` برمی‌گرداند. |
| `prop_runFetch` | `boolean` / `true` | ارسال خودکار؛ `false` callback دستی submit را فعال می‌کند. |
| `prop_btnSubmit` | object / عنوان `Submit` | عنوان و استایل دکمه. |
| `prop_showBtnSubmit` | `boolean` / `true` | با `false` دکمهٔ submit ساخته نمی‌شود؛ ارسال با `fn_submit()` همچنان اعتبارسنجی را اجرا می‌کند. |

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
| `prop_formClass` | کلاس‌های والد فرم | string[] | کلاس‌های اعمال‌شده به والد فرم |
| `prop_formStyles` | استایل‌های والد فرم | Record<string, string> | استایل‌های خطی والد فرم |
| `prop_formsMinHeight` | حداقل ارتفاع فرم | string \| null | حداقل ارتفاع فرم بومی |
| `prop_btnformClass` | کلاس‌های والد دکمه ارسال | string[] | کلاس‌های والد دکمه ارسال |
| `prop_btnformStyles` | استایل‌های والد دکمه ارسال | Record<string, string> | استایل‌های خطی والد دکمه ارسال |
| `prop_btnSubmitBackground` | رنگ پس‌زمینه ارسال | string \| null | رنگ پس‌زمینه دکمه ارسال |
| `prop_btnSubmitBackgroundHover` | پس‌زمینه هنگام هاور | string \| null | رنگ پس‌زمینه دکمه هنگام هاور |
| `prop_btnSubmitColor` | رنگ متن ارسال | string \| null | رنگ عنوان دکمه ارسال |
| `prop_showErrorStepper` | توقف روی اولین خطای اعتبارسنجی | boolean | در صورت فعال بودن فقط خطای اولین اعتبارسنج نامعتبر نمایش داده می‌شود |
| `prop_borderClass` | کلاس‌های ساختار | string[] | لیست کلاس‌های CSS اعمال شده روی لایه ساختار |
| `prop_borderStyles` | استایل حاشیه | Record<string, string> | استایل‌های CSS اضافی حاشیه |
| `prop_componentBorderSelector` | سلکتور | string \| null | سلکتور عنصر هدف برای جای‌گذاری کامپوننت |
| `prop_componentBorderAppend` | افزودن | boolean | اگر فعال باشد، کامپوننت به عنصر هدف اضافه می‌شود، در غیر این صورت جایگزین می‌کند |
| `prop_componentBorderClassList` | کلاس‌ها | string[] | لیست کلاس‌های CSS اعمال شده روی کامپوننت |
| `prop_componentBorderElementStyles` | استایل‌ها | Record<string, any> | استایل‌های CSS اعمال شده روی کامپوننت |
| `prop_componentBorderShow` | نمایش | boolean | وضعیت نمایش یا مخفی بودن کامپوننت |
| `prop_componentBorderStructureClass` | کلاس‌های ساختار | string[] \| null | لیست کلاس‌های CSS اعمال شده روی لایه ساختار |
| `prop_componentBorderStructureStyles` | استایل‌های ساختار | Record<string, string> | استایل‌های CSS اعمال شده روی لایه ساختار |
| `prop_componentBorderContentSize` | اندازه محتوا | UtilConst.Sizes | اندازه استاندارد محتوا |
| `prop_componentBorderContentColor` | رنگ محتوا | string \| null | رنگ متن محتوا |
| `prop_componentBorderContentColorHover` | رنگ محتوا (hover) | string \| null | رنگ متن محتوا در حالت hover |
| `prop_componentBorderContentBackgroundColor` | رنگ پس‌زمینه محتوا | string \| null | رنگ پس‌زمینه محتوای داخل حاشیه |
| `prop_componentBorderContentBackgroundColorHover` | رنگ پس‌زمینه محتوا (hover) | string \| null | رنگ پس‌زمینه محتوا در حالت hover |
| `prop_componentBorderColor` | رنگ حاشیه | string \| null | رنگ حاشیه اصلی |
| `prop_componentBorderColorHover` | رنگ حاشیه (hover) | string \| null | رنگ حاشیه در حالت hover |
| `prop_componentBorderClass` | کلاس حاشیه | string[] | کلاس‌های CSS اضافی حاشیه |
| `prop_componentBorderStyles` | استایل حاشیه | Record<string, string> | استایل‌های CSS اضافی حاشیه |
| `prop_componentBorderType` | نوع حاشیه | BorderTypes | نوع خط حاشیه: solid یا dashed |
| `prop_componentBorderOpacity` | شفافیت حاشیه | number \| null | درصد شفافیت حاشیه (0-100) |
| `prop_componentBorderArrowType` | نوع فلش | ArrowTypes \| null | جهت فلش حاشیه: top، right، bottom یا left |
| `prop_componentBorderArrowWidth` | عرض فلش | number | عرض فلش حاشیه به پیکسل |
| `prop_componentBorderArrowPosition` | موقعیت فلش | string \| null | موقعیت فلش روی حاشیه |
| `prop_componentBorderMinWidth` | حداقل عرض | string \| null | حداقل عرض حاشیه |
| `prop_componentBorderWidth` | عرض | string \| null | عرض حاشیه |
| `prop_componentBorderTopLeftRadiusHas` | گوشه بالا-چپ | boolean | فعال بودن radius گوشه بالا-چپ |
| `prop_componentBorderTopRightRadiusHas` | گوشه بالا-راست | boolean | فعال بودن radius گوشه بالا-راست |
| `prop_componentBorderBottomLeftRadiusHas` | گوشه پایین-چپ | boolean | فعال بودن radius گوشه پایین-چپ |
| `prop_componentBorderBottomRightRadiusHas` | گوشه پایین-راست | boolean | فعال بودن radius گوشه پایین-راست |
| `prop_componentBorderTopHas` | حاشیه بالا | boolean | فعال بودن حاشیه بالا |
| `prop_componentBorderRightHas` | حاشیه راست | boolean | فعال بودن حاشیه راست |
| `prop_componentBorderBottomHas` | حاشیه پایین | boolean | فعال بودن حاشیه پایین |
| `prop_componentBorderLeftHas` | حاشیه چپ | boolean | فعال بودن حاشیه چپ |

## لینک‌های مرتبط

این بخش مسیرهای قابل استفاده برای مطالعهٔ مستندات و دریافت metadata یا source نسخهٔ منتشرشده را نگه می‌دارد.

### مستندات مصرف‌کننده

- [راهنمای lazy framework](../../../README.md#lazy-loading) — بارگذاری component و metadata مسیر.
- [فهرست کامپوننت‌ها](../../README.md) — پیدا کردن راهنماهای مرتبط.
- [راهنمای component discovery برای MCP](../../../../mcp/component-discovery.md) — قرارداد manifest و discovery.

### منابع MCP

- سند همین component: `component-manager://consumer-docs/consumer.components.fetch.form.form`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentForm/props` |
| `methods` | `component-manager://source/components/componentForm/methods` |
| `schemas` | `component-manager://source/components/componentForm/schemas` |
| `main` | `component-manager://source/components/componentForm/main` |
| `definition` | `component-manager://source/components/componentForm/definition` |
