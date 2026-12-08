# Custom Form (`componentCustomForm`)

فرم را از schema گروه‌بندی‌شده می‌سازد. در `EDIT` ساختار، فیلدها و قوانین validation قابل تنظیم‌اند و در `RUN` فرم پس از اعتبارسنجی اجرا و submit می‌شود. ورودی مرحله‌ای runtime با `prop_customFormStepper`، دادهٔ موقت مستقل و ثبت نتیجه فقط پس از تأیید همهٔ مراحل در دسترس است.

## خلاصهٔ مصرف‌کننده

`component_custom_form` · slug: `custom-form` · نسخه: `v1.0.0`  
Lazy path فعلی: `Framework.UI.Category.UI.Fetch.CustomForm` · دسته‌بندی: **Fetch Components → Form** (`fetch → form`).

```json
{"componentId":"component_custom_form","name":"componentCustomForm","version":"v1.0.0","slug":"custom-form","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Fetch.CustomForm","loadMethod":"load","methods":["TEMPLATE_CHANGE","VALUE_CHANGE","FIELD_EVENT","SUBMIT","GET_RESPONSE","RESPONSE"]}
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

`CustomFormMode` و `CustomFormFieldType` در types داخلی enum هستند، اما facade فعلی enumها را export مستقل نکرده است؛ به همین دلیل literalها در نمونه cast شده‌اند. فیلدهای پشتیبانی‌شده `INPUT`, `FILE`, `TEXTAREA`, `CHECKBOX`, `RADIO`, `SELECT`, `ACL`, `DATE` و `TABLE_EDIT` هستند.

نوع `TABLE_EDIT` کامپوننت `componentTableEdit` را در حالت ویرایش و اجرا در دسترس قرار می‌دهد. ستون‌ها و تنظیمات جدول در `props` و آرایهٔ ردیف‌ها در `value` قرار می‌گیرند؛ هر ردیف باید `id` متنی و یکتا داشته باشد. مقادیر `prop_customFormValues` بر مقدار اولیهٔ فیلد اولویت دارند. تغییر سلول، افزودن و حذف ردیف، آرایهٔ جدید را در `VALUE_CHANGE` گزارش می‌کنند و مقدار همین فیلد در `FormData` به شکل رشتهٔ JSON ارسال می‌شود.

ستون‌های `props.prop_columns` نیز `required` و ساختار `validation: {enabled, requiredMessage, rules}` را می‌پذیرند. مثلاً `{id: "email", title: "ایمیل", type: "email", required: true, validation: {rules: [{type: "email"}]}}` مقدار هر سلول ایمیل را بررسی می‌کند. خطای سلول حتی بدون `validation` در سطح خود فیلد جدول، ارسال فرم را متوقف می‌کند. قوانین ستون‌ها در JSON حفظ و هنگام import بررسی می‌شوند. تنظیم `minItems`/`maxItems` روی فیلد `TABLE_EDIT` همچنان فقط تعداد ردیف‌ها را کنترل می‌کند. جزئیات انواع قوانین، ادیتور سفارشی و سازگاری تنظیمات قبلی در [راهنمای Table Edit](../../contents/table/table-edit.md) آمده است.

```ts
{
  id: "items", name: "items", label: "اقلام", type: "TABLE_EDIT" as any,
  value: [{id: "item-1", title: "کتاب", quantity: 1}],
  props: {
    prop_columns: [
      {id: "title", title: "عنوان", type: "text"},
      {id: "quantity", title: "تعداد", type: "number", defaultValue: 1}
    ]
  }
}
```

برای `ACL`، مقدار فیلد آرایه‌ای از `{id, name}` است و تنظیمات خود `componentInputAcl` را در `props` می‌فرستید. برای فیلد `DATE`، مقدار timestamp یونیکس بر حسب ثانیه است؛ `props` تنظیمات تقویم مانند `prop_type: "solar"` و preset مقدار اولیه را می‌گیرد. اگر `value` تاریخ تعیین شده باشد، بر preset اولویت دارد؛ در غیر این صورت preset یک‌بار هنگام ساخت تاریخ را محاسبه می‌کند و مقدار فرم همچنان timestamp می‌ماند. بدون `value` و preset، تاریخ امروز انتخاب می‌شود.

برای مثال، فیلد تاریخ را می‌توان از ابتدای فصل جاری شمسی آغاز کرد:

```ts
{
  id: "periodStart",
  name: "periodStart",
  label: "شروع فصل جاری",
  type: "DATE" as any,
  props: {
    prop_type: "solar",
    prop_initialValuePreset: "current-season-start"
  }
}
```

مقدارهای قابل استفاده برای `prop_initialValuePreset` عبارت‌اند از `current-year-start`, `current-year-end`, `current-season-start`, `current-season-end`, `current-month-start`, `current-month-end`, `current-week-start`, `current-week-end` و `today`. فصل سه ماه تقویمی است؛ هفتهٔ شمسی از شنبه و هفتهٔ میلادی از یکشنبه آغاز می‌شود.

## فیلدهای وابسته و context فرم

همهٔ callbackهای فرم، context مشترک را در `dataArgs.CONTEXT` دریافت می‌کنند. `context.form` نمونهٔ فرم و `context.fields[name]` رابط فیلد رندرشده در `RUN` است. نام فیلد (`name` و در نبود آن `id`) باید در کل فرم یکتا باشد. خارج از callback نیز `form.call_getContext()` همین context زنده را می‌دهد؛ پیش از آماده شدن RUN و در EDIT، فیلدهای اجرا در آن موجود نیستند.

| عضو فیلد | رفتار |
|---|---|
| `field` | تعریف فیلد در schema؛ برای خواندن. |
| `component` | نمونهٔ واقعی کامپوننت، برای دسترسی مستقیم به `get`، `set` و `getElement`. |
| `getValue()` | خواندن مقدار بومی فعلی کامپوننت. |
| `setValue(value, options?)` | تغییر مقدار، دادهٔ داخلی فرم، validation و ورودی ارسال بدون بازسازی کل فرم. |
| `setProps(props)` | تغییر propهای کامپوننت، مانند `prop_placeholder` و `prop_isDisable`؛ مقدار را با `setValue` تغییر دهید. تغییر نام و هویت workflow مجاز نیست. |

نمونهٔ وابستگی Input به نتیجهٔ ACL:

```ts
const form = createCustomForm({
  prop_customFormMode: "RUN" as any,
  prop_customFormGroups: [{id: "profile", title: "Profile", fields: [
    {id: "access", name: "access", label: "دسترسی", type: "ACL" as any,
      props: {prop_type: "static", prop_list: [{id: "editor", name: "ویرایشگر"}]}},
    {id: "title", name: "title", label: "عنوان", type: "INPUT" as any, required: true}
  ]}],
  prop_customFormFormOptions: {prop_runFetch: false}
}, {
  VALUE_CHANGE: (_event, {NAME, VALUE, CONTEXT: context}) => {
    if (NAME !== "access") return;
    const selected = VALUE as Array<{id: string | number; name: string}>;
    context.fields.title?.setValue(selected.map((item) => item.name).join("، "));
    context.fields.title?.setProps({prop_placeholder: "عنوان متناسب با دسترسی"});
  },
  FIELD_EVENT: (_event, {NAME, EVENT, CONTEXT}) => {
    if (NAME === "access" && EVENT === "ACCEPT") {
      console.log("پذیرفته شد", CONTEXT.fields.access?.getValue());
    }
  }
});
```

`VALUE_CHANGE` پس از ثبت مقدار جدید اجرا می‌شود و علاوه بر `FIELD_ID`, `NAME`, `VALUE`، دارای `PREVIOUS_VALUE`, `SOURCE` و `CONTEXT` است. `SOURCE` برای تعامل کاربر `"user"` و برای تغییر برنامه‌ای `"programmatic"` است. `setValue` به‌صورت پیش‌فرض هیچ callback فرم منتشر نمی‌کند؛ برای انتشار از `setValue(value, {emit: true, event?})` استفاده کنید. تنظیم دوبارهٔ همان مقدار primitive ایونت نمی‌دهد و ورود مجدد هم‌زمان به callback همان فیلد قطع می‌شود تا وابستگی دوری باعث تکرار بی‌پایان نشود. عملیات async و درخواست‌های وابسته را مصرف‌کننده مدیریت می‌کند.

`FIELD_EVENT` داده‌های `FIELD_ID`, `NAME`, `EVENT`, `DATA`, `CONTEXT` را دارد. برای همهٔ فیلدهای معمولی، پس از `VALUE_CHANGE` رویداد یکسان `CHANGE` منتشر می‌شود؛ `DATA` شامل `VALUE`, `PREVIOUS_VALUE`, `SOURCE` است. برای ACL رویدادهای `OPEN`, `ACCEPT`, `CANCEL`, `CLEAR` نیز منتقل می‌شوند. ترتیب اصلی ACL حفظ می‌شود: پذیرش، ابتدا تغییر مقدار و سپس `ACCEPT` را گزارش می‌کند؛ پاک‌کردن ابتدا `CLEAR` و سپس تغییر مقدار را گزارش می‌کند. سایر callbackهای اختصاصی کامپوننت‌ها در این نسخه منتقل نمی‌شوند. نتیجهٔ Stepper در `VALUE_CHANGE` گزارش می‌شود و عضو `context.fields` نیست.

نوع مقدار `setValue` مطابق فیلد است: string برای `INPUT/TEXTAREA`، boolean برای `CHECKBOX`، شناسه یا null برای `RADIO`، آرایهٔ شناسه‌های گزینه‌های موجود برای `SELECT`، آرایهٔ `{id, name}` برای `ACL`، timestamp ثانیه‌ای یا null برای `DATE`، آرایهٔ ردیف‌ها برای `TABLE_EDIT` و `File[]` برای `FILE`. فایل‌ها از مسیر اعتبارسنجی انتخاب فایل عبور می‌کنند و فقط فایل‌های پذیرفته‌شده مقدار فیلد می‌شوند؛ همگام‌سازی `FileList` به پشتیبانی مرورگر از `DataTransfer` وابسته است. `setProps` ویژگی نگهدارندهٔ مقدار را نمی‌پذیرد (`prop_value`، یا `prop_itemSelected`، `prop_columns` و `prop_data` بسته به نوع فیلد).

برای مقدارها از `setValue` استفاده کنید تا state فرم، validation و hidden inputها هماهنگ بمانند. تغییر مستقیم `component.set` برای مقدار چنین تضمینی ندارد. تغییر prop ممکن است بخش داخلی خود کامپوننت را دوباره رندر کند. تغییر schema، نوع یا تعداد فیلدها و تنظیم مستقیم `prop_customFormValues` همچنان مسیر بازسازی فرم هستند. مقدار زمان اجرا بر مقدار اولیه اولویت دارد و در بازسازی‌های معمول حفظ می‌شود؛ تنظیم مستقیم `prop_customFormValues` مقادیر زمان اجرا را جایگزین می‌کند و import schema آن‌ها را پاک می‌کند.

context زنده است و پس از بازسازی، `context.fields[name]` به نمونهٔ جدید اشاره می‌کند. reference یک فیلد قدیمی را برای استفادهٔ بعدی نگه ندارید؛ متدهای آن پس از بازسازی یا dispose خطا می‌دهند. با dispose، فهرست فیلدها خالی می‌شود. `fn_setInputValue(name, value)` برای سازگاری باقی مانده و همان تغییر ساکت را فقط روی `INPUT` انجام می‌دهد. مثال داخلی `custom_form_run_mode` نیز با تغییر Roles، مقدار About را از طریق context تغییر می‌دهد.

## کنترل ارسال از والد

ویژگی `prop_showBtnSubmit` از نوع `boolean` و به‌صورت پیش‌فرض `true` است. با مقدار `false`، دکمهٔ submit و ظرف آن ساخته نمی‌شوند. این تنظیم در هر دو حالت `EDIT` و `RUN` اعمال می‌شود، با `set` قابل تغییر است و در JSON schema ذخیره نمی‌شود.

والد می‌تواند با `await form.fn_submit(event?)` ارسال را انجام دهد. این متد تا آماده شدن فرم صبر می‌کند و همان مسیر اعتبارسنجی، بررسی تکمیل Stepper و اجرای `SUBMIT` یا درخواست controller/fetch را طی می‌کند. پنهان بودن دکمه اعتبارسنجی را غیرفعال نمی‌کند؛ خطاهای validation ارسال را متوقف می‌کنند. مقدار برگشتی `Promise<void>` است و پس از `dispose()` عملیاتی انجام نمی‌شود.

```ts
const form = createCustomForm({
  prop_customFormMode: "RUN" as any,
  prop_showBtnSubmit: false,
  prop_customFormGroups: [{id: "public", title: "Public", fields: [
    {id: "title", name: "title", label: "عنوان", type: "INPUT" as any, required: true}
  ]}],
  prop_customFormFormOptions: {prop_runFetch: false}
}, {
  SUBMIT: (_event, {FORM}) => console.log(FORM ? Object.fromEntries(new FormData(FORM)) : {})
});
document.querySelector("#app")!.append(form.getElement());
document.querySelector("#save")!.addEventListener("click", async (event) => {
  await form.fn_submit(event);
});
```

## بررسی اعتبارسنجی بدون ارسال

پیام validation در `componentMessages` به تفکیک عنوان فیلد نمایش داده می‌شود؛ هر خطا در یک خط جدا قرار می‌گیرد:

```text
ایمیل :
- ایمیل معتبر نیست
- حداقل ۸ حرف وارد کنید
```

همین قالب در آرایهٔ `errors` نیز استفاده می‌شود. اگر validator عنوان نداشته باشد، برچسب ورودی، `aria-label` یا نام فیلد برای شناسایی آن استفاده می‌شود.

متد `await form.fn_checkValidation()` تا آماده شدن فرم صبر می‌کند و نتیجه را با نوع `Promise<{status: boolean; errors: string[]}>` برمی‌گرداند. اگر فرم معتبر باشد، نتیجه `{status: true, errors: []}` است؛ در غیر این صورت `status` برابر `false` و `errors` شامل پیام‌های خطا به همراه عنوان فیلدهاست. همهٔ خطاها مستقل از `prop_showErrorStepper` جمع‌آوری می‌شوند.

این متد فرم را submit نمی‌کند، callback ارسال یا درخواست controller/fetch را اجرا نمی‌کند و پیام‌های بخش ارسال را تغییر نمی‌دهد. قواعد فیلدها، خطاهای جدول و تکمیل Stepper مانند مسیر ارسال بررسی می‌شوند؛ گروه‌های غیرفعال کنار گذاشته می‌شوند. اگر بارگذاری فرم ناموفق باشد یا فرم dispose شده باشد، نتیجه با `status: false` و پیام خطای مربوط برمی‌گردد.

```ts
const {status, errors} = await form.fn_checkValidation();
if (!status) {
  console.log(errors);
} else {
  // ادامهٔ فرایند والد؛ بررسی اعتبارسنجی به‌تنهایی فرم را ارسال نمی‌کند.
}
```

## پنجرهٔ render در ویرایشگر

در حالت `EDIT`، نوار پایین ویرایشگر یک `componentButton` با عنوان `render` دارد که با کلیک، یک `componentWindow` با همین عنوان باز می‌کند. بدنهٔ پنجره فعلاً خالی است. این دکمه فرم را submit نمی‌کند؛ کلیک‌های تکراری همان پنجره را باز می‌کنند و با تغییر حالت، بازسازی ویرایشگر یا `dispose()` فرم، پنجره پاک‌سازی می‌شود.

## ورودی مرحله‌ای در Render / RUN

برای نمایش بدنهٔ یک گروه بدون سربرگ collapse در حالت `RUN`، روی همان گروه `showHeader: false` قرار دهید. مقدار پیش‌فرض، نمایش سربرگ است.

با `prop_customFormStepper` می‌توانید برای یک مقدار فرم، چند مرحلهٔ سفارشی رندر کنید. این تنظیم فقط در `RUN` فعال است؛ در `EDIT` نمایش داده نمی‌شود و بخشی از JSON schema نیست. گروه‌های معمولی فرم نیز می‌توانند در کنار آن وجود داشته باشند. برای نسخهٔ فعلی، مراحل خطی و ثابت هستند و هر فرم یک فرایند مرحله‌ای دارد.

مالک دادهٔ موقت (`draft`) کنترل‌کنندهٔ داخلی است. `componentStepper` وضعیت مراحل را نمایش می‌دهد. تنها پس از تأیید آخرین مرحله و موفقیت `finalize`، مقدار نهایی در فرم والد نگهداری و `VALUE_CHANGE` با `NAME` و `FIELD_ID` برابر `name` فرایند اجرا می‌شود. مقدار `VALUE` بومی است؛ در `FormData` همان مقدار با `JSON.stringify` زیر `name` ارسال می‌شود، حتی اگر مقدار نهایی string، number یا null باشد.

### مثال (`custom_form_stepper_mode`)

مثال «فرم مرحله‌ای» در Examples خود کامپوننت، ورود ایمیل، تأیید اطلاعات، آخرین مقدار تأییدشده و payload ارسالی را نمایش می‌دهد. نمونهٔ مستقل برای مصرف‌کننده:

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const createCustomForm = await Framework.UI.Category.UI.Fetch.CustomForm.load();
const form = createCustomForm({
  prop_customFormMode: "RUN" as any,
  prop_customFormStepper: {
    name: "verifiedAccount",
    initialDraft: {email: "", confirmed: false},
    steps: [
      {
        id: "email",
        title: "ایمیل",
        render(context) {
          const input = document.createElement("input");
          input.type = "email";
          input.setAttribute("aria-label", "ایمیل");
          input.value = String(context.draft.email ?? "");
          input.addEventListener("input", () => {
            context.updateDraft({email: input.value.trim(), confirmed: false});
          }, {signal: context.signal});
          const next = document.createElement("button");
          next.type = "button";
          next.textContent = "بعدی";
          next.addEventListener("click", async () => {
            next.disabled = true;
            await context.next();
            if (!context.signal.aborted) next.disabled = false;
          }, {signal: context.signal});
          const body = document.createElement("section");
          body.append(input, next);
          return body;
        },
        async validate({draft, signal}) {
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(draft.email))) {
            return "ایمیل معتبر وارد کنید.";
          }
          // برای بررسی سروری: await fetch(url, {signal, ...})
          // پیام خطا برگردانید یا Error پرتاب کنید؛ void یعنی موفقیت.
        }
      },
      {
        id: "confirm",
        title: "تأیید اطلاعات",
        render(context) {
          const label = document.createElement("label");
          label.textContent = `ایمیل ${context.draft.email} را تأیید می‌کنم `;
          const checkbox = document.createElement("input");
          checkbox.type = "checkbox";
          checkbox.checked = context.draft.confirmed === true;
          checkbox.addEventListener("change", () => {
            context.updateDraft({confirmed: checkbox.checked});
          }, {signal: context.signal});
          label.append(checkbox);
          const previous = document.createElement("button");
          previous.type = "button";
          previous.textContent = "قبلی";
          previous.addEventListener("click", () => context.previous(), {signal: context.signal});
          const finish = document.createElement("button");
          finish.type = "button";
          finish.textContent = "تأیید نهایی";
          finish.addEventListener("click", async () => {
            finish.disabled = true;
            const accepted = await context.next();
            if (!context.signal.aborted) finish.disabled = accepted;
          }, {signal: context.signal});
          checkbox.addEventListener("change", () => {finish.disabled = context.busy;}, {signal: context.signal});
          const body = document.createElement("section");
          body.append(label, previous, finish);
          return body;
        },
        validate: ({draft}) => draft.confirmed === true ? undefined : "تأیید اطلاعات الزامی است."
      }
    ],
    finalize: ({draft}) => ({email: draft.email, verified: true}),
    labels: {incomplete: "ابتدا همهٔ مراحل را تکمیل کنید."}
  },
  prop_customFormFormOptions: {prop_runFetch: false}
}, {
  VALUE_CHANGE: (_event, args) => console.log("نتیجهٔ نهایی", args.NAME, args.VALUE),
  SUBMIT: (_event, args) => console.log(new FormData(args.FORM!).get("verifiedAccount"))
});
document.querySelector<HTMLElement>("#app")!.append(form.getElement());
```

