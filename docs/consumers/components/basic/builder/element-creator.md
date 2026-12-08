# Element Creator (`componentElementCreator`)

یک کامپوننت مرجع را در حالت render/edit نشان می‌دهد و امکان تنظیم propهای آن، حذف یا انتخاب column را فراهم می‌کند. `SETTING_CREATE` و `SETTING_EDIT` دو گردش جدا برای افزودن یا ویرایش کامپوننت هستند.

## خلاصهٔ مصرف‌کننده

`component_element_creator` · slug: `element-creator` · نسخهٔ `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Basic.Builder.ElementCreator` · **Basic Components → Builder** (`basic → builder`).

```json
{"componentId":"component_element_creator","name":"componentElementCreator","version":"v1.0.0","slug":"element-creator","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Basic.Builder.ElementCreator","loadMethod":"load","methods":["CLICK_SETTINGS","CLICK_DELETE","COLUMN_CHANGE","CHILDREN_DISPLAY_CHANGE","SETTINGS_APPLY","STYLE_CHANGE","SETTINGS_OPEN","SETTINGS_CLOSE"]}
```

## دسته‌بندی

**Basic Components → Builder**
شناسه‌ها: `basic → builder`.

## محدودیت استفاده در lazy consumer API

`prop_component` و `prop_components` در حال حاضر از نوع constructor تابعی کامپوننت هستند. lazy facade، به‌جای constructor، ورودی‌ای با `.load()` می‌دهد؛ در نتیجه مقدار مرجع لازم برای سازندهٔ فعلی را نمی‌توان از API lazy به دست آورد. مثال‌های source از `UiCategory.UI.Inputs.Input` استفاده می‌کنند که constructor داخلی است و در این راهنما به‌عنوان API مصرف‌کننده معرفی نمی‌شود. برای استفادهٔ واقعی از creator باید پشتیبانی از lazy component entry در propهای creator اضافه شود یا constructor عمومی جداگانه‌ای منتشر شود.

