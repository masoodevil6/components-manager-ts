# Input Radio Box (`componentInputRadioBox`)

چند گزینهٔ رادیویی را به‌صورت عمودی یا افقی نمایش می‌دهد و مقدار انتخاب‌شده را گزارش می‌کند. هر گزینه با `id`, `name` و در صورت نیاز `body` تعریف می‌شود.

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| Component ID | `component_input_radio_box` |
| نام | `componentInputRadioBox` |
| نسخهٔ تعریف | `v1.0.0` |
| Slug | `input-radio-box` |
| ورودی lazy | `component-manager/lazy/framework` |
| مسیر فعلی در facade | `Framework.UI.Category.UI.Fetch.Inputs.V1.InputRadioBox` |
| روش بارگذاری | `load()` |

```json
{
  "componentId": "component_input_radio_box",
  "name": "componentInputRadioBox",
  "version": "v1.0.0",
  "slug": "input-radio-box",
  "consumerEntryPoint": "component-manager/lazy/framework",
  "consumerAccessPath": "Framework.UI.Category.UI.Fetch.Inputs.V1.InputRadioBox",
  "loadMethod": "load",
  "methods": ["SELECT_ITEM"]
}
```

## دسته‌بندی

**Fetch Components → Inputs → V1** (`fetch → inputs → v1`).

## استفادهٔ پایه با lazy loading

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountPlanPicker() {
  const createRadio = await Framework.UI.Category.UI.Fetch.Inputs.V1.InputRadioBox.load();
  const radio = createRadio({
    prop_labelShow: true,
    prop_labelTitle: "Choose a plan",
    prop_options: [
      {id: "starter", name: "Starter", body: "For a personal project."},
      {id: "team", name: "Team", body: "For a small team."}
    ],
    prop_itemSelected: "starter",
    prop_direction: "vertical"
  }, {
    SELECT_ITEM: (_event, args) => console.log("Selected option:", args)
  });

  document.querySelector<HTMLElement>("#app")!.append(radio.getElement());
}

void mountPlanPicker();
```

## رویداد

`SELECT_ITEM` هنگام انتخاب گزینه اجرا می‌شود؛ آرگومان‌های component شامل مقدار انتخاب‌شده و وضعیت disable است.

## HELPER METHODS

این جدول متدهای اختصاصی‌ای را نشان می‌دهد که مصرف‌کننده مستقیماً روی نمونه فراخوانی می‌کند. متدهای عمومی مشترک مانند `get`, `set`, `getElement`, `getReactiveElement` و `dispose` در اینجا تکرار نمی‌شوند؛ callbackها در بخش EVENTS مستند شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| — | بدون متد کمکی اختصاصی | این کامپوننت متد helper اختصاصی برای فراخوانی مستقیم ندارد. | — | — |

## EVENTS

callbackها با امضای `(event, dataArgs, componentArgs)` اجرا می‌شوند. `dataArgs` دادهٔ رخداد و `componentArgs` مقادیر propهایی است که در تنظیم callback تعریف شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| `SELECT_ITEM` | انتخاب آیتم | پس از انتخاب گزینه، همراه شناسه و شماره آن اجرا می‌شود | `dataArgs.ITEM_ID`<br>`dataArgs.ITEM_INDEX`<br>`componentArgs.IS_DISABLE`<br>`componentArgs.VALUE (مقدار فعلی)` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |

## Propهای پرکاربرد

| Prop | نوع | پیش‌فرض | رفتار |
|---|---|---:|---|
| `prop_name` | `string \| null` | `null` | نام فیلد. |
| `prop_options` | `{id: string \| number; name: string; body?: any}[]` | `[]` | گزینه‌ها و محتوای اختیاری هر گزینه. |
| `prop_itemSelected` | `string \| number \| null` | `null` | شناسهٔ گزینهٔ انتخاب‌شده؛ مقدار reactive نیز پذیرفته می‌شود. |
| `prop_direction` | `"vertical" \| "horizontal"` | `"vertical"` | چینش گزینه‌ها. |
| `prop_firstCallback` | `boolean` | `false` | اجرای callback برای انتخاب آغازین را کنترل می‌کند. |
| `prop_isDisable` | `boolean` | `false` | گروه انتخاب را غیرفعال می‌کند. |
| `prop_labelShow` | `boolean` | `true` | نمایش label. |
| `prop_labelTitle` | `string \| null` | `null` | عنوان label. |
| `prop_listRules` | `ValidatorRule[]` | `[]` | قوانین اعتبارسنجی؛ سازندهٔ validator هنوز از lazy consumer API در دسترس نیست. |

## به‌روزرسانی

```ts
radio.set("prop_itemSelected", "team");
```

## مثال‌های ثبت‌شده

### Default (`input_radio_box_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountRadioDefault() {
  const createRadio = await Framework.UI.Category.UI.Fetch.Inputs.V1.InputRadioBox.load();
  const radio = createRadio({
    classList: ["col-12", "p-2"],
    prop_labelShow: true,
    prop_labelTitle: "Choose an option",
    prop_options: [
      {id: "basic", name: "Basic", body: "The basic option is selected."},
      {id: "advanced", name: "Advanced", body: "Advanced option details."},
      {id: "custom", name: "Custom"}
    ],
    prop_itemSelected: "basic",
    prop_direction: "vertical",
    prop_firstCallback: true
  }, {
    SELECT_ITEM: (_event, args) => console.log("radio option", args)
  });

  document.querySelector<HTMLElement>("#app")!.append(radio.getElement());
}

