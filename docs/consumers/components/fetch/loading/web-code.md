# Web Code (`componentWebCode`)

صفحهٔ خطا یا وضعیت وب با آیکون، دکمهٔ retry و دکمهٔ بستن نمایش می‌دهد.

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| Component ID | `component_web_code` |
| نام | `componentWebCode` |
| نسخه | `v1.0.0` |
| Slug | `web-code` |
| Lazy path فعلی | `Framework.UI.Category.UI.Contents.WebCode` |
| Loader | `load()` |

```json
{"componentId":"component_web_code","name":"componentWebCode","version":"v1.0.0","slug":"web-code","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Contents.WebCode","loadMethod":"load","methods":["RETRY_CLICK"]}
```

## دسته‌بندی

جایگاه فعلی در category registry: **Fetch Components → Loading** (`fetch → loading`). مسیر facade همچنان alias فعلی زیر `Contents` است و در خلاصه آمده است.

## استفاده و callback

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createWebCode = await Framework.UI.Category.UI.Contents.WebCode.load();
const errorView = createWebCode({prop_btnRetryHas: true, prop_btnRetryTitle: "Try again", prop_hasBtnClose: true}, {
  RETRY_CLICK: (_event, _dataArgs, args) => console.log("Retry requested", args?.TITLE)
});
document.querySelector<HTMLElement>("#app")!.append(errorView.getElement());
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
| `RETRY_CLICK` | تلاش دوباره | با کلیک روی دکمه تلاش مجدد فعال می‌شود | `componentArgs.TITLE (عنوان)` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |

## Propهای اصلی

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_icon` | icon definition یا `null` | آیکون WebCode 404 | آیکون وضعیت. |
| `prop_background` | `string \| null` | رنگ shadow grade 4 | پس‌زمینه. |
| `prop_btnRetryHas` | `boolean` | `true` | نمایش دکمهٔ retry. |
| `prop_btnRetryTitle` | `string \| null` | `null` | عنوان retry؛ به callback هم ارسال می‌شود. |
| `prop_btnRetryIcon` | icon definition یا `null` | آیکون reload | آیکون retry. |
| `prop_hasBtnClose` | `boolean` | `true` | نمایش دکمهٔ بستن. |

## مثال ثبت‌شده

### Default (`web_code_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createWebCode = await Framework.UI.Category.UI.Contents.WebCode.load();
const webCode = createWebCode({
  classList: ["col-md-3", "col-12", "border", "p-2", "position-relative"],
  prop_structureStyles: {height: "300px"},
  prop_btnRetryHas: true
}, {
  RETRY_CLICK: () => console.log("Retry clicked")
});
document.querySelector<HTMLElement>("#app")!.append(webCode.getElement());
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
| `prop_iconClass` | کلاس آیکون | string[] | کلاس‌های CSS اعمال شده روی آیکون |
| `prop_iconStyles` | استایل آیکون | Record<string, string> | استایل‌های CSS اعمال شده روی آیکون |
| `prop_btnRetryClass` | کلاس دکمه تلاش مجدد | string[] | کلاس‌های CSS اعمال شده روی دکمه تلاش مجدد |

## لینک‌های مرتبط

این بخش مسیرهای قابل استفاده برای مطالعهٔ مستندات و دریافت metadata یا source نسخهٔ منتشرشده را نگه می‌دارد.

### مستندات مصرف‌کننده

- [راهنمای lazy framework](../../../README.md#lazy-loading) — بارگذاری component و metadata مسیر.
- [فهرست کامپوننت‌ها](../../README.md) — پیدا کردن راهنماهای مرتبط.
- [راهنمای component discovery برای MCP](../../../../mcp/component-discovery.md) — قرارداد manifest و discovery.

### منابع MCP

- سند همین component: `component-manager://consumer-docs/consumer.components.fetch.loading.web-code`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentWebCode/props` |
| `methods` | `component-manager://source/components/componentWebCode/methods` |
| `schemas` | `component-manager://source/components/componentWebCode/schemas` |
| `main` | `component-manager://source/components/componentWebCode/main` |
| `definition` | `component-manager://source/components/componentWebCode/definition` |
