# Label (`componentLabel`)

برچسب قابل‌تنظیم برای فیلدهای فرم، با اتصال اختیاری به عنصر HTML از طریق `prop_labelFor`، tooltip و منوی گروه‌های قابل انتخاب.

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| Component ID | `component_label` |
| نام | `componentLabel` |
| نسخهٔ تعریف | `v1.0.0` |
| Slug | `label` |
| ورودی lazy | `component-manager/lazy/framework` |
| مسیر فعلی در facade | `Framework.UI.Category.UI.Simples.Label` |
| روش بارگذاری | `load()` |

```json
{
  "componentId": "component_label",
  "name": "componentLabel",
  "version": "v1.0.0",
  "slug": "label",
  "consumerEntryPoint": "component-manager/lazy/framework",
  "consumerAccessPath": "Framework.UI.Category.UI.Simples.Label",
  "loadMethod": "load",
  "methods": ["CLICK", "CHANGE_GROUP", "SELECT_MENU_ITEM"]
}
```

## دسته‌بندی

**کامپوننت‌های دریافت داده → ورودی‌ها → ساده**  
`fetch → inputs → simple`

شناسه‌های دسته‌بندی: `fetch → inputs → simple`. مسیر facade در lazy API جداست و در خلاصه آمده است.

## استفادهٔ پایه با lazy loading

برای اتصال label به فیلد فرم، مقدار `prop_labelFor` را با `id` عنصر هدف برابر کنید:

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountEmailLabel() {
  const createLabel = await Framework.UI.Category.UI.Simples.Label.load();
  const root = document.createElement("div");
  const input = document.createElement("input");
  input.id = "email-field";
  input.className = "form-control";

  const label = createLabel({
    prop_labelTitle: "Email",
    prop_labelFor: input.id
  });

  root.append(label.getElement(), input);
  document.querySelector<HTMLElement>("#app")!.append(root);
}

void mountEmailLabel();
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
| `CLICK` | کلیک | با کلیک روی برچسب فعال می‌شود؛ FOR (componentArgs) و IS_DISABLE (dataArgs) دریافت می‌کند | `dataArgs.IS_DISABLE`<br>`componentArgs.FOR` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `CHANGE_GROUP` | تغییر گروه | هنگام انتخاب گروه دیگری از سربرگ اجرا می‌شود و شناسه و گروه را ارسال می‌کند | `componentArgs.VALUE (مقدار فعلی)`<br>`dataArgs.GROUP` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `SELECT_MENU_ITEM` | انتخاب گزینهٔ منو | هنگام انتخاب فرزند، مقدار انتخاب‌شده و گزینهٔ والد را ارسال می‌کند | `componentArgs.VALUE (مقدار فعلی)`<br>`dataArgs.ITEM`<br>`dataArgs.PARENT` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |

## رویدادها

| Method | زمان اجرا | اطلاعات callback |
|---|---|---|
| `CLICK` | کلیک روی label | `componentArgs.FOR`: مقدار `prop_labelFor`؛ `dataArgs.IS_DISABLE`: مقدار boolean فعلی callback، در حال حاضر `false`. |
| `CHANGE_GROUP` | انتخاب گروه دیگری از منو | `componentArgs.VALUE`: شناسهٔ گروه انتخاب‌شده؛ `dataArgs.GROUP`: شیء گروه انتخاب‌شده. |
| `SELECT_MENU_ITEM` | انتخاب آیتم منو | `componentArgs.VALUE`: گروه انتخاب‌شده؛ `dataArgs.ITEM`: گروه انتخاب‌شده؛ `dataArgs.PARENT`: والد منو یا `null`. |

برای این callbackها، آرگومان‌ها در پارامتر سوم (`componentArgs`) و پارامتر دوم (`dataArgs`) callback قابل‌دسترسی هستند:

```ts
const label = await Framework.UI.Category.UI.Simples.Label.load(
  {prop_labelTitle: "Profile"},
  {
    CHANGE_GROUP: (_event, dataArgs, componentArgs) => {
      console.log("Group changed", componentArgs?.VALUE, dataArgs?.GROUP);
    },
    SELECT_MENU_ITEM: (_event, dataArgs, componentArgs) => {
      console.log("Menu item selected", componentArgs?.VALUE, dataArgs?.ITEM, dataArgs?.PARENT);
    }
  }
);
```

## Propها

### محتوا و گروه‌ها

| Prop | نوع مصرف‌کننده | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_labelShow` | `boolean` | `true` | نمایش یا پنهان‌کردن محتوای label. |
| `prop_labelTitle` | `string \| null` | `null` | عنوان label. |
| `prop_labelFor` | `string \| null` | `null` | شناسهٔ عنصر HTML مرتبط؛ باید با `id` همان عنصر برابر باشد. |
| `prop_labelGroups` | `LabelGroup[] \| null` | `null` | گروه‌های قابل انتخاب در منوی header؛ هر گروه `{id, title, action?}` دارد. |
| `prop_labelGroupSelected` | `string \| null` | `null` | شناسهٔ گروه انتخاب‌شده. اگر groups موجود باشد و مقدار خالی بماند، اولین گروه انتخاب می‌شود. |

### ظاهر label

| Prop | نوع مصرف‌کننده | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_labelBackground` | `string \| null` | رنگ primary درجهٔ 1 | رنگ پس‌زمینهٔ label. |
| `prop_labelColor` | `string \| null` | رنگ shan درجهٔ 1 | رنگ متن label. |
| `prop_labelRadius` | `UtilConst.Sizes \| null` | `Medium` | اندازهٔ شعاع گوشه‌های label. |
| `prop_labelMinWidth` | `string \| null` | `null` | حداقل عرض label. |
| `prop_labelClass` | `string[]` | `[]` | کلاس‌های بخش label. |
| `prop_labelStyle` | `Record<string, string>` | `{}` | styleهای inline بخش label. |
| `prop_labelBorderTopLeftRadiusHas` | `boolean` | `true` | فعال‌بودن شعاع گوشهٔ بالا-چپ. |
| `prop_labelBorderTopRightRadiusHas` | `boolean` | `true` | فعال‌بودن شعاع گوشهٔ بالا-راست. |
| `prop_labelBorderBottomLeftRadiusHas` | `boolean` | `true` | فعال‌بودن شعاع گوشهٔ پایین-چپ. |
| `prop_labelBorderBottomRightRadiusHas` | `boolean` | `true` | فعال‌بودن شعاع گوشهٔ پایین-راست. |

