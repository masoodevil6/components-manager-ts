# Table Edit (`componentTableEdit`)

جدول ورود داده بر پایهٔ `ComponentTableResponsible`؛ هر ستون یک ورودی دارد و در موبایل همان ورودی‌ها در کارت‌های ردیف نمایش داده می‌شوند.

```ts
import {Framework} from "component-manager/lazy/framework";

const TableEdit = await Framework.UI.Category.UI.Contents.TableEdit.load();
const table = TableEdit({
    prop_columns: [
        {id: "name", title: "نام", type: "text", required: true},
        {id: "quantity", title: "تعداد", type: "number", defaultValue: 1, min: 0},
        {id: "active", title: "فعال", type: "checkbox", defaultValue: false},
        {id: "role", title: "نقش", type: "select", options: [
            {id: "editor", name: "ویرایشگر"},
            {id: "viewer", name: "بیننده"},
        ]},
    ],
    prop_data: [{id: "person-1", name: "علی", quantity: 2, active: true, role: "editor"}],
}, {
    CELL_CHANGE: (_event, {rowId, columnId, value, previousValue}) => {},
    DATA_CHANGE: (_event, {rows}) => {},
});

document.body.append(table.getElement());
const {status, errors} = table.fn_checkValidate();
if (status) console.log(table.call_getData());
else console.log(errors);
```

نوع‌های آماده: `text`، `number`، `email`، `checkbox`، `select` و `date`. تاریخ از `ComponentInputDate` استفاده می‌کند و مقدار آن Unix timestamp بر حسب ثانیه یا `null` است. برای نوع سفارشی، سازنده را در `prop_editors` با همان نام ثبت کنید.

هر ستون `id`، `title` و `type` دارد و می‌تواند `width`، `defaultValue`، `readOnly`، `required`، `validation`، `validationType`، `min`، `max`، `options` و `props` داشته باشد. `props` تنظیمات کامپوننت ورودی را دریافت می‌کند؛ مقدار، نوع و وضعیت غیرفعال ورودی توسط جدول مدیریت می‌شوند. تعریف ستون‌ها را می‌توان به JSON تبدیل کرد؛ سازنده‌های سفارشی در registry جداگانه قرار می‌گیرند.

هر ردیف باید `id` متنی، یکتا و ثابت داشته باشد؛ سلول‌ها مقدار متنی، عددی، بولی یا `null` می‌پذیرند. شناسهٔ ستون نمی‌تواند `id` یا شناسه‌های رزروشدهٔ داخلی باشد. مقدار پیش‌فرض فقط برای فیلدهای غایب اعمال می‌شود؛ مقدار صریح `null` حفظ می‌شود.

| Prop | پیش‌فرض | کاربرد |
| --- | --- | --- |
| `prop_columns` | `[]` | تعریف ستون‌ها |
| `prop_data` | `[]` | دادهٔ ردیف‌ها؛ تغییر خارجی نیز به ورودی‌ها منتقل می‌شود |
| `prop_editors` | `{}` | registry ورودی‌های سفارشی |
| `prop_readOnly` | `false` | غیرفعال‌کردن ویرایش و عملیات ردیف‌ها |
| `prop_allowAdd` | `true` | فعال‌بودن افزودن ردیف |
| `prop_allowDelete` | `true` | فعال‌بودن حذف ردیف |
| `prop_hasBtnAdd` | `true` | نمایش دکمهٔ «افزودن ردیف»؛ مستقل از مجوز اجرای افزودن در `prop_allowAdd` |
| `prop_hasOptionDelete` | `true` | نمایش گزینهٔ حذف در options ردیف‌های `ComponentTableResponsible`؛ مستقل از مجوز اجرای حذف در `prop_allowDelete` |
| `prop_viewMode` | `auto` | `auto`، `table` یا `cards` |
| `prop_mobileBreakpoint` | `null` | آستانهٔ موبایل؛ پیش‌فرض داخلی ۷۶۸ پیکسل |
| `prop_rowOptions` | `[]` | عملیات سفارشی هر ردیف مطابق قرارداد [Table Responsible](./table-responsible.md) |
| `prop_size` | `Sizes.M` | مقیاس اندازهٔ جدول و کنترل‌های آن؛ مطابق قرارداد Table Responsible |

متدها:

