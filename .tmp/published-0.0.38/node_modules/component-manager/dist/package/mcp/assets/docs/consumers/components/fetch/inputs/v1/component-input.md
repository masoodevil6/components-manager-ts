# Input (`componentInput`)

فیلد متنی ورودی با label، دکمهٔ اختیاری و callbackهای تغییر، تمرکز و خروج از تمرکز.

## دسته‌بندی

**Fetch Components → Inputs → V1** (`fetch → inputs → v1`).

## استفادهٔ پایه با lazy loading

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountInput() {
  const createInput = await Framework.UI.Category.UI.Fetch.Inputs.V1.Input.load();
  const input = createInput({
    prop_name: "email",
    prop_value: "",
    prop_labelTitle: "Email",
    prop_placeholder: "name@example.com",
    prop_type: "email"
  }, {
    INPUT_CHANGE: (_event, _dataArgs, args) => console.log("Email:", args?.VALUE)
  });

  document.querySelector<HTMLElement>("#app")!.append(input.getElement());
}

void mountInput();
```

مقدار ورودی را با `prop_value` تنظیم کنید و تغییرات کاربر را از callback دریافت کنید؛ مقدار جاری در `componentArgs.VALUE` قرار دارد.

## نمونه‌ها: ورودی با آیکون و بدون آیکون

### بدون آیکون

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountInputWithoutIcon() {
  const createInput = await Framework.UI.Category.UI.Fetch.Inputs.V1.Input.load();
  const input = createInput({
    prop_name: "email",
    prop_value: "",
    prop_labelTitle: "Email",
    prop_placeholder: "name@example.com",
    prop_type: "email"
  }, {});

  document.querySelector<HTMLElement>("#app")!.append(input.getElement());
}

void mountInputWithoutIcon();
```

### با آیکون

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountInputWithIcon() {
  const [createInput, searchIcon] = await Promise.all([
    Framework.UI.Category.UI.Fetch.Inputs.V1.Input.load(),
    Framework.Icons.FileSearch.load()
  ]);
  const input = createInput({
    prop_name: "search",
    prop_value: "",
    prop_labelTitle: "Search",
    prop_placeholder: "Search...",
    prop_icon: searchIcon
  }, {});

  document.querySelector<HTMLElement>("#app")!.append(input.getElement());
}

