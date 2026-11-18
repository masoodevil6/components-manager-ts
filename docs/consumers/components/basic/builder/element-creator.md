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

## رویدادها

`COLUMN_CHANGE` دارای `dataArgs.COLUMN` است؛ `CHILDREN_DISPLAY_CHANGE` دارای `dataArgs.MODE`؛ `SETTINGS_APPLY` و `STYLE_CHANGE` مقدار component و `PROPERTIES` را می‌فرستند؛ `SETTINGS_OPEN` محتوای setting و mode را در `CONTENT` و `MODE` می‌دهد. `CLICK_SETTINGS`, `CLICK_DELETE` و `SETTINGS_CLOSE` payload اختصاصی ندارند.

## مثال‌های ثبت‌شده در source

### Render (`element_creator_render`)

### Edit (`element_creator_edit`)

### Setting (`element_creator_setting`)

هر سه نمونه برای مقداردهی `prop_component` به constructor داخلی `UiCategory.UI.Inputs.Input` نیاز دارند. تا پشتیبانی lazy component entry در creator اضافه نشود، از API مصرف‌کنندهٔ منتشرشده قابل‌اجرا نیستند.

## منابع

- [Lazy framework](../../../README.md#lazy-loading) · [Component discovery](../../../../mcp/component-discovery.md)