### تنظیمات و قرارداد مرحله

| گزینه | قرارداد |
|---|---|
| `name` | نام غیرخالی مقدار نهایی؛ باید با نام فیلدهای معمولی متفاوت باشد. |
| `groupId` | اختیاری؛ شناسهٔ یک گروه خالی و فعال برای نمایش خود stepper. این گروه بالای فیلدهای معمولی و خارج از فرم HTML قرار می‌گیرد تا دادهٔ موقت ارسال نشود. گروه هدف نباید `canDisable` یا `disable` داشته باشد. |
| `initialDraft` | آبجکت اولیهٔ JSON‌پذیر؛ پیش‌فرض `{}`. در reset دوباره از آن snapshot ساخته می‌شود. |
| `steps` | آرایهٔ غیرخالی مراحل با `id` غیرخالی و یکتا، `title` و `description` اختیاری. |
| `steps[].render(context)` | یک `HTMLElement` یا `CoreReactive.App` برمی‌گرداند؛ هنگام ورود به مرحله اجرا می‌شود. |
| `steps[].validate({draft, signal})` | اختیاری و sync/async؛ `void` یا رشتهٔ خالی یعنی موفقیت، پیام غیرخالی یا exception یعنی توقف در همان مرحله. |
| `finalize({draft, signal})` | اختیاری و sync/async؛ نتیجهٔ JSON‌پذیر نهایی را می‌سازد. در نبود آن، کل draft ثبت می‌شود. خطا باعث توقف و امکان تلاش دوباره می‌شود. |
| `labels.incomplete` | متن اختیاری جلوگیری از ارسال پیش از تکمیل مراحل. متن کنترل‌های سفارشی را خود مصرف‌کننده تعیین می‌کند. |

