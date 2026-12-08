# Select Custom Simple (`componentSelectCustomSimple`)

انتخاب‌گر سفارشی با جست‌وجوی گزینه‌ها و نمایش اختیاری پیشوند هر گزینه. گزینه‌ها با `id`، `name` و `prefix` تعریف می‌شوند.

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| Component ID | `component_select_custom_simple` |
| نام | `componentSelectCustomSimple` |
| نسخهٔ تعریف | `v1.0.0` |
| Slug | `select-custom-simple` |
| ورودی lazy | `component-manager/lazy/framework` |
| مسیر فعلی در facade | `Framework.UI.Category.UI.Simples.SelectCustomSimple` |
| روش بارگذاری | `load()` |

```json
{
  "componentId": "component_select_custom_simple",
  "name": "componentSelectCustomSimple",
  "version": "v1.0.0",
  "slug": "select-custom-simple",
  "consumerEntryPoint": "component-manager/lazy/framework",
  "consumerAccessPath": "Framework.UI.Category.UI.Simples.SelectCustomSimple",
  "loadMethod": "load",
  "methods": ["SELECT_CHANGE", "SELECT_SEARCH", "SELECT_OPEN", "SELECT_CLOSE"]
}
```

## دسته‌بندی

**کامپوننت‌های دریافت داده → ورودی‌ها → ساده**  
`fetch → inputs → simple`

شناسه‌های دسته‌بندی: `fetch → inputs → simple`. مسیر facade در lazy API جداست و در خلاصه آمده است.

## استفادهٔ پایه با lazy loading

`prop_selectValue` باید با `id` یکی از گزینه‌ها برابر باشد. در این نمونه prefix و نام هر گزینه نمایش داده می‌شوند:

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountSimpleSelect() {
  const createSelect = await Framework.UI.Category.UI.Simples.SelectCustomSimple.load();
  const select = createSelect(
    {
      classList: ["col-md-6", "col-12"],
      prop_selectName: "select_example",
      prop_selectValue: 1,
      prop_selectPlaceholder: "Choose an option",
      prop_selectTypeShow: "both",
      prop_selectOptions: [
        {id: 1, prefix: "A", name: "Option A"},
        {id: 2, prefix: "B", name: "Option B"},
        {id: 3, prefix: "C", name: "Option C"}
      ]
    },
    {
      SELECT_CHANGE: (_event, _dataArgs, componentArgs) => {
        console.log("Selected", componentArgs?.VALUE);
      }
    }
  );

  document.querySelector<HTMLElement>("#app")!.append(select.getElement());
}

void mountSimpleSelect();
```

اگر `prop_selectName` مقدار داشته باشد، مقدار انتخاب‌شده در input پنهان فرم ثبت می‌شود؛ هنگام غیرفعال‌بودن انتخاب‌گر این input ساخته نمی‌شود.

## HELPER METHODS

این جدول متدهای اختصاصی‌ای را نشان می‌دهد که مصرف‌کننده مستقیماً روی نمونه فراخوانی می‌کند. متدهای عمومی مشترک مانند `get`, `set`, `getElement`, `getReactiveElement` و `dispose` در اینجا تکرار نمی‌شوند؛ callbackها در بخش EVENTS مستند شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| — | بدون متد کمکی اختصاصی | این کامپوننت متد helper اختصاصی برای فراخوانی مستقیم ندارد. | — | — |

## EVENTS

callbackها با امضای `(event, dataArgs, componentArgs)` اجرا می‌شوند. `dataArgs` دادهٔ رخداد و `componentArgs` مقادیر propهایی است که در تنظیم callback تعریف شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| `SELECT_CHANGE` | تغییر انتخاب | پس از تغییر گزینهٔ انتخاب‌شده فراخوانی می‌شود. | `componentArgs.VALUE (مقدار فعلی)` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `SELECT_SEARCH` | جست‌وجوی گزینه‌ها | هنگام جست‌وجو در گزینه‌ها فراخوانی می‌شود. | `componentArgs.VALUE (مقدار فعلی)` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `SELECT_OPEN` | بازکردن فهرست | هنگام بازشدن فهرست انتخاب فراخوانی می‌شود. | `componentArgs.VALUE (مقدار فعلی)` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `SELECT_CLOSE` | بستن فهرست | هنگام بسته‌شدن فهرست انتخاب فراخوانی می‌شود. | `componentArgs.VALUE (مقدار فعلی)` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |

## رویدادها

| Method | زمان اجرا | `componentArgs.VALUE` |
|---|---|---|
| `SELECT_CHANGE` | انتخاب گزینه | `id` گزینهٔ انتخاب‌شده (`string \| number`). |
| `SELECT_SEARCH` | تغییر متن جست‌وجو | عبارت جست‌وجو. |
| `SELECT_OPEN` | بازشدن فهرست | مقدار انتخاب‌شدهٔ فعلی. |
| `SELECT_CLOSE` | بسته‌شدن فهرست | مقدار انتخاب‌شدهٔ فعلی. |

## Propها

### انتخاب و مقدار فرم

| Prop | نوع مصرف‌کننده | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_selectName` | `string \| null` | `null` | نام input پنهان فرم؛ برای ارسال مقدار انتخاب‌شده با فرم تعیینش کنید. |
| `prop_selectValue` | `string \| number \| null` | `null` | `id` انتخاب‌شده. |
| `prop_selectDisable` | `boolean` | `false` | غیرفعال‌کردن انتخاب‌گر و جلوگیری از نمایش فهرست. |
| `prop_selectOptions` | `SelectCustomSimpleOption[] \| null` | `null` | گزینه‌های قابل انتخاب با ساختار `{id, name, prefix}`. هر سه فیلد باید `string` یا `number` باشند. |
| `prop_selectPlaceholder` | `string \| null` | `null` | متن زمان نبود انتخاب. |
| `prop_selectTypeShow` | `"just_name" \| "just_prefix" \| "both"` | `"both"` | انتخاب نمایش نام، پیشوند یا هر دو. |
| `prop_prefixItemsWidth` | `string` | `"40px"` | عرض بخش پیشوند در گزینه‌ها. |

