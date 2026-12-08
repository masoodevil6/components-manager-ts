# Page Data (`componentPageData`)

خلاصه‌ی متنی صفحه‌بندی به شکل «از X تا Y» و «کل Z». زبان برچسب‌ها به‌صورت پیش‌فرض از جهت صفحه استخراج می‌شود (RTL → فارسی، LTR → انگلیسی) و با `prop_langSelected` قابل تغییر است.

## خلاصه‌ی مصرف‌کننده

| فیلد | مقدار |
|---|---|
| Component ID | `component_page_data` |
| نام | `componentPageData` |
| نسخه‌ی تعریف | `v1.0.0` |
| Slug | `page-data` |
| ورودی lazy | `component-manager/lazy/framework` |
| مسیر فعلی در facade | `Framework.UI.Category.UI.Contents.PageInit.PageData` |
| روش بارگذاری | `load()` |

```json
{
  "componentId": "component_page_data",
  "name": "componentPageData",
  "version": "v1.0.0",
  "slug": "page-data",
  "consumerEntryPoint": "component-manager/lazy/framework",
  "consumerAccessPath": "Framework.UI.Category.UI.Contents.PageInit.PageData",
  "loadMethod": "load",
  "methods": []
}
```

## دسته‌بندی

**Content Components → Page Init**  
شناسه‌ها: `contents → pageInit`.

## استفاده‌ی پایه با lazy loading

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountPageData() {
  const createPageData = await Framework.UI.Category.UI.Contents.PageInit.PageData.load();

  const summary = createPageData({
    prop_fromData: 1,
    prop_toData: 10,
    prop_totalData: 240,
  });

  document.querySelector<HTMLElement>("#app")!.append(summary.getElement());
}

void mountPageData();
```

## Propها

| Prop | نوع مصرف‌کننده | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_size` | اندازه‌ی استاندارد پروژه | `M` | ارتفاع و اندازه‌ی فونت خلاصه. |
| `prop_fromData` | `number` | `0` | شماره‌ی اولین رکورد صفحه‌ی جاری. |
| `prop_toData` | `number` | `0` | شماره‌ی آخرین رکورد صفحه‌ی جاری. |
| `prop_totalData` | `number` | `0` | تعداد کل رکوردها. |
| `prop_colorDescription` | `string` | `primary` درجه‌ی ۱ | رنگ کلمات رابط و خط جداکننده. |
| `prop_colorData` | `string` | `secondary` درجه‌ی ۱ | رنگ مقادیر عددی. |
| `prop_langSelected` | `"fa" \| "en" \| null` | `null` | زبان برچسب‌ها؛ `null` یعنی پیروی از جهت صفحه. |
| `prop_langs` | `Record<string, {fromPage, toPage, totalPage}>` | `fa`/`en` | مجموعه‌ی برچسب‌ها به ازای هر زبان. |
| `classList` / `styles` | `string[]` / `Record<string, string>` | `[]` / `{}` | کلاس و استایل سفارشی ریشه‌ی کامپوننت. |

## مثال‌های ثبت‌شده

### Default (`page_data_default`)

```ts
const summary = createPageData({prop_fromData: 1, prop_toData: 10, prop_totalData: 240});
```

### Persian (`page_data_persian`)

```ts
const summary = createPageData({
  prop_fromData: 1,
  prop_toData: 10,
  prop_totalData: 240,
  prop_langSelected: "fa",
  styles: {direction: "rtl"},
});
```

### Custom colors (`page_data_custom_colors`)

```ts
const summary = createPageData({
  prop_fromData: 21,
  prop_toData: 30,
  prop_totalData: 96,
  prop_colorDescription: "var(--errorColor1)",
  prop_colorData: "var(--errorColor2)",
});
```

### Reactive (`page_data_reactive`)

```ts
const total = new Observable.App(120);
const summary = createPageData({prop_fromData: 1, prop_toData: 10, prop_totalData: total});
total.set(140); // خلاصه به‌صورت واکنشی به‌روزرسانی می‌شود
```

## HELPER METHODS

متدهای عمومی مشترک مانند `get`, `set`, `getElement`, `getReactiveElement` و `dispose` در این‌جا تکرار نمی‌شوند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| — | بدون متد کمکی اختصاصی | این کامپوننت متد helper اختصاصی ندارد. | — | — |

## EVENTS

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| — | بدون رویداد عمومی | این کامپوننت callback عمومی ثبت نمی‌کند. | — | — |

## Propهای تکمیلی

| Prop | عنوان | نوع | توضیح |
|---|---|---|---|
| `selector` | سلکتور | string \| null | سلکتور عنصر هدف برای جای‌گذاری کامپوننت |
| `append` | افزودن به عنصر هدف | boolean | افزودن به عنصر هدف یا جایگزینی محتوای آن |
| `prop_show` | نمایش | boolean | وضعیت نمایش یا مخفی‌بودن کامپوننت |
| `prop_structureClass` | کلاس‌های ساختار | string[] | کلاس‌های CSS لایه‌ی ساختاری |
| `prop_structureStyles` | استایل‌های ساختار | Record<string, any> | استایل‌های CSS لایه‌ی ساختاری |

## لینک‌های مرتبط

این بخش مسیرهای قابل استفاده برای مطالعهٔ مستندات و دریافت metadata یا source نسخهٔ منتشرشده را نگه می‌دارد.

### مستندات مصرف‌کننده

- [راهنمای lazy framework](../../../README.md#lazy-loading) — بارگذاری component و metadata مسیر.
- [فهرست کامپوننت‌ها](../../README.md) — پیدا کردن راهنماهای مرتبط.
- [راهنمای component discovery برای MCP](../../../../mcp/component-discovery.md) — قرارداد manifest و discovery.

### منابع MCP

- سند همین component: `component-manager://consumer-docs/consumer.components.contents.page-init.page-data`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentPageData/props` |
| `methods` | `component-manager://source/components/componentPageData/methods` |
| `schemas` | `component-manager://source/components/componentPageData/schemas` |
| `main` | `component-manager://source/components/componentPageData/main` |
| `definition` | `component-manager://source/components/componentPageData/definition` |