| عضو context رندر | رفتار |
|---|---|
| `stepId` | شناسهٔ مرحلهٔ جاری. |
| `draft` | snapshot مستقل از دادهٔ موقت؛ برای خواندن است. تغییر مستقیم حتی در آبجکت‌های تو در تو، state را تغییر نمی‌دهد. |
| `updateDraft(patch)` | ادغام سطح اول داده؛ برای تغییر آبجکت تو در تو، همان آبجکت را کامل جایگزین کنید. عملیات async جاری لغو و نتیجهٔ قبلی نامعتبر می‌شود. |
| `next(): Promise<boolean>` | اعتبارسنجی و انتقال به بعد یا ثبت نتیجهٔ آخر؛ `true` برای موفقیت. درخواست تکراری هنگام busy پذیرفته نمی‌شود. |
| `previous()` | برگشت به مرحلهٔ قبل، لغو عملیات جاری و نیاز به تأیید دوبارهٔ مراحل بعدی. |
| `setError(message)` / `clearError()` | تنظیم/پاک کردن پیام مرحله و لغو عملیات جاری. برای خطایی که باید عبور از مرحله را متوقف کند، در `validate` هم شرط را بررسی کنید. |
| `busy` | getter وضعیت اعتبارسنجی/نهایی‌سازی؛ برای binding واکنشی و غیرفعال‌کردن کنترل‌های سفارشی باید state را در UI خود مدیریت کنید. |
| `signal` | با خروج از مرحله، reset یا dispose لغو می‌شود؛ برای listenerها و درخواست‌های وابسته به عمر محتوای مرحله. |
| `onCleanup(fn)` | آزادسازی کامپوننت، subscription و منابع هنگام خروج/reset/dispose. مثلاً `context.onCleanup(() => child.dispose())`. |

