# Page Number (`componentPageNumber`)

نوار شماره‌گذاری صفحه با دکمه‌های قبلی/بعدی و بازه‌ای از شماره‌های صفحه. با هر انتخاب، `prop_pageSelected` به‌روزرسانی می‌شود و رویداد `CHANGE_PAGE` اجرا می‌شود. جهت چیدمان و جهت فلش‌ها از تنظیم جهت صفحه پیروی می‌کند.

## خلاصه‌ی مصرف‌کننده

| فیلد | مقدار |
|---|---|
| Component ID | `component_page_number` |
| نام | `componentPageNumber` |
| نسخه‌ی تعریف | `v1.0.0` |
| Slug | `page-number` |
| ورودی lazy | `component-manager/lazy/framework` |
| مسیر فعلی در facade | `Framework.UI.Category.UI.Contents.PageInit.PageNumber` |
| روش بارگذاری | `load()` |

```json
{
  "componentId": "component_page_number",
  "name": "componentPageNumber",
  "version": "v1.0.0",
  "slug": "page-number",
  "consumerEntryPoint": "component-manager/lazy/framework",
  "consumerAccessPath": "Framework.UI.Category.UI.Contents.PageInit.PageNumber",
  "loadMethod": "load",
  "methods": ["CHANGE_PAGE"]
}
```

## دسته‌بندی

**Content Components → Page Init**  
شناسه‌ها: `contents → pageInit`.

## استفاده‌ی پایه با lazy loading

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountPagination() {
  const createPageNumber = await Framework.UI.Category.UI.Contents.PageInit.PageNumber.load();

  const pagination = createPageNumber(
    {prop_pageSelected: 1, prop_pageTotal: 12},
    {
      CHANGE_PAGE: (_event, dataArgs) => {
        console.log("page:", dataArgs.PAGE);
      },
    },
  );

  document.querySelector<HTMLElement>("#app")!.append(pagination.getElement());
}

void mountPagination();
```

## Propها

| Prop | نوع مصرف‌کننده | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_size` | اندازه‌ی استاندارد پروژه | `M` | ارتفاع نوار و اندازه‌ی فونت شماره‌ها و آیکون‌ها. |
| `prop_pageSelected` | `number` | `1` | شماره‌ی صفحه‌ی فعال (از ۱). |
| `prop_pageTotal` | `number` | `0` | تعداد کل صفحات. با مقدار صفر هیچ صفحه‌ای رندر نمی‌شود. |
| `prop_pageGap` | `number` | `2` | تعداد صفحه‌های نمایش‌داده‌شده قبل و بعد از صفحه‌ی انتخاب‌شده. |
| `prop_backgroundColorForm` | `string` | `secondary` درجه‌ی ۱ | پس‌زمینه‌ی محفظه‌ی نوار. |
| `prop_backgroundColorUnSelected` / `prop_backgroundColorUnSelected2` | `string` | `shan` درجه‌ی ۱ / ۲ | گرادیان صفحه‌های انتخاب‌نشده (بالا/پایین). |
| `prop_backgroundColorSelected` / `prop_backgroundColorSelected2` | `string` | `primary` درجه‌ی ۱ / ۲ | گرادیان صفحه‌ی انتخاب‌شده (بالا/پایین). |
| `prop_colorUnSelected` | `string` | `primary` درجه‌ی ۱ | رنگ متن صفحه‌های انتخاب‌نشده. |
| `prop_colorSelected` | `string` | `shan` درجه‌ی ۱ | رنگ متن صفحه‌ی انتخاب‌شده. |
| `prop_colorIcon` | `string` | `shan` درجه‌ی ۱ | رنگ خط فلش‌ها. |
| `prop_backgroundColorIcon` / `prop_backgroundColorIcon2` | `string` | `primary` درجه‌ی ۱ / ۲ | گرادیان دکمه‌های فلش. |
| `classList` / `styles` | `string[]` / `Record<string, string>` | `[]` / `{}` | کلاس و استایل سفارشی ریشه‌ی کامپوننت. |

## مثال‌های ثبت‌شده

### Default (`page_number_default`)

```ts
const pagination = createPageNumber({prop_pageSelected: 3, prop_pageTotal: 12});
```

### Few pages (`page_number_few`)

```ts
const pagination = createPageNumber({prop_pageSelected: 1, prop_pageTotal: 3, prop_pageGap: 2});
```

### Custom colors (`page_number_custom_colors`)

```ts
const pagination = createPageNumber({
  prop_pageSelected: 5,
  prop_pageTotal: 20,
  prop_backgroundColorSelected: "var(--errorColor1)",
  prop_backgroundColorSelected2: "var(--errorColor2)",
});
```

### RTL (`page_number_rtl`)

```ts
const pagination = createPageNumber({prop_pageSelected: 4, prop_pageTotal: 10, styles: {direction: "rtl"}});
```

### Reactive (`page_number_reactive`)

```ts
const page = new Observable.App(2);
const pagination = createPageNumber({prop_pageSelected: page, prop_pageTotal: 15});
page.set(5); // نوار به‌صورت واکنشی به‌روزرسانی می‌شود
```

## HELPER METHODS

متدهای عمومی مشترک مانند `get`, `set`, `getElement`, `getReactiveElement` و `dispose` در این‌جا تکرار نمی‌شوند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| `CHANGE_PAGE` | تغییر صفحه | پس از انتخاب صفحه توسط کاربر اجرا می‌شود. | `PAGE` | `void` |

## EVENTS

callbackها با امضای `(event, dataArgs, componentArgs)` اجرا می‌شوند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| `CHANGE_PAGE` | تغییر صفحه | با شماره‌ی صفحه‌ی جدید پس از کلیک روی شماره یا فلش. | `PAGE` | `void` |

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

- سند همین component: `component-manager://consumer-docs/consumer.components.contents.page-init.page-number`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentPageNumber/props` |
| `methods` | `component-manager://source/components/componentPageNumber/methods` |
| `schemas` | `component-manager://source/components/componentPageNumber/schemas` |
| `main` | `component-manager://source/components/componentPageNumber/main` |
| `definition` | `component-manager://source/components/componentPageNumber/definition` |