- `call_getData()` کپی مستقل داده‌ها را برمی‌گرداند.
- `call_setData(rows)` داده‌ها را پس از بررسی شناسه‌ها جایگزین می‌کند.
- `call_addRow(values?)` ردیف جدید می‌سازد و شناسه را برمی‌گرداند؛ در صورت غیرفعال‌بودن `null` برمی‌گرداند.
- `call_deleteRow(rowId)` ردیف را با شناسه حذف می‌کند و نتیجهٔ بولی می‌دهد.
- `call_validate()` همهٔ ردیف‌ها و قوانین ستون‌ها را بررسی می‌کند، خطاها را در سلول نمایش می‌دهد و آرایهٔ `{rowId, columnId, message}` برمی‌گرداند؛ یک سلول می‌تواند چند خطا داشته باشد.
- `fn_checkValidate()` اعتبارسنجی را اجرا می‌کند و `{status: boolean, errors: string[]}` برمی‌گرداند. `status` در نبود خطا `true` است؛ هر پیام خطا شامل شناسهٔ ردیف، عنوان ستون و متن خطاست. جدول خالی معتبر است و `errors: []` دارد.
- `dispose()` منابع جدول و ورودی‌ها را آزاد می‌کند.

رویدادهای `CELL_CHANGE`، `DATA_CHANGE`، `ROW_ADD` و `ROW_DELETE` تغییرهای کاربر و عملیات ردیف را گزارش می‌کنند. تنظیم داده از بیرون، رویداد تغییر کاربر تولید نمی‌کند. هنگام تایپ، ورودی فعال بازسازی نمی‌شود. ذخیره در سرور بر عهدهٔ مصرف‌کننده است.

متد عمومی `fn_checkValidate()` برای درخواست اعتبارسنجی از کامپوننت والد است؛ همگام اجرا می‌شود و نتیجه را مستقیماً برمی‌گرداند. ثبت callback در تنظیمات `Methods` لازم نیست. فراخوانی آن همهٔ ردیف‌ها و ستون‌ها را بررسی می‌کند و پیام‌های سلول‌ها و نشانگر اعتبارسنجی فرم را به‌روز می‌کند:

```ts
function saveFromParent() {
    const result = table.fn_checkValidate();
    // result: {status: boolean; errors: string[]}
    if (!result.status) {
        console.log(result.errors);
        return;
    }
    const rows = table.call_getData();
    // ارسال rows به سرور
}
```

برای نمونه، یک خروجی نامعتبر `{status: false, errors: ["person-1 / ایمیل: ایمیل معتبر وارد کنید"]}` است. در حالت معتبر خروجی `{status: true, errors: []}` است.

## اعتبارسنجی ستون‌ها

هر ستون از همان ساختار `validation` در [Custom Form](../../fetch/form/custom-form.md) استفاده می‌کند. قوانین روی مقدار هر سلول اجرا می‌شوند و تنظیمات، پیام‌ها و پارامترها در JSON حفظ می‌شوند:

```ts
prop_columns: [
    {
        id: "email", title: "ایمیل", type: "email", required: true,
        validation: {
            enabled: true,
            requiredMessage: "ایمیل الزامی است",
            rules: [{type: "email", message: "ایمیل معتبر وارد کنید"}],
        },
    },
    {
        id: "quantity", title: "تعداد", type: "number",
        validation: {rules: [
            {type: "min", params: {min: 1}, message: "حداقل {{min}} عدد وارد کنید"},
            {type: "max", params: {max: 100}},
        ]},
    },
    {
        id: "accepted", title: "تأیید", type: "checkbox",
        validation: {rules: [{type: "accepted", message: "تأیید الزامی است"}]},
    },
]
```

| نوع ستون | قوانین مجاز | پارامتر |
| --- | --- | --- |
| `text`، `email` | `email`، `minLength`، `maxLength`، `min`، `max` | طول و حداقل: `{min: number}`؛ حداکثر: `{max: number}`؛ ایمیل بدون پارامتر |
| `number` | `min`، `max` | `{min: number}` یا `{max: number}` |
| `checkbox` | `accepted` | بدون پارامتر؛ فقط `true` معتبر است |
| `date` | `minDate`، `maxDate` | `{min: number}` یا `{max: number}`؛ Unix timestamp بر حسب ثانیه |
| `select` | فقط `required` | انتخاب تکی است؛ قوانین تعداد آیتم‌ها کاربرد ندارند |

`required` خارج از `validation` تعریف می‌شود. `validation.enabled: false` فقط قوانین آرایهٔ `rules` را متوقف می‌کند؛ `required` مستقل باقی می‌ماند. با ساختار جدید، `null`، متن خالی یا فقط فاصله و مقدار `false` برای فیلد الزامی نامعتبرند؛ عدد صفر معتبر است. قوانین قالب و بازه برای مقدار اختیاری خالی اجرا نمی‌شوند. نوع ستون `email` به‌تنهایی قانون ایمیل اضافه نمی‌کند؛ قانون را صریحاً در `rules` بنویسید.