`signal` در `validate` و `finalize` مخصوص همان عملیات است و با تغییر draft، previous، reset، بازسازی فرم یا dispose لغو می‌شود. نتیجهٔ عملیات قدیمی حتی اگر به لغو توجه نکند، اعمال نمی‌شود. callbackهای context مرحلهٔ قبلی نیز پس از خروج اثری ندارند. در `render` فقط UI و handler بسازید؛ درخواست شبکه، اعتبارسنجی و `next()` را به اقدام کاربر یا callback مخصوص تأیید منتقل کنید.

### ارسال، ویرایش مجدد و چرخهٔ عمر

- Stepper داخل کادر `componentForm` داخلی و در نتیجه داخل عنصر اصلی `componentCustomForm` قرار دارد. برای حفظ جداسازی draft، از ناحیهٔ `prop_formBefore` پیش از عنصر بومی `form` استفاده می‌شود؛ این ناحیه بخشی از ظاهر فرم است ولی داده‌ها و markerهای اعتبارسنجی آن وارد ارسال فرم نمی‌شوند.
- یک نمونهٔ `componentStepper` در طول اجرای مراحل حفظ می‌شود. بدنهٔ مرحلهٔ جاری فقط محتوای برگردانده‌شده از `render(context)` را نمایش می‌دهد و پیام خطا بالای آن قرار می‌گیرد؛ بدنه در حالت خطا نیز برای اصلاح داده قابل مشاهده است. دکمهٔ پیش‌فرض بعدی، قبلی یا بازنشانی ساخته نمی‌شود. مصرف‌کننده کنترل‌ها و زمان فراخوانی `context.next()` و `context.previous()` را تعیین می‌کند؛ برای بازنشانی از `form.call_resetStepper()` استفاده کنید. تغییر draft یا وضعیت busy، callback رندر را دوباره اجرا نمی‌کند.
- ورودی‌های مراحل بیرون از `form` داخلی رندر می‌شوند؛ حتی داشتن `name` باعث ورود draft به `FormData` نمی‌شود. به آن‌ها `form` مرتبط با فرم والد ندهید. `required` و validation بومی آن‌ها جای `validate` مرحله را نمی‌گیرد.
- تا تکمیل فرایند، مسیر عادی ارسال، callback `SUBMIT`، controller و fetch خودکار فرم مسدود هستند. آخرین نتیجه فقط پس از تأیید فعال می‌شود. ساخت مستقیم `FormData` صرفاً مقدارهای فعال را برمی‌گرداند و اعتبارسنجی اجرا نمی‌کند؛ ارسال را از مسیر کامپوننت انجام دهید.
- پس از برگشت، تغییر داده یا reset، آخرین مقدار تأییدشده در حافظهٔ والد حفظ می‌شود، اما از payload کنار گذاشته و ارسال تا تأیید مجدد مسدود می‌شود. برای خواندن وضعیت جاری از `call_getStepperState()` استفاده کنید؛ `VALUE_CHANGE` فقط ثبت موفق نتیجه را اعلام می‌کند.
- draft و نتیجه باید فقط JSON باشند: string، عدد متناهی، boolean، null، آرایه و آبجکت ساده. فایل، Date، callback، undefined و ارجاع حلقوی پشتیبانی نمی‌شوند. اعتبارسنجی سرور همچنان باید مستقل اجرا شود.
- `prop_customFormValues` به‌صورت خودکار تأیید قبلی مراحل را بازسازی نمی‌کند. برای شروع از دادهٔ موجود، `initialDraft` بدهید و مراحل را دوباره تأیید کنید.
- تغییر propهایی که فرم را بازسازی می‌کنند، از جمله mode، groups، values، form options و تنظیمات stepper، فرایند را با `initialDraft` از ابتدا می‌سازد؛ برای تغییر draft در همان اجرا از context استفاده کنید.
- این تنظیم در `call_getSchema()` ذخیره نمی‌شود؛ پس از import ساختار، callbackهای مراحل را از تنظیمات runtime برنامه تأمین کنید. Stepper فقط در صورت فعال بودن این قابلیت در `RUN` بارگذاری می‌شود.