### Tooltip

| Prop | نوع مصرف‌کننده | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_labelTooltipIcon` | `IIconDefinition \| null` | آیکون هشدار پیش‌فرض | آیکون tooltip؛ می‌توان تعریف دیگری را با lazy icons بارگذاری و جایگزین کرد. |
| `prop_labelTooltipDescription` | `string \| null` | `null` | متن توضیح tooltip؛ در نبود متن، tooltip محتوایی ندارد. |
| `prop_labelTooltipBackground` | `string \| null` | رنگ secondary درجهٔ 1 | رنگ پس‌زمینهٔ tooltip. |
| `prop_labelTooltipColor` | `string \| null` | رنگ secondary درجهٔ 1 | رنگ متن tooltip. |
| `prop_labelTooltipPosition` | مقدار CSS اندازه | `2.5%` | فاصلهٔ افقی آیکون tooltip از لبهٔ label. |
| `prop_labelTooltipDirection` | `"top" \| "bottom"` | `"bottom"` | جهت نمایش tooltip. |

## مثال‌های ثبت‌شده برای Label

### Default (`label_default`)

این نمونه label را به input وصل می‌کند و آیکون tooltip را فقط هنگام نیاز بارگذاری می‌کند:

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountLabelDefault() {
  const createLabel = await Framework.UI.Category.UI.Simples.Label.load();
  const infoIcon = await Framework.Icons.StatusIsTrue.load();
  const root = document.createElement("div");
  root.className = "form-group";

  const input = document.createElement("input");
  input.id = "label-example-input";
  input.className = "form-control";

  const label = createLabel({
    prop_labelTitle: "Email",
    prop_labelFor: input.id,
    prop_labelTooltipIcon: infoIcon,
    prop_labelTooltipDescription: "More information about this field",
    prop_labelTooltipPosition: "5%",
    prop_labelTooltipDirection: "bottom"
  });

  root.append(label.getElement(), input);
  document.querySelector<HTMLElement>("#app")!.append(root);
}

void mountLabelDefault();
```

### Clickable (`label_clickable`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountClickableLabel() {
  const createLabel = await Framework.UI.Category.UI.Simples.Label.load();
  const label = createLabel(
    {
      prop_labelTitle: "Clickable Label",
      prop_labelTooltipDescription: "Click the label to trigger the CLICK callback",
      prop_labelTooltipDirection: "bottom"
    },
    {
      CLICK: (event, dataArgs, componentArgs) => {
        console.log("clicked", dataArgs, componentArgs);
      }
    }
  );

  document.querySelector<HTMLElement>("#app")!.append(label.getElement());
}

void mountClickableLabel();
```

### With Menu More (`label_with_menu_more`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountLabelWithMenuMore() {
  const createLabel = await Framework.UI.Category.UI.Simples.Label.load();
  const root = document.createElement("div");
  root.className = "form-group";

  const input = document.createElement("input");
  input.id = "label-menu-more-example-input";
  input.className = "form-control";

  const label = createLabel(
    {
      prop_labelTitle: "Profile",
      prop_labelFor: input.id,
      prop_labelTooltipDescription: "Additional information about this field",
      prop_labelGroups: [
        {id: "EDIT_PROFILE", title: "Edit profile", action: "edit-profile"},
        {id: "VIEW_DETAILS", title: "View details", action: "view-details"}
      ],
      prop_labelGroupSelected: "EDIT_PROFILE"
    },
    {
      CHANGE_GROUP: (_event, dataArgs, componentArgs) => {
        console.log("Label group changed:", {
          value: componentArgs?.VALUE,
          group: dataArgs?.GROUP
        });
      },
      SELECT_MENU_ITEM: (_event, dataArgs, componentArgs) => {
        console.log("Label group selection:", {
          value: componentArgs?.VALUE,
          group: dataArgs?.ITEM,
          parent: dataArgs?.PARENT
        });
      }
    }
  );

  root.append(label.getElement(), input);
  document.querySelector<HTMLElement>("#app")!.append(root);
}

void mountLabelWithMenuMore();
```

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

- سند همین component: `component-manager://consumer-docs/consumer.components.fetch.inputs.simple.label`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentLabel/props` |
| `methods` | `component-manager://source/components/componentLabel/methods` |
| `schemas` | `component-manager://source/components/componentLabel/schemas` |
| `main` | `component-manager://source/components/componentLabel/main` |
| `definition` | `component-manager://source/components/componentLabel/definition` |