### ظاهر

| Prop | نوع مصرف‌کننده | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_selectClass` | `string[]` | `["form-control"]` | کلاس‌های کنترل انتخاب. |
| `prop_selectStyles` | `Record<string, string>` | `{}` | styleهای inline کنترل انتخاب. |
| `prop_selectHeaderStylesEnabled` | `boolean` | `true` | فعال یا غیرفعال‌کردن استایل‌های استاندارد header انتخاب‌گر. |
| `prop_selectBorderTopLeftRadiusHas` | `boolean` | `true` | نمایش شعاع گوشهٔ بالا-چپ. |
| `prop_selectBorderTopRightRadiusHas` | `boolean` | `true` | نمایش شعاع گوشهٔ بالا-راست. |
| `prop_selectBorderBottomLeftRadiusHas` | `boolean` | `true` | نمایش شعاع گوشهٔ پایین-چپ. |
| `prop_selectBorderBottomRightRadiusHas` | `boolean` | `true` | نمایش شعاع گوشهٔ پایین-راست. |
| `prop_selectBorderTopHas` | `boolean` | `true` | نمایش border بالا. |
| `prop_selectBorderRightHas` | `boolean` | `true` | نمایش border راست. |
| `prop_selectBorderBottomHas` | `boolean` | `true` | نمایش border پایین. |
| `prop_selectBorderLeftHas` | `boolean` | `true` | نمایش border چپ. |

## به‌روزرسانی پس از ساخت

```ts
select.set("prop_selectValue", 2);
select.set("prop_selectDisable", true);
```

## مثال‌های ثبت‌شده برای Select Custom Simple

### Default (`select_custom_simple_default`)

نمونهٔ اصلی یک گزینه را از ابتدا انتخاب می‌کند و رویدادهای انتخاب، جست‌وجو، بازشدن و بسته‌شدن را گزارش می‌دهد:

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountSelectCustomSimpleDefault() {
  const createSelect = await Framework.UI.Category.UI.Simples.SelectCustomSimple.load();
  const select = createSelect(
    {
      classList: ["col-md-6", "col-12"],
      prop_selectName: "select_example",
      prop_selectValue: 1,
      prop_selectPlaceholder: "Choose an option",
      prop_selectTypeShow: "both",
      prop_selectOptions: [
        {id: 1, prefix: "A", name: "Option A"},
        {id: 2, prefix: "B", name: "Option B"},
        {id: 3, prefix: "C", name: "Option C"}
      ]
    },
    {
      SELECT_CHANGE: (_event, _dataArgs, componentArgs) => console.log("Selected", componentArgs?.VALUE),
      SELECT_SEARCH: (_event, _dataArgs, componentArgs) => console.log("Search", componentArgs?.VALUE),
      SELECT_OPEN: () => console.log("Select opened"),
      SELECT_CLOSE: () => console.log("Select closed")
    }
  );

  document.querySelector<HTMLElement>("#app")!.append(select.getElement());
}

void mountSelectCustomSimpleDefault();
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

- سند همین component: `component-manager://consumer-docs/consumer.components.fetch.inputs.simple.select-custom-simple`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentSelectCustomSimple/props` |
| `methods` | `component-manager://source/components/componentSelectCustomSimple/methods` |
| `schemas` | `component-manager://source/components/componentSelectCustomSimple/schemas` |
| `main` | `component-manager://source/components/componentSelectCustomSimple/main` |
| `definition` | `component-manager://source/components/componentSelectCustomSimple/definition` |