## اعتبارسنجی فیلدها (validation)

هر فیلد می‌تواند علاوه بر `required`، تنظیمات JSON‌پذیر `validation` داشته باشد. قوانین با موتور `Validators` پروژه اجرا می‌شوند و خطاها وارد مسیر اعتبارسنجی `componentForm` داخلی می‌شوند. در `RUN`، وجود خطا اجرای `SUBMIT`، فراخوانی controller و درخواست HTTP خودکار را متوقف می‌کند.

```ts
const form = createCustomForm({
  prop_customFormMode: "RUN" as any,
  prop_customFormGroups: [{
    id: "account", title: "حساب کاربری", fields: [
      {
        id: "email", name: "email", label: "ایمیل", type: "INPUT" as any,
        required: true,
        validation: {
          enabled: true,
          requiredMessage: "وارد کردن ایمیل الزامی است",
          rules: [
            {type: "email", message: "آدرس ایمیل معتبر وارد کنید"},
            {type: "maxLength", params: {max: 120}, message: "حداکثر {{max}} نویسه مجاز است"}
          ]
        }
      },
      {
        id: "age", name: "age", label: "سن", type: "INPUT" as any,
        validation: {rules: [
          {type: "min", params: {min: 18}},
          {type: "max", params: {max: 120}}
        ]}
      },
      {
        id: "agreement", name: "agreement", label: "پذیرش شرایط", type: "CHECKBOX" as any,
        validation: {rules: [{type: "accepted", message: "پذیرش شرایط الزامی است"}]}
      }
    ]
  }],
  prop_customFormFormOptions: {prop_runFetch: false}
}, {
  SUBMIT: (_event, args) => console.log(new FormData(args.FORM!))
});
```

### تنظیمات هر فیلد

| گزینه | نوع / پیش‌فرض | رفتار |
|---|---|---|
| `required` | `boolean` / `false` | تنها تنظیم اجباری بودن فیلد است؛ برای همهٔ نوع‌های فیلد پشتیبانی می‌شود. |
| `validation.enabled` | `boolean` / `true` | اجرای `validation.rules` را کنترل می‌کند. `false` بودن، `required` را غیرفعال نمی‌کند. |
| `validation.requiredMessage` | `string` / پیام پیش‌فرض | پیام خطای اجباری بودن فیلد. |
| `validation.rules` | آرایه / `[]` | قوانین قابل اجرا برای مقدار فیلد؛ ترتیب آن‌ها حفظ می‌شود. |
| `rules[].type` | نام قانون | یکی از قوانین جدول زیر. |
| `rules[].params` | مطابق نوع قانون | فقط برای قوانین پارامتردار الزامی است. |
| `rules[].message` | `string` / پیام پیش‌فرض | متن سفارشی خطا؛ `{{min}}`، `{{max}}` و `{{accept}}` با پارامتر همان قانون جایگزین می‌شوند. |

نبودن `validation`، سازگاری با فیلدهای قبلی را حفظ می‌کند. پیام سفارشی خالی یا فقط شامل فاصله، از پیام پیش‌فرض استفاده می‌کند. پیام‌های پیش‌فرض فارسی و انگلیسی هستند؛ حتی پیش از بارگذاری دیکشنری زبان نیز خطا پیام غیرخالی دارد و ارسال را متوقف می‌کند.

### قوانین موجود