پیام سفارشی با `message` تعریف می‌شود و می‌تواند `{{min}}` یا `{{max}}` داشته باشد. پیام خالی از پیام پیش‌فرض فارسی/انگلیسی استفاده می‌کند. قوانین ناسازگار با نوع ستون یا پارامتر نامعتبر هنگام ساخت/تغییر ستون رد می‌شوند؛ واردکردن schema در Custom Form نیز قوانین ستون‌ها را پیش از اعمال سند بررسی می‌کند.

خطای ستون دارای `validation` از ابتدا نمایش داده می‌شود و پس از تغییر سلول، تغییر خارجی داده، افزودن یا حذف ردیف به‌روز می‌شود. ورودی‌ها `aria-invalid` و ارتباط با پیام خطا دارند. `fn_checkValidate()` و `call_validate()` حتی ردیف‌هایی را که در نمای جاری نمایش داده نشده‌اند بررسی می‌کنند. درون `ComponentForm` یا Custom Form، خطاهای جدول از ابتدا در مسیر جلوگیری از ارسال فرم شرکت می‌کنند؛ در استفادهٔ مستقل، پیش از ذخیره نتیجهٔ `fn_checkValidate()` را بررسی کنید. حالت `readOnly` اعتبارسنجی داده را غیرفعال نمی‌کند؛ گروه غیرفعال Custom Form از اعتبارسنجی ارسال کنار گذاشته می‌شود.

برای سازگاری، ستون بدون `validation` رفتار قبلی `required` را دارد: فقط `null` و رشتهٔ خالی نامعتبرند و نمایش پیام با `call_validate()` آغاز می‌شود. حدود قدیمی `min` و `max` همچنان مستقل از قوانین جدید اجرا می‌شوند و با `validation.enabled` غیرفعال نمی‌شوند. برای جلوگیری از پیام تکراری، یک حد را هم‌زمان در تنظیم قدیمی و `rules` تعریف نکنید.

برای ادیتور سفارشی، `validationType` را از `text`، `number`، `email`، `checkbox`، `select` یا `date` تعیین کنید؛ این گزینه فقط معنای اعتبارسنجی را تعیین می‌کند و نوع ادیتور را تغییر نمی‌دهد. پیش‌فرض نوع سفارشی `text` است. برای مثال، `type: "customToggle", validationType: "checkbox"` امکان قانون `accepted` را می‌دهد. مقدار ادیتور همچنان باید scalar باشد.

اعتبارسنجی ستون، محتوای سلول‌ها را بررسی می‌کند. برای حداقل/حداکثر تعداد ردیف‌ها در Custom Form، `minItems`/`maxItems` را روی `validation` خود فیلد `TABLE_EDIT` قرار دهید.

## قرارداد ورودی سفارشی

```ts
prop_editors: {
    custom: ({rowId, column, value, disabled, onChange}) => {
        const element = document.createElement("input");
        element.value = String(value ?? "");
        element.disabled = disabled;
        const change = (event: Event) => onChange(element.value, event);
        element.addEventListener("input", change);
        return {
            getElement: () => element,
            setValue: (next) => {element.value = String(next ?? "");},
            dispose: () => element.removeEventListener("input", change),
        };
    },
}
```

`setValue` باید فقط مقدار نمایشی را همگام کند و `onChange` را فراخوانی نکند. جدول هنگام حذف سلول یا پایان عمر خود، `dispose` ورودی را فراخوانی می‌کند.

## لینک‌های مرتبط

این بخش مسیرهای قابل استفاده برای مطالعهٔ مستندات و دریافت metadata یا source نسخهٔ منتشرشده را نگه می‌دارد.

### مستندات مصرف‌کننده

- [راهنمای lazy framework](../../../README.md#lazy-loading) — بارگذاری component و metadata مسیر.
- [فهرست کامپوننت‌ها](../../README.md) — پیدا کردن راهنماهای مرتبط.
- [راهنمای component discovery برای MCP](../../../../mcp/component-discovery.md) — قرارداد manifest و discovery.

### منابع MCP

- سند همین component: `component-manager://consumer-docs/consumer.components.contents.table.table-edit`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentTableEdit/props` |
| `methods` | `component-manager://source/components/componentTableEdit/methods` |
| `types` | `component-manager://source/components/componentTableEdit/types` |
| `schemas` | `component-manager://source/components/componentTableEdit/schemas` |
| `main` | `component-manager://source/components/componentTableEdit/main` |
| `definition` | `component-manager://source/components/componentTableEdit/definition` |
