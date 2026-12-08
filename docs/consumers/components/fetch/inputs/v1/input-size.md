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

## HELPER METHODS

این جدول متدهای اختصاصی‌ای را نشان می‌دهد که مصرف‌کننده مستقیماً روی نمونه فراخوانی می‌کند. متدهای عمومی مشترک مانند `get`, `set`, `getElement`, `getReactiveElement` و `dispose` در اینجا تکرار نمی‌شوند؛ callbackها در بخش EVENTS مستند شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| — | بدون متد کمکی اختصاصی | این کامپوننت متد helper اختصاصی برای فراخوانی مستقیم ندارد. | — | — |

## EVENTS

callbackها با امضای `(event, dataArgs, componentArgs)` اجرا می‌شوند. `dataArgs` دادهٔ رخداد و `componentArgs` مقادیر propهایی است که در تنظیم callback تعریف شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| `INPUT_CHANGE` | تغییر ورودی | هنگام تغییر مقدار ورودی فراخوانی می‌شود. | `componentArgs.VALUE (مقدار فعلی)`<br>`componentArgs.MIN`<br>`componentArgs.MAX` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `INPUT_FOCUS` | تمرکز ورودی | هنگامی که ورودی تمرکز می‌گیرد فراخوانی می‌شود. | `componentArgs.VALUE (مقدار فعلی)`<br>`componentArgs.MIN`<br>`componentArgs.MAX` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `INPUT_BLUR` | خروج از ورودی | هنگامی که ورودی تمرکز را از دست می‌دهد فراخوانی می‌شود. | `componentArgs.VALUE (مقدار فعلی)`<br>`componentArgs.MIN`<br>`componentArgs.MAX` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |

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
| `prop_title` | عنوان اعتبارسنجی | string \| null | عنوانی که به پیام‌های اعتبارسنجی داده می‌شود |
| `prop_backgroundColorForm` | پس‌زمینه فرم | string | رنگ پس‌زمینه قاب ورودی |
| `prop_formBorderRadius` | گردی گوشه فرم | UtilConst.Sizes | اندازه گردی گوشه از تنظیمات سیستم |
| `prop_colorIcon` | رنگ آیکون آغازین | string \| null | تغییر اختیاری رنگ آیکون آغازین |
| `prop_inputClass` | کلاس‌های ورودی | string[] | کلاس‌های CSS افزوده برای ورودی |
| `prop_inputStyles` | استایل ورودی | Record<string, string> | استایل‌های افزوده برای ورودی |
| `prop_placeholder` | متن راهنما | string \| null | متن هنگام خالی بودن ورودی |
| `prop_isAbsoluteRule` | اعتبارسنجی مطلق | boolean | پیام‌های اعتبارسنجی را مطلق موقعیت‌دهی می‌کند |
| `prop_msgRules` | پیام‌های اعتبارسنجی | Record<string, string> \| null | پیام‌های سفارشی برای قواعد اعتبارسنجی |

## لینک‌های مرتبط

این بخش مسیرهای قابل استفاده برای مطالعهٔ مستندات و دریافت metadata یا source نسخهٔ منتشرشده را نگه می‌دارد.

### مستندات مصرف‌کننده

- [راهنمای lazy framework](../../../../README.md#lazy-loading) — بارگذاری component و metadata مسیر.
- [فهرست کامپوننت‌ها](../../../README.md) — پیدا کردن راهنماهای مرتبط.
- [راهنمای component discovery برای MCP](../../../../../mcp/component-discovery.md) — قرارداد manifest و discovery.

### منابع MCP

- سند همین component: `component-manager://consumer-docs/consumer.components.fetch.inputs.v1.input-size`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentInputSize/props` |
| `methods` | `component-manager://source/components/componentInputSize/methods` |
| `schemas` | `component-manager://source/components/componentInputSize/schemas` |
| `main` | `component-manager://source/components/componentInputSize/main` |
| `definition` | `component-manager://source/components/componentInputSize/definition` |