void mountRadioDefault();
```

### Horizontal (`input_radio_box_horizontal`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountHorizontalRadio() {
  const createRadio = await Framework.UI.Category.UI.Fetch.Inputs.V1.InputRadioBox.load();
  const radio = createRadio({
    classList: ["col-12", "p-2"],
    prop_options: [
      {id: "compact", name: "Compact", body: "Compact layout selected."},
      {id: "spacious", name: "Spacious", body: "Spacious layout selected."}
    ],
    prop_itemSelected: "compact",
    prop_direction: "horizontal"
  });

  document.querySelector<HTMLElement>("#app")!.append(radio.getElement());
}

void mountHorizontalRadio();
```

### Validation (`input_radio_box_validation`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountRadioValidationSlot() {
  const createRadio = await Framework.UI.Category.UI.Fetch.Inputs.V1.InputRadioBox.load();
  const radio = createRadio({
    classList: ["col-12", "p-2"],
    prop_labelShow: true,
    prop_labelTitle: "Plan",
    prop_title: "Plan selection",
    prop_options: [{id: "starter", name: "Starter"}, {id: "team", name: "Team"}],
    prop_msgRules: {Required: "Please choose a plan"},
    prop_isAbsoluteRule: false
  });

  document.querySelector<HTMLElement>("#app")!.append(radio.getElement());
}

