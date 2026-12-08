# Input Group (`componentInputGroup`)

چند ورودی یا label را در یک ردیف فرم گروه‌بندی می‌کند. گروه‌ها در header قابل‌انتخاب هستند و `prop_value` مقدارهای فرزند را به‌شکل یک object با نام فیلدها نگه می‌دارد.

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| Component ID | `component_input_group` |
| نام | `componentInputGroup` |
| نسخهٔ تعریف | `v1.0.0` |
| Slug | `input-group` |
| ورودی lazy | `component-manager/lazy/framework` |
| مسیر فعلی در facade | `Framework.UI.Category.UI.Fetch.Inputs.V1.InputGroup` |
| روش بارگذاری | `load()` |

```json
{
  "componentId": "component_input_group",
  "name": "componentInputGroup",
  "version": "v1.0.0",
  "slug": "input-group",
  "consumerEntryPoint": "component-manager/lazy/framework",
  "consumerAccessPath": "Framework.UI.Category.UI.Fetch.Inputs.V1.InputGroup",
  "loadMethod": "load",
  "methods": ["INPUT_CHANGE", "INPUT_FOCUS", "INPUT_BLUR", "CHANGE_GROUP", "CLICK_BUTTON"]
}
```

## دسته‌بندی

**Fetch Components → Inputs → V1** (`fetch → inputs → v1`).

## استفادهٔ پایه با lazy loading

برای ساخت گروه ابتدا factory ورودی‌های فرزند را lazy بارگذاری کنید، سپس instanceهای آن‌ها را در `prop_inputs` قرار دهید. عرض هر فرزند را می‌توان با عدد ستون ۱ تا ۱۲ تعیین کرد.

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountContactGroup() {
  const [createGroup, createInput, createLabel] = await Promise.all([
    Framework.UI.Category.UI.Fetch.Inputs.V1.InputGroup.load(),
    Framework.UI.Category.UI.Simples.InputSimple.load(),
    Framework.UI.Category.UI.Simples.Label.load()
  ]);
  const nameLabel = createLabel({prop_labelTitle: "Name"});
  const firstName = createInput({prop_inputName: "firstName", prop_inputPlaceholder: "First name"});
  const lastName = createInput({prop_inputName: "lastName", prop_inputPlaceholder: "Last name"});
  const group = createGroup({
    prop_name: "contactInfo",
    prop_labelTitle: "Contact info",
    prop_groupSelected: "EDIT",
    prop_inputs: [{
      id: "EDIT",
      title: "Edit profile",
      inputs: [
        {type: "LABEL" as any, input: nameLabel, width: 2},
        {type: "INPUT" as any, input: firstName, width: 5},
        {type: "INPUT" as any, input: lastName, width: 5}
      ]
    }]
  }, {
    INPUT_CHANGE: (_event, _dataArgs, args) => console.log("Group value:", args?.VALUE),
    CHANGE_GROUP: (_event, dataArgs, args) => console.log("Active group:", args?.VALUE, dataArgs?.GROUP)
  });

  document.querySelector<HTMLElement>("#app")!.append(group.getElement());
}

