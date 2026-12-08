# Input Check Box (`componentInputCheckBox`)

یک گزینهٔ انتخابی برای فرم‌ها نمایش می‌دهد و مقدار انتخاب‌شده را از طریق callback در اختیار برنامه می‌گذارد.

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| Component ID | `component_input_check_box` |
| نام | `componentInputCheckBox` |
| نسخهٔ تعریف | `v1.0.0` |
| Slug | `input-check-box` |
| ورودی lazy | `component-manager/lazy/framework` |
| مسیر فعلی در facade | `Framework.UI.Category.UI.Fetch.Inputs.V1.InputCheckBox` |
| روش بارگذاری | `load()` |

```json
{
  "componentId": "component_input_check_box",
  "name": "componentInputCheckBox",
  "version": "v1.0.0",
  "slug": "input-check-box",
  "consumerEntryPoint": "component-manager/lazy/framework",
  "consumerAccessPath": "Framework.UI.Category.UI.Fetch.Inputs.V1.InputCheckBox",
  "loadMethod": "load",
  "methods": ["CLICK"]
}
```

## دسته‌بندی

**Fetch Components → Inputs → V1**  
شناسه‌ها: `fetch → inputs → v1`.

## استفادهٔ پایه با lazy loading

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountTermsCheckbox() {
  const createCheckbox = await Framework.UI.Category.UI.Fetch.Inputs.V1.InputCheckBox.load();
  const checkbox = createCheckbox({
    prop_name: "termsAccepted",
    prop_value: false,
    prop_title: "Accept the terms",
    prop_labelShow: true,
    prop_labelTitle: "I agree to the terms of service"
  }, {
    CLICK: (_event, _dataArgs, componentArgs) => {
      console.log("Checkbox value:", componentArgs?.VALUE);
    }
  });

  document.querySelector<HTMLElement>("#app")!.append(checkbox.getElement());
}

void mountTermsCheckbox();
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
| `CLICK` | کلیک | کالبک هنگام کلیک روی چک‌باکس | `componentArgs.IS_DISABLE`<br>`componentArgs.VALUE (مقدار فعلی)` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |

## رویدادها

| Method | زمان اجرا | دادهٔ callback |
|---|---|---|
| `CLICK` | با کلیک روی checkbox | `componentArgs.VALUE` مقدار فعلی و `componentArgs.IS_DISABLE` وضعیت غیرفعال بودن را می‌دهد. |

## Propهای پرکاربرد

| Prop | نوع | پیش‌فرض | رفتار |
|---|---|---:|---|
| `prop_name` | `string` | `""` | نام فیلد در فرم. |
| `prop_value` | `any` | `false` | مقدار شروع و وضعیت انتخاب‌شده. |
| `prop_isDisable` | `boolean` | `false` | گزینه را غیرفعال می‌کند. |
| `prop_title` | `string` | `""` | عنوان داخلی گزینه. |
| `prop_labelShow` | `boolean` | `true` | نمایش بخش label را کنترل می‌کند. |
| `prop_labelTitle` | `string \| null` | `null` | متن label. |
| `prop_labelTooltipDescription` | `string \| null` | `null` | توضیح tooltip مربوط به label. |
| `prop_icon` | تعریف آیکون یا `null` | `null` | آیکون کنار عنوان؛ برای آیکون از lazy icon API استفاده کنید. |
| `prop_titleShow` | `boolean` | `true` | نمایش متن عنوان گزینه. |
| `prop_listRules` | `ValidatorRule[]` | `[]` | قانون‌های اعتبارسنجی؛ این بسته فعلاً loader عمومی lazy برای سازنده‌های validator منتشر نمی‌کند. |

برای رنگ، اندازه و جزئیات آیکون حالت‌های selected، unselected و disabled، propهای `prop_borderIcon...` و `prop_titleColor_...` در facade تایپ شده‌اند؛ مقدارهای پیش‌فرض این رنگ‌ها از theme سیستم می‌آیند.

علامت تیک به‌صورت SVG هم‌زمان با فعال‌شدن مقدار رندر می‌شود و به بارگذاری runtime آیکون وابسته نیست. اگر رنگ border برای حالت جاری `null` باشد، رنگ پیش‌فرض primary کتابخانه استفاده می‌شود.

## به‌روزرسانی پس از ساخت

```ts
checkbox.set("prop_value", true);
checkbox.set("prop_isDisable", true);
```

## مثال‌های ثبت‌شده

