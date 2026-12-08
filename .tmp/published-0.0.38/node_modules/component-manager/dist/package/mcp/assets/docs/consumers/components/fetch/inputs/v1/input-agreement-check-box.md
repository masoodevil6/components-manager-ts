# Input Agreement Check Box (`componentInputAgreementCheckBox`)

فهرستی از checkboxها برای تأیید چند شرط می‌سازد و می‌تواند گزینهٔ «انتخاب همه» و مرتب‌سازی آیتم‌ها را فعال کند.

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| Component ID | `component_input_agreement_check_box` |
| نام | `componentInputAgreementCheckBox` |
| نسخهٔ تعریف | `v1.0.0` |
| Slug | `input-agreement-check-box` |
| ورودی lazy | `component-manager/lazy/framework` |
| مسیر فعلی در facade | `Framework.UI.Category.UI.Fetch.Inputs.V1.InputAgreementCheckBox` |
| روش بارگذاری | `load()` |

```json
{
  "componentId": "component_input_agreement_check_box",
  "name": "componentInputAgreementCheckBox",
  "version": "v1.0.0",
  "slug": "input-agreement-check-box",
  "consumerEntryPoint": "component-manager/lazy/framework",
  "consumerAccessPath": "Framework.UI.Category.UI.Fetch.Inputs.V1.InputAgreementCheckBox",
  "loadMethod": "load",
  "methods": ["CLICK_ALL", "CLICK_ITEM"]
}
```

## دسته‌بندی

**Fetch Components → Inputs → V1** (`fetch → inputs → v1`).

## استفادهٔ پایه با lazy loading

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountAgreements() {
  const createAgreement = await Framework.UI.Category.UI.Fetch.Inputs.V1.InputAgreementCheckBox.load();
  const agreement = createAgreement({
    prop_name: "agreements",
    prop_labelTitle: "Review and accept",
    prop_checkBoxAllTitle: "Accept all",
    prop_checkBoxList: [
      {id: "terms", title: "Terms of service"},
      {id: "privacy", title: "Privacy policy", isPin: true},
      {id: "updates", title: "Product updates"}
    ],
    prop_value: ["terms"],
    prop_checkBoxOrderStatus: true
  }, {
    CLICK_ALL: (_event, _dataArgs, args) => console.log("All toggled", args?.VALUE),
    CLICK_ITEM: (_event, _dataArgs, args) => console.log("Agreement selection", args?.VALUE)
  });

  document.querySelector<HTMLElement>("#app")!.append(agreement.getElement());
}

void mountAgreements();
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
| `CLICK_ALL` | انتخاب همه | پس از انتخاب یا لغو انتخاب همهٔ موارد فراخوانی می‌شود. | `componentArgs.IS_DISABLE`<br>`componentArgs.LIST`<br>`componentArgs.VALUE (مقدار فعلی)` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `CLICK_ITEM` | کلیک آیتم | پس از کلیک روی یک مورد فراخوانی می‌شود. | `componentArgs.IS_DISABLE`<br>`componentArgs.LIST`<br>`componentArgs.VALUE (مقدار فعلی)` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |

## رویدادها

| Method | زمان اجرا | اطلاعات callback |
|---|---|---|
| `CLICK_ALL` | کلیک روی گزینهٔ انتخاب همه | `componentArgs.VALUE`, `LIST` و `IS_DISABLE`. |
| `CLICK_ITEM` | کلیک روی یک شرط | `componentArgs.VALUE`, `LIST` و `IS_DISABLE`. |

## Propهای اصلی

| Prop | نوع | پیش‌فرض | رفتار |
|---|---|---:|---|
| `prop_name` | `string` | نام خالی | نام ورودی گروه. |
| `prop_checkBoxList` | `{id: string \| number; title: string; isPin?: boolean}[]` | `[]` | گزینه‌های قابل‌تأیید. |
| `prop_value` | `(string \| number)[]` | `[]` | شناسه‌های انتخاب‌شده. |
| `prop_checkBoxAllTitle` | `string \| null` | `null` | عنوان کنترل انتخاب همه. |
| `prop_checkBoxOrderStatus` | `boolean` | `true` | مرتب‌سازی آیتم‌ها را فعال می‌کند. |
| `prop_checkBoxOrder` | `(string \| number)[]` | `[]` | ترتیب موردنظر آیتم‌ها. |
| `prop_maxHeightItems` | `string \| null` | `200px` | بیشینهٔ ارتفاع بخش آیتم‌ها. |
| `prop_labelTitle` | `string` | `""` | عنوان label گروه. |
| `prop_labelTooltipDescription` | `string \| null` | `null` | توضیح tooltip مربوط به label. |

## مثال ثبت‌شده

### Default (`input_agreement_check_box_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountAgreementDefault() {
  const createAgreement = await Framework.UI.Category.UI.Fetch.Inputs.V1.InputAgreementCheckBox.load();
  const agreement = createAgreement({
    prop_labelTitle: "Input Agreement CheckBox",
    prop_labelTooltipDescription: "this is for [Input Agreement checkBox]",
    prop_checkBoxAllTitle: null,
    prop_name: "agreement-checkbox",
    prop_checkBoxOrderStatus: true,
    prop_checkBoxList: [
      {id: 1, title: "item A"},
      {id: 2, title: "item B", isPin: true},
      {id: 3, title: "item C"},
      {id: 4, title: "item D"}
    ],
    prop_value: [1, 2, 3, 4],
    prop_checkBoxOrder: [3]
  }, {
    CLICK_ALL: (_event, dataArgs, args) => console.log("checkbox All", dataArgs, args),
    CLICK_ITEM: (_event, dataArgs, args) => console.log("checkbox Item", dataArgs, args)
  });

  document.querySelector<HTMLElement>("#app")!.append(agreement.getElement());
}

void mountAgreementDefault();
```

## منابع

- [Lazy framework](../../../../README.md#lazy-loading)
- [Component discovery برای MCP](../../../../../mcp/component-discovery.md)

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
| `prop_isDisable` | غیرفعال | boolean | آیا تمام چک‌باکس‌ها غیرفعال هستند |
| `prop_labelShow` | نمایش برچسب | boolean | آیا برچسب کامپوننت نمایش داده شود |

## لینک‌های مرتبط

این بخش مسیرهای قابل استفاده برای مطالعهٔ مستندات و دریافت metadata یا source نسخهٔ منتشرشده را نگه می‌دارد.

### مستندات مصرف‌کننده

- [راهنمای lazy framework](../../../../README.md#lazy-loading) — بارگذاری component و metadata مسیر.
- [فهرست کامپوننت‌ها](../../../README.md) — پیدا کردن راهنماهای مرتبط.
- [راهنمای component discovery برای MCP](../../../../../mcp/component-discovery.md) — قرارداد manifest و discovery.

### منابع MCP

- سند همین component: `component-manager://consumer-docs/consumer.components.fetch.inputs.v1.input-agreement-check-box`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentInputAgreementCheckBox/props` |
| `methods` | `component-manager://source/components/componentInputAgreementCheckBox/methods` |
| `schemas` | `component-manager://source/components/componentInputAgreementCheckBox/schemas` |
| `main` | `component-manager://source/components/componentInputAgreementCheckBox/main` |
| `definition` | `component-manager://source/components/componentInputAgreementCheckBox/definition` |