void mountContactGroup();
```

`InputGroupItemType` در قرارداد سورس enum است، اما درخت lazy مصرف‌کننده فعلاً آن را به‌عنوان export مستقل در اختیار نمی‌گذارد؛ برای همین نمونهٔ TypeScript بالا cast مشخص دارد. این مورد محدودیت فعلی سطح API است.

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
| `CHANGE_GROUP` | تغییر گروه | پس از تغییر گروه فعال فراخوانی می‌شود. | `componentArgs.VALUE (مقدار فعلی)`<br>`dataArgs.GROUP` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `CLICK_BUTTON` | کلیک دکمه | پس از کلیک روی دکمهٔ همراه ورودی فراخوانی می‌شود. | `componentArgs.VALUE (مقدار فعلی)` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |

## رویدادها

| Method | زمان اجرا | اطلاعات callback |
|---|---|---|
| `INPUT_CHANGE` | تغییر یکی از ورودی‌های فرزند | `componentArgs.VALUE` object مقدارهای گروه است؛ مثلاً `{firstName: "Ada"}`. |
| `INPUT_FOCUS` | focus فرزند | مقدار جاری گروه در `VALUE`. |
| `INPUT_BLUR` | blur فرزند | مقدار جاری گروه در `VALUE`. |
| `CHANGE_GROUP` | انتخاب گروه دیگری در header | `componentArgs.VALUE` شناسهٔ گروه و `dataArgs.GROUP` تعریف گروه فعال است. |
| `CLICK_BUTTON` | کلیک دکمهٔ فرزند در صورت وجود | مقدار جاری گروه در `VALUE`. |

## Propهای اصلی

| Prop | نوع | پیش‌فرض | رفتار |
|---|---|---:|---|
| `prop_name` | `string \| null` | `null` | نام کلی گروه. |
| `prop_value` | `Record<string, any>` | `{}` | مقادیر فرزندها را با کلیدهای نام فیلدشان نگه می‌دارد. |
| `prop_inputs` | گروه‌های دارای `id`, `title`, `inputs` | `[]` | تب‌های header و محتوای هر گروه را تعریف می‌کند. هر item دارای `type`, `input` و `width` است. |
| `prop_groupSelected` | `string \| null` | `null` | شناسهٔ گروه فعال؛ در حالت خالی اولین گروه انتخاب می‌شود. |
| `prop_labelTitle` | `string \| null` | `null` | عنوان label کلی. |

## به‌روزرسانی پس از ساخت

```ts
group.set("prop_groupSelected", "CREATE");
group.set("prop_value", {firstName: "Ada", lastName: "Lovelace"});
```

## مثال ثبت‌شده

### Default (`input_group_default`)

این مثال دو گروه Edit/Create دارد؛ گروه Edit یک label و دو ورودی، و گروه Create دو ورودی با نسبت عرض متفاوت دارد.

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountInputGroupDefault() {
  const [createGroup, createInput, createLabel] = await Promise.all([
    Framework.UI.Category.UI.Fetch.Inputs.V1.InputGroup.load(),
    Framework.UI.Category.UI.Simples.InputSimple.load(),
    Framework.UI.Category.UI.Simples.Label.load()
  ]);
  const labelProps = {prop_labelTitle: "Name", prop_labelBackground: "var(--primaryColor1)", prop_labelColor: "var(--shanColor1)", prop_labelClass: ["d-block"]};
  const nameLabel = createLabel(labelProps);
  const firstName = createInput({prop_inputName: "firstName", prop_inputPlaceholder: "First name"});
  const lastName = createInput({prop_inputName: "lastName", prop_inputPlaceholder: "Last name"});
  const createFirstName = createInput({prop_inputName: "firstName", prop_inputPlaceholder: "First name"});
  const createLastName = createInput({prop_inputName: "lastName", prop_inputPlaceholder: "Last name"});
  const group = createGroup({
    prop_name: "contactInfo",
    prop_labelTitle: "Contact info",
    prop_labelBackground: "var(--primaryColor1)",
    prop_labelColor: "var(--shanColor1)",
    prop_groupSelected: null,
    prop_inputs: [
      {
        id: "EDIT",
        title: "Edit profile",
        inputs: [
          {type: "LABEL" as any, input: nameLabel, width: 2},
          {type: "INPUT" as any, input: firstName, width: 5},
          {type: "INPUT" as any, input: lastName, width: 5}
        ]
      },
      {
        id: "CREATE",
        title: "Create profile",
        inputs: [
          {type: "INPUT" as any, input: createFirstName, width: 8},
          {type: "INPUT" as any, input: createLastName, width: 4}
        ]
      }
    ]
  }, {
    INPUT_CHANGE: (_event, _dataArgs, args) => console.log("InputGroup prop_value:", args?.VALUE),
    CHANGE_GROUP: (_event, dataArgs, args) => console.log("InputGroup group changed:", {value: args?.VALUE, group: dataArgs?.GROUP})
  });

  document.querySelector<HTMLElement>("#app")!.append(group.getElement());
}

void mountInputGroupDefault();
```

یادداشت discovery: منبع examples شامل `input_group_default` است، اما مقدار `examples` این component در manifest فعلی خالی است. بنابراین discovery ماشینی هنوز این نمونه را گزارش نمی‌کند.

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

## لینک‌های مرتبط

این بخش مسیرهای قابل استفاده برای مطالعهٔ مستندات و دریافت metadata یا source نسخهٔ منتشرشده را نگه می‌دارد.

### مستندات مصرف‌کننده

- [راهنمای lazy framework](../../../../README.md#lazy-loading) — بارگذاری component و metadata مسیر.
- [فهرست کامپوننت‌ها](../../../README.md) — پیدا کردن راهنماهای مرتبط.
- [راهنمای component discovery برای MCP](../../../../../mcp/component-discovery.md) — قرارداد manifest و discovery.

### منابع MCP

- سند همین component: `component-manager://consumer-docs/consumer.components.fetch.inputs.v1.input-group`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentInputGroup/props` |
| `methods` | `component-manager://source/components/componentInputGroup/methods` |
| `schemas` | `component-manager://source/components/componentInputGroup/schemas` |
| `main` | `component-manager://source/components/componentInputGroup/main` |
| `definition` | `component-manager://source/components/componentInputGroup/definition` |
