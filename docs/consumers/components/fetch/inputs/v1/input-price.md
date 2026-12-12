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

## HELPER METHODS

این جدول متدهای اختصاصی‌ای را نشان می‌دهد که مصرف‌کننده مستقیماً روی نمونه فراخوانی می‌کند. متدهای عمومی مشترک مانند `get`, `set`, `getElement`, `getReactiveElement` و `dispose` در اینجا تکرار نمی‌شوند؛ callbackها در بخش EVENTS مستند شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| — | بدون متد کمکی اختصاصی | این کامپوننت متد helper اختصاصی برای فراخوانی مستقیم ندارد. | — | — |

## EVENTS

callbackها با امضای `(event, dataArgs, componentArgs)` اجرا می‌شوند. `dataArgs` دادهٔ رخداد و `componentArgs` مقادیر propهایی است که در تنظیم callback تعریف شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| `INPUT` | تغییر ورودی | هنگام تغییر مقدار کنترل فراخوانی می‌شود. | `componentArgs.VALUE (مقدار فعلی)` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `FOCUS` | تمرکز ورودی | هنگامی که ورودی تمرکز می‌گیرد فراخوانی می‌شود. | `componentArgs.VALUE (مقدار فعلی)` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `BLUR` | خروج از تمرکز | هنگامی که ورودی تمرکز را از دست می‌دهد فراخوانی می‌شود. | `componentArgs.VALUE (مقدار فعلی)` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `CLICK_BUTTON` | کلیک دکمه | پس از کلیک روی دکمهٔ همراه ورودی فراخوانی می‌شود. | `componentArgs.VALUE (مقدار فعلی)` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |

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

با ثابت‌بودن `prop_calculator`، تغییر مبلغ یا `prop_calculatorColor` ساختار محاسبه‌گر را بازسازی نمی‌کند؛ متن نتیجه و رنگ روی المان‌های موجود به‌روز می‌شوند. جایگزینی تعریف محاسبات، تغییر ضریب/عنوان/extension یا خالی‌شدن لیست همچنان ساختار را عوض می‌کند و scope محاسبات قبلی را آزاد می‌کند. `dispose()` نیز این scope را آزاد می‌کند. رفتار عمومی شرط‌های Observable تغییر نکرده است؛ برای این کامپوننت هنوز زمان قبل/بعد مرورگر اندازه‌گیری نشده است.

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
| `prop_btnAddWidth` | عرض دکمهٔ افزودن | number | عرض دکمه برحسب پیکسل |

## لینک‌های مرتبط

این بخش مسیرهای قابل استفاده برای مطالعهٔ مستندات و دریافت metadata یا source نسخهٔ منتشرشده را نگه می‌دارد.

### مستندات مصرف‌کننده

- [راهنمای lazy framework](../../../../README.md#lazy-loading) — بارگذاری component و metadata مسیر.
- [فهرست کامپوننت‌ها](../../../README.md) — پیدا کردن راهنماهای مرتبط.
- [راهنمای component discovery برای MCP](../../../../../mcp/component-discovery.md) — قرارداد manifest و discovery.

### منابع MCP

- سند همین component: `component-manager://consumer-docs/consumer.components.fetch.inputs.v1.input-price`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentInputPrice/props` |
| `methods` | `component-manager://source/components/componentInputPrice/methods` |
| `schemas` | `component-manager://source/components/componentInputPrice/schemas` |
| `main` | `component-manager://source/components/componentInputPrice/main` |
| `definition` | `component-manager://source/components/componentInputPrice/definition` |