void mountRadioValidationSlot();
```

مثال داخلی از validator `NotEmpty` استفاده می‌کند. facade فعلی validator را در اختیار مصرف‌کننده نمی‌گذارد؛ این کد تنظیم label و پیام را نشان می‌دهد، اما قانون اعتبارسنجی باید از برنامهٔ مصرف‌کننده تأمین شود.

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
| `prop_title` | عنوان | string | عنوان اعتبارسنجی مستقل از برچسب نمایشی |
| `prop_borderIconClass` | کلاس کنترل | string[] | کلاس‌های قاب هر کنترل رادیویی |
| `prop_borderIconStyles` | استایل کنترل | Record<string, string> | استایل درون‌خطی هر کنترل رادیویی |
| `prop_borderIconColor_selected` | رنگ قاب انتخاب‌شده | string \| null | رنگ قاب کنترل در حالت انتخاب‌شده |
| `prop_borderIconColor_unSelected` | رنگ قاب انتخاب‌نشده | string \| null | رنگ قاب کنترل در حالت انتخاب‌نشده |
| `prop_borderIconColor_disable` | رنگ قاب غیرفعال | string \| null | رنگ قاب کنترل در حالت غیرفعال |
| `prop_borderIconWidth` | ضخامت قاب کنترل | UtilConst.Sizes \| number | ضخامت قاب کنترل رادیویی |
| `prop_borderIconRadius` | گردی قاب کنترل | UtilConst.Sizes \| number | گردی قاب کنترل رادیویی |
| `prop_borderIconOpacity` | شفافیت کنترل | number \| null | شفافیت کنترل رادیویی |
| `prop_borderIconBackground_selected` | پس‌زمینه انتخاب‌شده | string \| null | پس‌زمینه کنترل در حالت انتخاب‌شده |
| `prop_borderIconBackground_unSelected` | پس‌زمینه انتخاب‌نشده | string \| null | پس‌زمینه کنترل در حالت انتخاب‌نشده |
| `prop_borderIconBackground_disable` | پس‌زمینه غیرفعال | string \| null | پس‌زمینه کنترل در حالت غیرفعال |
| `prop_icon` | آیکون انتخاب | UiIcons.TIconInstance \| null | آیکون داخل کنترل انتخاب‌شده |
| `prop_iconClass` | کلاس آیکون | string[] | کلاس‌های آیکون انتخاب |
| `prop_iconStyles` | استایل آیکون | Record<string, string> | استایل درون‌خطی آیکون انتخاب |
| `prop_titleShow` | نمایش عنوان گزینه | boolean | نمایش یا پنهان‌کردن عنوان گزینه‌ها |
| `prop_titleClass` | کلاس عنوان | string[] | کلاس‌های عنوان گزینه‌ها |
| `prop_titleStyles` | استایل عنوان | Record<string, string> | استایل درون‌خطی عنوان گزینه‌ها |
| `prop_titleColor_selected` | رنگ عنوان انتخاب‌شده | string \| null | رنگ عنوان گزینه انتخاب‌شده |
| `prop_titleColor_unSelected` | رنگ عنوان انتخاب‌نشده | string \| null | رنگ عنوان گزینه‌های انتخاب‌نشده |
| `prop_titleColor_disable` | رنگ عنوان غیرفعال | string \| null | رنگ عنوان هنگام غیرفعال‌بودن کامپوننت |
| `prop_isAbsoluteRule` | اعتبارسنجی مطلق | boolean | نمایش مطلق پیام اعتبارسنجی |
| `prop_msgRules` | پیام‌های اعتبارسنجی | Record<string, string> \| null | پیام‌های سفارشی اعتبارسنجی |

## لینک‌های مرتبط

این بخش مسیرهای قابل استفاده برای مطالعهٔ مستندات و دریافت metadata یا source نسخهٔ منتشرشده را نگه می‌دارد.

### مستندات مصرف‌کننده

- [راهنمای lazy framework](../../../../README.md#lazy-loading) — بارگذاری component و metadata مسیر.
- [فهرست کامپوننت‌ها](../../../README.md) — پیدا کردن راهنماهای مرتبط.
- [راهنمای component discovery برای MCP](../../../../../mcp/component-discovery.md) — قرارداد manifest و discovery.

### منابع MCP

- سند همین component: `component-manager://consumer-docs/consumer.components.fetch.inputs.v1.input-radio-box`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentInputRadioBox/props` |
| `methods` | `component-manager://source/components/componentInputRadioBox/methods` |
| `schemas` | `component-manager://source/components/componentInputRadioBox/schemas` |
| `main` | `component-manager://source/components/componentInputRadioBox/main` |
| `definition` | `component-manager://source/components/componentInputRadioBox/definition` |
