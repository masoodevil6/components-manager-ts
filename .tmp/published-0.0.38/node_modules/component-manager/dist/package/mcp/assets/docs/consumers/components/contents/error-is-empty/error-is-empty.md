# Error Is Empty (`componentErrorIsEmpty`)

حالت خالی یا خطا را با آیکون و عنوان نشان می‌دهد و در صورت نیاز دکمهٔ retry ارائه می‌کند.

## خلاصهٔ مصرف‌کننده

`component_error_is_empty` · slug: `error-is-empty` · نسخهٔ `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Contents.ErrorIsEmpty` · **Content Components** (`contents`).

```json
{"componentId":"component_error_is_empty","name":"componentErrorIsEmpty","version":"v1.0.0","slug":"error-is-empty","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Contents.ErrorIsEmpty","loadMethod":"load","methods":["BTN_CLICK"]}
```

## دسته‌بندی

**Content Components**
شناسه‌ها: `contents`.

## استفادهٔ پایه

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const state = await Framework.UI.Category.UI.Contents.ErrorIsEmpty.load({
  prop_title: "No results found",
  prop_btnHas: true,
  prop_btnTitle: "Try again"
}, {
  BTN_CLICK: () => reloadResults()
});

document.querySelector<HTMLElement>("#app")!.append(state.getElement());
```

## HELPER METHODS

این جدول متدهای اختصاصی‌ای را نشان می‌دهد که مصرف‌کننده مستقیماً روی نمونه فراخوانی می‌کند. متدهای عمومی مشترک مانند `get`, `set`, `getElement`, `getReactiveElement` و `dispose` در اینجا تکرار نمی‌شوند؛ callbackها در بخش EVENTS مستند شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| — | بدون متد کمکی اختصاصی | این کامپوننت API helper اختصاصی ندارد؛ برای تعامل از propها و callbackهای بخش EVENTS استفاده کنید. | — | — |

## EVENTS

callbackها با امضای `(event, dataArgs, componentArgs)` اجرا می‌شوند. `dataArgs` دادهٔ رخداد و `componentArgs` مقادیر propهایی است که در تنظیم callback تعریف شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| `BTN_CLICK` | کلیک دکمه | با کلیک روی دکمه retry فعال می‌شود | `componentArgs.TITLE (عنوان)` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |

## رویدادها و Propها

`BTN_CLICK` با کلیک روی دکمه اجرا می‌شود. `componentArgs.TITLE` مقدار `prop_btnTitle` را می‌دهد.

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_title` | `string` | `""` | پیام اصلی حالت خالی/خطا. |
| `prop_icon` | تعریف آیکون یا `null` | آیکون هشدار | آیکون پیام. |
| `prop_btnHas` | `boolean` | `false` | نمایش یا پنهان‌کردن دکمه. |
| `prop_btnTitle` | `string \| null` | `null` | عنوان دکمه. |
| `prop_btnIcon` | تعریف آیکون یا `null` | آیکون reload | آیکون دکمه. |
| `prop_borderClass`, `prop_borderStyles`, `prop_borderColor` | کلاس، style و رنگ | `p-2`, خالی، رنگ warning | ظاهر قاب. |
| `prop_iconClass`, `prop_iconStyles` | کلاس و style | `font-30pt text-danger`, آیکون centered | ظاهر آیکون. |
| `prop_titleColor`, `prop_titleClass`, `prop_titleStyles` | رنگ، کلاس و style | رنگ primary، `text-center`, خالی | ظاهر عنوان. |
| `prop_btnClass`, `prop_btnStyles` | کلاس و style | `mx-auto`, cursor pointer | ظاهر دکمه. |

آیکون سفارشی را از lazy icon API بارگذاری و در `prop_icon` یا `prop_btnIcon` قرار دهید.

## مثال‌های ثبت‌شده

### Default (`error_is_empty_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const state = await Framework.UI.Category.UI.Contents.ErrorIsEmpty.load({
  prop_title: "Error is empty",
  prop_btnHas: true
}, {
  BTN_CLICK: () => console.log("[ErrorIsEmptyExample] Retry clicked")
});
document.querySelector<HTMLElement>("#app")!.append(state.getElement());
```

## منابع

- [Lazy framework](../../../README.md#lazy-loading) · [Lazy icons](../../../README.md#lazy-loading) · [Component discovery](../../../../mcp/component-discovery.md)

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

- سند همین component: `component-manager://consumer-docs/consumer.components.contents.error-is-empty.error-is-empty`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentErrorIsEmpty/props` |
| `methods` | `component-manager://source/components/componentErrorIsEmpty/methods` |
| `schemas` | `component-manager://source/components/componentErrorIsEmpty/schemas` |
| `main` | `component-manager://source/components/componentErrorIsEmpty/main` |
| `definition` | `component-manager://source/components/componentErrorIsEmpty/definition` |