| `type` | `params` | نوع‌های فیلد | معنی |
|---|---|---|---|
| `email` | ندارد | `INPUT`, `TEXTAREA` | بررسی قالب ایمیل با اعتبارسنج موجود پروژه. |
| `minLength` | `{min: number}` | `INPUT`, `TEXTAREA` | حداقل طول رشته بر مبنای `String.length`. |
| `maxLength` | `{max: number}` | `INPUT`, `TEXTAREA` | حداکثر طول رشته. |
| `min` | `{min: number}` | `INPUT` | حداقل مقدار عددی؛ رشتهٔ عددی نیز پذیرفته می‌شود، مقدار غیرعددی رد می‌شود. |
| `max` | `{max: number}` | `INPUT` | حداکثر مقدار عددی. |
| `accepted` | ندارد | `CHECKBOX` | فقط مقدار boolean برابر `true` معتبر است. |
| `minItems` | `{min: number}` | `SELECT`, `ACL`, `FILE`, `TABLE_EDIT` | حداقل تعداد انتخاب، فایل یا ردیف؛ آرایهٔ خالی تعداد صفر دارد. |
| `maxItems` | `{max: number}` | `SELECT`, `ACL`, `FILE`, `TABLE_EDIT` | حداکثر تعداد انتخاب، فایل یا ردیف. |
| `minDate` | `{min: number}` | `DATE` | حد پایین تاریخ به شکل timestamp یونیکس **بر حسب ثانیه**. |
| `maxDate` | `{max: number}` | `DATE` | حد بالای تاریخ بر حسب ثانیه. |
| `maxFileSize` | `{max: number}` | `FILE` | حداکثر حجم **هر فایل** بر حسب بایت؛ مجموع حجم فایل‌ها نیست. |
| `fileAccept` | `{accept: string}` | `FILE` | فهرست پسوند یا MIME جداشده با ویرگول؛ مانند `.pdf,image/*,application/json`. |

پارامترهای طول، تعداد و حجم باید عدد صحیح نامنفی باشند؛ حدود عدد و تاریخ باید عدد متناهی باشند. حدها شامل مقدار مرزی هستند. برای `RADIO`، اجباری بودن با `required` تنظیم می‌شود.

نمونهٔ تنظیم برای فیلدهای مرکب:

```ts
const attachments = {
  id: "files", name: "files", label: "پیوست‌ها", type: "FILE" as any,
  props: {prop_maxCount: 3},
  validation: {rules: [
    {type: "minItems", params: {min: 1}},
    {type: "maxItems", params: {max: 3}},
    {type: "maxFileSize", params: {max: 2 * 1024 * 1024}},
    {type: "fileAccept", params: {accept: ".pdf,image/*"}}
  ]}
};

const items = {
  id: "items", name: "items", label: "اقلام", type: "TABLE_EDIT" as any,
  props: {prop_columns: [{id: "title", title: "عنوان", type: "text"}]},
  validation: {rules: [{type: "minItems", params: {min: 1}}]}
};

const date = {
  id: "date", name: "date", label: "تاریخ", type: "DATE" as any,
  validation: {rules: [{type: "minDate", params: {min: 1_800_000_000}}]}
};
```

### رفتار اجرا و ارسال

- قوانین در ساخت فیلد و با تغییر مقدار به‌صورت هم‌زمان اجرا می‌شوند. خطاها زیر همان فیلد نمایش داده می‌شوند؛ `aria-invalid` و ارتباط با پیام خطا برای کنترل‌های موجود نیز تنظیم می‌شود.
- `required` مقدارهای `null`، `undefined`، رشتهٔ خالی یا فقط فاصله، آرایهٔ خالی و `false` را نامعتبر می‌داند؛ عدد صفر معتبر است. برای چک‌باکس، اجباری بودن به معنی الزام به تأیید است.
- در فیلد اختیاریِ خالی، قوانین قالب ایمیل، طول، عدد و تاریخ خطا نمی‌دهند. برای اجباری کردن ورودی، `required: true` بگذارید. `minItems` تعداد صفر را هم بررسی می‌کند و `accepted` همیشه الزام به تأیید دارد.
- برای `SELECT` و `ACL`، آرایهٔ انتخاب‌ها؛ برای `TABLE_EDIT`، آرایهٔ ردیف‌ها؛ برای `DATE`، مقدار واقعی تاریخ پس از اعمال preset؛ و برای `FILE`، آرایهٔ `VALID_FILES` بررسی می‌شود. مقدار فایل از JSON بازسازی نمی‌شود و انتخاب فایل در شروع خالی است.
- خطاهای گروه دارای `disable: true` در جلوگیری از ارسال شرکت نمی‌کنند؛ با فعال‌کردن دوباره، اعتبارسنجی همان مقادیر برقرار است.
- خلاصهٔ خطاها از تنظیم `prop_customFormFormOptions.prop_showErrorStepper` فرم داخلی پیروی می‌کند. خطاهای هر فیلد به‌صورت مستقل زیر آن نمایش داده می‌شوند.
- اگر `validation` تعیین شده باشد، بر تنظیمات قدیمی `props.prop_hasRules`، `props.prop_listRules` و `props.prop_msgRules` در حالت اجرا اولویت دارد؛ validator تکراری ساخته نمی‌شود. بدون `validation`، مسیر قدیمی همچنان برقرار است.

### تنظیم از فرم‌ساز و ذخیره در JSON

در `EDIT`، داخل بدنهٔ هر گروه بخش بازشوندهٔ **اعتبارسنجی فیلدها** وجود دارد. فیلد را باز کنید، اجباری بودن و پیام آن را تنظیم کنید، سپس قوانین را اضافه یا حذف کنید. فهرست نوع قانون متناسب با نوع همان فیلد محدود می‌شود. خاموش کردن «فعال‌سازی قوانین اعتبارسنجی» قواعد را حفظ می‌کند تا بتوانید دوباره فعالشان کنید.

تغییر تنظیمات رویداد `TEMPLATE_CHANGE` را با `GROUPS` جدید منتشر می‌کند. جابه‌جایی فیلد، تغییر عنوان یا تنظیمات layout، `required` و `validation` را برای همان شناسهٔ فیلد حفظ می‌کند. در `EDIT`، قوانین جدید روی مقدار نمونه اجرا نمی‌شوند و مانع ویرایش یا ذخیرهٔ ساختار فرم نیستند؛ اجرای آن‌ها مربوط به `RUN` است.

`call_getSchema()` و `call_setSchema()` قوانین، پارامترها و پیام‌ها را با همان schema نسخهٔ `1` ذخیره و بازیابی می‌کنند. برای تعریف قوانین از اشیای سادهٔ بالا استفاده کنید؛ نمونهٔ کلاس Validator، callback و تابع در JSON قابل ذخیره نیست. نوع قانون ناشناخته، پارامتر نامعتبر یا قانون ناسازگار با نوع فیلد هنگام وارد کردن schema رد می‌شود و فرم قبلی تغییر نمی‌کند.