void mountInputWithIcon();
```

بدون آیکون، در RTL گوشه‌های راست و در LTR گوشه‌های چپ صاف می‌مانند. با آیکون، سمت صاف بر اساس جهت جابه‌جا می‌شود: در LTR سمت راست و در RTL سمت چپ.

## HELPER METHODS

این جدول متدهای اختصاصی‌ای را نشان می‌دهد که مصرف‌کننده مستقیماً روی نمونه فراخوانی می‌کند. متدهای عمومی مشترک مانند `get`, `set`, `getElement`, `getReactiveElement` و `dispose` در اینجا تکرار نمی‌شوند؛ callbackها در بخش EVENTS مستند شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| — | بدون متد کمکی اختصاصی | این کامپوننت متد helper اختصاصی برای فراخوانی مستقیم ندارد. | — | — |

## EVENTS

callbackها با امضای `(event, dataArgs, componentArgs)` اجرا می‌شوند. `dataArgs` دادهٔ رخداد و `componentArgs` مقادیر propهایی است که در تنظیم callback تعریف شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| `INPUT_CHANGE` | تغییر ورودی | هنگام تغییر مقدار ورودی فراخوانی می‌شود. | `componentArgs.VALUE (مقدار فعلی)` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `INPUT_FOCUS` | تمرکز ورودی | هنگامی که ورودی تمرکز می‌گیرد فراخوانی می‌شود. | `componentArgs.VALUE (مقدار فعلی)` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `INPUT_BLUR` | خروج از ورودی | هنگامی که ورودی تمرکز را از دست می‌دهد فراخوانی می‌شود. | `componentArgs.VALUE (مقدار فعلی)` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `CLICK_BUTTON` | کلیک دکمه | پس از کلیک روی دکمهٔ همراه ورودی فراخوانی می‌شود. | `componentArgs.VALUE (مقدار فعلی)` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |

## Propهای پرکاربرد

| Prop | کاربرد |
|---|---|
| `prop_name` | نام فیلد فرم. |
| `prop_value` | مقدار اولیه و جاری ورودی. |
| `prop_type` | نوع ورودی، مانند متن یا ایمیل. |
| `prop_placeholder` | متن راهنمای داخل ورودی. |
| `prop_isDisable` | غیرفعال‌کردن ورودی. |
| `prop_labelTitle` | عنوان label ورودی. |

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
| `prop_title` | عنوان اعتبارسنجی | string \| null | عنوانی که در پیام‌های اعتبارسنجی استفاده می‌شود |
| `prop_backgroundColorForm` | رنگ پس‌زمینه | string | رنگ پس‌زمینهٔ قاب ورودی |
| `prop_formBorderRadius` | گردی قاب | UtilConst.Sizes | اندازهٔ گردی گوشه‌های قاب |
| `prop_colorIcon` | رنگ آیکون | string \| null | رنگ آیکون ورودی |
| `prop_inputClass` | کلاس‌های ورودی | string[] | کلاس‌های CSS اضافی ورودی |
| `prop_inputStyles` | استایل ورودی | Record<string, string> | استایل‌های CSS اضافی ورودی |
| `prop_inputBorderColor` | رنگ بردر ورودی | string \| null | رنگ بردر ورودی در حالت عادی |
| `prop_inputBorderColorFocus` | رنگ بردر هنگام focus | string \| null | رنگ بردر هنگام تمرکز روی ورودی |
| `prop_inputBorderWidth` | ضخامت بردر ورودی | UtilConst.Sizes | ضخامت بردر بر اساس اندازهٔ سیستم |
| `prop_inputBorderRadius` | گردی گوشهٔ ورودی | UtilConst.Sizes \| null | گردی گوشه بر اساس اندازهٔ سیستم؛ مقدار null گردی را حذف می‌کند |
| `prop_icon` | آیکون | IconDefinition \| null | آیکون اختیاری کنار ورودی |
| `prop_btnAddStatus` | نمایش دکمهٔ افزودن | boolean | دکمهٔ افزودن را نمایش می‌دهد |
| `prop_btnAddWidth` | عرض دکمهٔ افزودن | number | عرض دکمه برحسب پیکسل |
| `prop_btnAddIcon` | آیکون دکمه | string | مقدار سازگار با API قدیمی؛ در نسخهٔ جدید نادیده گرفته می‌شود |
| `prop_btnAddTitle` | عنوان دکمه | string | متن دکمهٔ افزودن |
| `prop_btnAddClass` | کلاس‌های دکمه | string[] | کلاس‌های CSS اضافی دکمه |
| `prop_btnColor` | نوع رنگ دکمه | ButtonSemantic | رنگ معنایی دکمهٔ افزودن |
| `prop_hasRules` | اعتبارسنجی | boolean | اعتبارسنجی ورودی را فعال می‌کند |
| `prop_isAbsoluteRule` | اعتبارسنجی شناور | boolean | پیام‌های اعتبارسنجی را به‌صورت شناور نمایش می‌دهد |
| `prop_listRules` | قواعد اعتبارسنجی | ValidatorRule[] | فهرست قواعد اعتبارسنجی ورودی |
| `prop_msgRules` | پیام‌های اعتبارسنجی | Record<string, string> \| null | پیام‌های سفارشی قواعد اعتبارسنجی |

## لینک‌های مرتبط

این بخش مسیرهای قابل استفاده برای مطالعهٔ مستندات و دریافت metadata یا source نسخهٔ منتشرشده را نگه می‌دارد.

### مستندات مصرف‌کننده

- [راهنمای lazy framework](../../../../README.md#lazy-loading) — بارگذاری component و metadata مسیر.
- [فهرست کامپوننت‌ها](../../../README.md) — پیدا کردن راهنماهای مرتبط.
- [راهنمای component discovery برای MCP](../../../../../mcp/component-discovery.md) — قرارداد manifest و discovery.

### منابع MCP

- سند همین component: `component-manager://consumer-docs/consumer.components.fetch.inputs.v1.component-input`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentInput/props` |
| `methods` | `component-manager://source/components/componentInput/methods` |
| `schemas` | `component-manager://source/components/componentInput/schemas` |
| `main` | `component-manager://source/components/componentInput/main` |
| `definition` | `component-manager://source/components/componentInput/definition` |