## Propها

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_mode` | `"RENDER" \| "EDIT" \| "SETTING_CREATE" \| "SETTING_EDIT"` | `"RENDER"` | تعیین نمای کامپوننت و گردش تنظیمات. |
| `prop_component` | `Function \| null` | `null` | constructor کامپوننت مرجع. |
| `prop_components` | `Function[] \| null` | `null` | فهرست constructorهای مجاز در انتخاب کامپوننت. |
| `prop_componentProperties` | `Record<string,any>` | تنظیمات اولیهٔ Input | propهای نمونهٔ مرجع. |
| `prop_hasHeaderSetting`, `prop_hasHeaderDelete`, `prop_hasHeaderColumn` | `boolean` | `true` | نمایش actionهای setting، delete و column در header. |
| `prop_hasHeaderChildrenMode` | `boolean` | `false` | نمایش تغییر حالت render/editor برای فرزندها. |
| `prop_hasTabComponent`, `prop_hasTabProps` | `boolean` | `true` | مجوز نمایش تب‌های component و props در حالت ویرایش تنظیمات. |
| `prop_settingsUsePageSetting`, `prop_settingsUseExternalPageSetting` | `boolean` | `false` | تنظیم مسیر ارسال محتوای setting به host صفحه. |

## HELPER METHODS

این جدول متدهای اختصاصی‌ای را نشان می‌دهد که مصرف‌کننده مستقیماً روی نمونه فراخوانی می‌کند. متدهای عمومی مشترک مانند `get`, `set`, `getElement`, `getReactiveElement` و `dispose` در اینجا تکرار نمی‌شوند؛ callbackها در بخش EVENTS مستند شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| `call_openSettings(event?: Event)` | بازکردن تنظیمات محلی | پنجرهٔ تنظیمات همین نمونه را باز می‌کند و callback رویداد `CLICK_SETTINGS` را اجرا می‌کند. | `event?` | `void` |
| `call_openSettingsPage(event?: Event, mountHost?: HTMLElement, workflowSource?: TStepRef)` | بازکردن تنظیمات صفحه | تنظیمات را از مسیر صفحه باز می‌کند؛ برای اتصال workflow، `workflowSource` را فقط در integrationهای مبتنی بر CoreEvent بدهید. | `event?`; `mountHost?`; `workflowSource?` | `void` |
| `call_showSettingsPageSetting(content: ReactiveElement, mountHost?: HTMLElement)` | نمایش محتوای تنظیمات | محتوای reactive داده‌شده را در میزبان تنظیمات صفحه نمایش می‌دهد. | `content`; `mountHost?` | `void` |

## EVENTS

callbackها با امضای `(event, dataArgs, componentArgs)` اجرا می‌شوند. `dataArgs` دادهٔ رخداد و `componentArgs` مقادیر propهایی است که در تنظیم callback تعریف شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| `CLICK_SETTINGS` | بازکردن تنظیمات | پس از درخواست بازکردن تنظیمات فراخوانی می‌شود. | — | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `CLICK_DELETE` | حذف | پس از درخواست حذف فراخوانی می‌شود. | — | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `COLUMN_CHANGE` | تغییر ستون | پس از تغییر اندازه یا مقدار ستون فراخوانی می‌شود. | `dataArgs.COLUMN (ستون)` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `CHILDREN_DISPLAY_CHANGE` | تغییر نمایش فرزندان | پس از تغییر حالت نمایش فرزندان فراخوانی می‌شود. | `dataArgs.MODE (حالت)` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `SETTINGS_APPLY` | اعمال تنظیمات | پس از تأیید و اعمال تنظیمات فراخوانی می‌شود. | `dataArgs.COMPONENT`<br>`dataArgs.PROPERTIES` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `STYLE_CHANGE` | تغییر استایل | پس از تغییر استایل فراخوانی می‌شود. | `dataArgs.COMPONENT`<br>`dataArgs.PROPERTIES` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `SETTINGS_OPEN` | بازکردن تنظیمات | هنگام بازشدن پنجرهٔ تنظیمات فراخوانی می‌شود. | `dataArgs.CONTENT`<br>`dataArgs.MODE (حالت)` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `SETTINGS_CLOSE` | بستن تنظیمات | هنگام بسته‌شدن پنجرهٔ تنظیمات فراخوانی می‌شود. | — | `void`؛ مقدار برگشتی استفاده نمی‌شود. |

## رویدادها

`COLUMN_CHANGE` دارای `dataArgs.COLUMN` است؛ `CHILDREN_DISPLAY_CHANGE` دارای `dataArgs.MODE`؛ `SETTINGS_APPLY` و `STYLE_CHANGE` مقدار component و `PROPERTIES` را می‌فرستند؛ `SETTINGS_OPEN` محتوای setting و mode را در `CONTENT` و `MODE` می‌دهد. `CLICK_SETTINGS`, `CLICK_DELETE` و `SETTINGS_CLOSE` payload اختصاصی ندارند.

## مثال‌های ثبت‌شده در source

### Render (`element_creator_render`)

### Edit (`element_creator_edit`)

### Setting (`element_creator_setting`)

هر سه نمونه برای مقداردهی `prop_component` به constructor داخلی `UiCategory.UI.Inputs.Input` نیاز دارند. تا پشتیبانی lazy component entry در creator اضافه نشود، از API مصرف‌کنندهٔ منتشرشده قابل‌اجرا نیستند.

## منابع

- [Lazy framework](../../../README.md#lazy-loading) · [Component discovery](../../../../mcp/component-discovery.md)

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

- سند همین component: `component-manager://consumer-docs/consumer.components.basic.builder.element-creator`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentElementCreator/props` |
| `methods` | `component-manager://source/components/componentElementCreator/methods` |
| `schemas` | `component-manager://source/components/componentElementCreator/schemas` |
| `main` | `component-manager://source/components/componentElementCreator/main` |
| `definition` | `component-manager://source/components/componentElementCreator/definition` |