### Default (`input_check_box_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountInputCheckBoxDefault() {
  const createCheckbox = await Framework.UI.Category.UI.Fetch.Inputs.V1.InputCheckBox.load();
  const checkbox = createCheckbox({
    classList: ["col-12", "border", "p-2"],
    prop_value: true,
    prop_title: "Item CheckBox",
    prop_labelShow: true,
    prop_labelTitle: "Input checkBox",
    prop_labelTooltipDescription: "this is for checkBox"
  }, {
    CLICK: (_event, dataArgs, componentArgs) => console.log("checkbox", dataArgs, componentArgs)
  });

  document.querySelector<HTMLElement>("#app")!.append(checkbox.getElement());
}

void mountInputCheckBoxDefault();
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
| `prop_borderIconClass` | کلاس کادر آیکون | string[] | کلاس‌های CSS کادر آیکون چک‌باکس |
| `prop_borderIconStyles` | استایل کادر آیکون | Record<string, string> | استایل‌های CSS کادر آیکون چک‌باکس |
| `prop_borderIconColor_selected` | رنگ کادر انتخاب‌شده | string \| null | رنگ حاشیه کادر در حالت انتخاب‌شده |
| `prop_borderIconColor_unSelected` | رنگ کادر عدم انتخاب | string \| null | رنگ حاشیه کادر در حالت عدم انتخاب |
| `prop_borderIconColor_disable` | رنگ کادر غیرفعال | string \| null | رنگ حاشیه کادر در حالت غیرفعال |
| `prop_borderIconWidth` | عرض حاشیه کادر | UtilConst.Sizes \| number | ضخامت حاشیه کادر آیکون |
| `prop_borderIconRadius` | شعاع کادر | UtilConst.Sizes \| number | شعاع گوشه‌های کادر آیکون |
| `prop_borderIconOpacity` | شفافیت کادر | number \| null | میزان شفافیت کادر آیکون |
| `prop_borderIconBackground_selected` | پس‌زمینه انتخاب‌شده | string \| null | رنگ پس‌زمینه کادر در حالت انتخاب‌شده |
| `prop_borderIconBackground_unSelected` | پس‌زمینه عدم انتخاب | string \| null | رنگ پس‌زمینه کادر در حالت عدم انتخاب |
| `prop_borderIconBackground_disable` | پس‌زمینه غیرفعال | string \| null | رنگ پس‌زمینه کادر در حالت غیرفعال |
| `prop_iconClass` | کلاس آیکون | string[] | کلاس‌های CSS آیکون |
| `prop_iconStyles` | استایل آیکون | Record<string, string> | استایل‌های CSS آیکون |
| `prop_titleClass` | کلاس عنوان | string[] | کلاس‌های CSS عنوان |
| `prop_titleStyles` | استایل عنوان | Record<string, string> | استایل‌های CSS عنوان |
| `prop_titleColor_selected` | رنگ عنوان انتخاب‌شده | string \| null | رنگ عنوان در حالت انتخاب‌شده |
| `prop_titleColor_unSelected` | رنگ عنوان عدم انتخاب | string \| null | رنگ عنوان در حالت عدم انتخاب |
| `prop_titleColor_disable` | رنگ عنوان غیرفعال | string \| null | رنگ عنوان در حالت غیرفعال |
| `prop_msgRules` | پیام‌های سفارشی | Record<string, string> \| null | دیکشنری پیام‌های جایگزین برای قوانین |
| `prop_validateSize` | اندازه اعتبارسنجی | UtilConst.Sizes | اندازه آیکون و فونت قوانین اعتبارسنجی |
| `prop_iconSuccess` | آیکون موفقیت | UiIcons.IIconDefinition \| null | آیکون نمایش داده شده هنگان عبور موفق اعتبارسنجی |
| `prop_iconError` | آیکون خطا | UiIcons.IIconDefinition \| null | آیکون نمایش داده شده هنگان شکست اعتبارسنجی |

## لینک‌های مرتبط

این بخش مسیرهای قابل استفاده برای مطالعهٔ مستندات و دریافت metadata یا source نسخهٔ منتشرشده را نگه می‌دارد.

### مستندات مصرف‌کننده

- [راهنمای lazy framework](../../../../README.md#lazy-loading) — بارگذاری component و metadata مسیر.
- [فهرست کامپوننت‌ها](../../../README.md) — پیدا کردن راهنماهای مرتبط.
- [راهنمای component discovery برای MCP](../../../../../mcp/component-discovery.md) — قرارداد manifest و discovery.

### منابع MCP

- سند همین component: `component-manager://consumer-docs/consumer.components.fetch.inputs.v1.input-check-box`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentInputCheckBox/props` |
| `methods` | `component-manager://source/components/componentInputCheckBox/methods` |
| `schemas` | `component-manager://source/components/componentInputCheckBox/schemas` |
| `main` | `component-manager://source/components/componentInputCheckBox/main` |
| `definition` | `component-manager://source/components/componentInputCheckBox/definition` |