قوانین فعلی هم‌زمان و مستقل برای هر فیلد هستند؛ اعتبارسنجی async، وابسته به فیلد دیگر و اعتبارسنجی تک‌تک سلول‌های جدول در این API ارائه نشده است.

## دانلود و آپلود schema

در header دو دکمهٔ **دانلود** و **آپلود** با آیکون‌های `MenuDownload` و `MenuUpload` قرار دارند (در هر دو حالت `EDIT` و `RUN`). دانلود فایل `custom-form-schema.json` را تولید می‌کند. آپلود فایل `.json` را پیش از جایگزینی گروه‌ها اعتبارسنجی می‌کند؛ فایل نامعتبر پیام خطا نشان می‌دهد و فرم فعلی را تغییر نمی‌دهد. حداکثر حجم فایل ۲ مگابایت است.

```json
{
  "version": 1,
  "groups": [{
    "id": "group-1", "title": "اطلاعات", "columns": 1,
    "fields": [{"id": "field-1", "name": "title", "label": "عنوان", "type": "INPUT", "required": true}]
  }]
}
```

نوع فیلد، شناسه‌ها و نام‌های یکتا، عنوان، ستون‌بندی، گزینه‌ها و تنظیمات بررسی می‌شوند. schema شامل ساختار گروه‌ها، تنظیمات فیلدها و مقادیر پیش‌فرض است؛ داده‌های جاری کاربر، callbackها و آیکون‌های runtime ذخیره نمی‌شوند. آپلود موفق مقادیر فرم قبلی را پاک می‌کند، با حالت فعلی رندر می‌شود و رویداد `TEMPLATE_CHANGE` را منتشر می‌کند. حالت `EDIT/RUN` و تنظیمات ارسال شبکه از فایل تغییر نمی‌کنند.

API مستقیم:

```ts
const schema = customForm.call_getSchema();
customForm.call_setSchema(JSON.parse(json)); // throws on invalid schema
```

## Propها و callbackها

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_customFormMode` | `EDIT \| RUN` | `EDIT` | حالت ویرایش schema یا اجرای فرم. |
| `prop_showBtnSubmit` | `boolean` | `true` | ساخت دکمهٔ submit؛ با `false` دکمه ساخته نمی‌شود و والد می‌تواند `fn_submit()` را فراخوانی کند. |
| `prop_customFormGroups` | `CustomFormGroup[]` | `[]` | گروه‌ها، تعداد ستون و فیلدهای فرم. |
| `prop_customFormValues` | `Record<string, unknown>` | `{}` | مقدارهای آغازین بر اساس `name` فیلد. |
| `prop_customFormFormOptions` | بخشی از گزینه‌های Form | `{prop_runFetch:false}` | تنظیمات submit و ظاهر فرم داخلی. |
| `prop_customFormLayoutClass` | `string[]` | `[]` | کلاس‌های layout. |
| `prop_customFormLayoutStyles` | `Record<string,string>` | `{}` | styleهای layout. |

`VALUE_CHANGE` مقدار تغییرکرده را در `FIELD_ID`, `NAME`, `VALUE` می‌دهد؛ `TEMPLATE_CHANGE` گروه‌ها را در `GROUPS` می‌دهد؛ `SUBMIT` فیلد form و دادهٔ اضافی را گزارش می‌کند.

## غیرفعال‌سازی گروه‌ها برای جست‌وجو

هر `CustomFormGroup` دو گزینهٔ اختیاری با پیش‌فرض `false` دارد:

| گزینه | کاربرد |
|---|---|
| `canDisable` | در حالت `RUN`، چک‌باکس بدون عنوان کنترل `disable` را پیش از عنوان گروه نمایش می‌دهد. در `EDIT`، چک‌باکس بدون عنوان پیش از ورودی عنوان این قابلیت را تنظیم می‌کند. |
| `disable` | بدنهٔ گروه را کم‌رنگ و غیرقابل تعامل می‌کند؛ تمام فیلدهای آن، از جمله ورودی‌های مخفی، از `FormData` و اعتبارسنجی submit خارج می‌شوند. مستقل از `canDisable` اعمال می‌شود. |

```ts
{
  id: "optional-filters",
  title: "فیلترهای اختیاری",
  canDisable: true,
  disable: false,
  fields: [
    {id: "query", name: "query", label: "عبارت جست‌وجو", type: "INPUT" as any}
  ]
}
```

چک‌بودن کنترل اجرایی یعنی گروه فعال است (`disable: false`) و برداشتن تیک، گروه را غیرفعال می‌کند (`disable: true`). تغییر هر یک از این دو گزینه از طریق `TEMPLATE_CHANGE` در `GROUPS` گزارش می‌شود. تغییر وضعیت، مقادیر واردشده و وضعیت باز یا بسته بودن collapse را حفظ می‌کند؛ فعال‌کردن دوباره، همان مقادیر را به ارسال برمی‌گرداند. در `EDIT`، بدنه برای ویرایش ساختار در دسترس می‌ماند. دادهٔ اضافی صریح در `prop_customFormFormOptions.prop_data` همچنان مستقل از فیلدهای گروه ارسال می‌شود.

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
    {id: "contact", name: "contact", label: "Contact method", type: "RADIO" as any, options: [{label: "Email", value: "email"}, {label: "Phone", value: "phone"}]},
    {
      id: "roles", name: "roles", label: "Roles", type: "ACL" as any,
      value: [{id: "viewer", name: "Viewer"}],
      props: {prop_type: "static", prop_list: [{id: "viewer", name: "Viewer"}, {id: "editor", name: "Editor"}]}
    },
    {
      id: "effective-date", name: "effectiveDate", label: "Effective date", type: "DATE" as any,
      value: Math.floor(Date.now() / 1000), props: {prop_type: "gregorian"}
    }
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
    {id: "preferences", title: "Preferences", canDisable: true, disable: false, fields: [
      {id: "contact", name: "contact", label: "Contact method", type: "RADIO" as any, options: [{label: "Email", value: "email"}, {label: "Phone", value: "phone"}]},
      {id: "topics", name: "topics", label: "Topics", type: "SELECT" as any, options: [{label: "Design", value: "design"}, {label: "Engineering", value: "engineering"}]},
      {
        id: "roles", name: "roles", label: "Roles", type: "ACL" as any,
        value: [{id: "viewer", name: "Viewer"}],
        props: {
          prop_type: "static",
          prop_list: [{id: "viewer", name: "Viewer"}, {id: "editor", name: "Editor"}],
          prop_multiSelect: true
        }
      },
      {
        id: "effective-date", name: "effectiveDate", label: "Effective date", type: "DATE" as any,
        value: Math.floor(Date.now() / 1000),
        props: {prop_type: "solar"}
      }
    ]}
  ],
  prop_customFormFormOptions: {prop_runFetch: false, prop_btnSubmit: {prop_title: "Preview submit"}}
}, {
  VALUE_CHANGE: (_event, dataArgs) => console.log("Changed value", dataArgs.NAME, dataArgs.VALUE),
  SUBMIT: (_event, dataArgs) => console.log("Submitted", dataArgs.FORM ? Object.fromEntries(new FormData(dataArgs.FORM).entries()) : {})
});
document.querySelector<HTMLElement>("#app")!.append(form.getElement());
```

`VALUE_CHANGE` مقدار بومی فیلد را می‌دهد: آرایهٔ `{id, name}` برای `ACL` و timestamp ثانیه‌ای برای `DATE`. در `FormData`، ورودی مخفی `ACL` آرایه را به رشتهٔ JSON تبدیل می‌کند و ورودی مخفی `DATE` timestamp را به شکل رشته می‌فرستد. در حالت `ACL` سروری، تنظیمات درخواست را در `props` قرار دهید؛ فرم هنگام ساخت فیلد، درخواست ACL را به‌طور مستقل اجرا می‌کند.

## منابع

- [Lazy framework](../../../README.md#lazy-loading) · [Component discovery](../../../../mcp/component-discovery.md)

## HELPER METHODS

این جدول متدهای اختصاصی‌ای را نشان می‌دهد که مصرف‌کننده مستقیماً روی نمونه فراخوانی می‌کند. متدهای عمومی مشترک مانند `get`, `set`, `getElement`, `getReactiveElement` و `dispose` در اینجا تکرار نمی‌شوند؛ callbackها در بخش EVENTS مستند شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| `fn_submit(event?)` | ارسال از والد | انتظار برای آماده شدن فرم، اعتبارسنجی و اجرای مسیر فعلی ارسال؛ پس از dispose بدون عملیات. | `Event` اختیاری | `Promise<void>` |
| `fn_checkValidation()` | بررسی اعتبارسنجی | دریافت همهٔ خطاهای فعلی بدون ارسال فرم یا اجرای درخواست. | — | `Promise<{status: boolean; errors: string[]}>` |
| `call_getContext()` | context زندهٔ فرم | دریافت `form` و فیلدهای رندرشده در `fields[name]`. | — | `CustomFormContext` |
| `fn_setInputValue(name, value)` | تغییر Input | تغییر ساکت مقدار INPUT بدون بازسازی فرم؛ برای انواع دیگر از context استفاده کنید. | `string`, `string` | `void` |
| `call_getSchema()` | دریافت schema | snapshot مستقل و JSON‌پذیر ساختار فرم. | — | `CustomFormSchema` |
| `call_setSchema(schema)` | بارگذاری schema | اعتبارسنجی و جایگزینی گروه‌ها؛ در صورت نامعتبر بودن خطا می‌دهد. | `unknown` | `void` |
| `call_getStepperState()` | وضعیت مراحل | snapshot شامل `index` صفرمبنا، `stepId`, `busy`, `completed`, `error`, `draft`؛ بدون اجرای فعال `null`. | — | `CustomFormStepperState \| null` |
| `call_resetStepper()` | شروع دوباره | لغو عملیات و بازگشت به اولین مرحله با `initialDraft`؛ ارسال تا تکمیل دوباره مسدود می‌شود. | — | `void` |

## EVENTS

callbackها با امضای `(event, dataArgs, componentArgs)` اجرا می‌شوند. `dataArgs` دادهٔ رخداد و `componentArgs` مقادیر propهایی است که در تنظیم callback تعریف شده‌اند.

همهٔ رویدادهای جدول زیر، `dataArgs.CONTEXT` را نیز دارند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| `TEMPLATE_CHANGE` | تغییر قالب | پس از تغییر قالب فرم فراخوانی می‌شود. | `dataArgs.GROUPS` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `VALUE_CHANGE` | تغییر مقدار | پس از ثبت مقدار جدید فرم فراخوانی می‌شود. | `dataArgs.FIELD_ID`<br>`dataArgs.NAME`<br>`dataArgs.VALUE`<br>`dataArgs.PREVIOUS_VALUE`<br>`dataArgs.SOURCE` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `FIELD_EVENT` | رویداد فیلد | CHANGE یکسان برای فیلدهای معمولی و OPEN/ACCEPT/CANCEL/CLEAR برای ACL. | `dataArgs.FIELD_ID`<br>`dataArgs.NAME`<br>`dataArgs.EVENT`<br>`dataArgs.DATA` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `SUBMIT` | ارسال فرم | در ارسال دستی، پس از عبور از اعتبارسنجی فرم فراخوانی می‌شود. | `dataArgs.URL`<br>`dataArgs.FORM`<br>`dataArgs.EXTRA_DATA` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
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

## لینک‌های مرتبط

این بخش مسیرهای قابل استفاده برای مطالعهٔ مستندات و دریافت metadata یا source نسخهٔ منتشرشده را نگه می‌دارد.

### مستندات مصرف‌کننده

- [راهنمای lazy framework](../../../README.md#lazy-loading) — بارگذاری component و metadata مسیر.
- [فهرست کامپوننت‌ها](../../README.md) — پیدا کردن راهنماهای مرتبط.
- [راهنمای component discovery برای MCP](../../../../mcp/component-discovery.md) — قرارداد manifest و discovery.

### منابع MCP

- سند همین component: `component-manager://consumer-docs/consumer.components.fetch.form.custom-form`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentCustomForm/props` |
| `methods` | `component-manager://source/components/componentCustomForm/methods` |
| `schemas` | `component-manager://source/components/componentCustomForm/schemas` |
| `main` | `component-manager://source/components/componentCustomForm/main` |
| `definition` | `component-manager://source/components/componentCustomForm/definition` |
