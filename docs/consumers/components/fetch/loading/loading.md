# Loading (`componentLoading`)

پوشانندهٔ loading دایره‌ای را روی محتوای والد نمایش می‌دهد و می‌تواند پس از تأخیر تعیین‌شده دکمهٔ لغو نشان دهد.

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| Component ID | `component_loading` |
| نام | `componentLoading` |
| نسخه | `v1.0.0` |
| Slug | `loading` |
| Lazy path فعلی | `Framework.UI.Category.UI.Contents.Loading` |
| Loader | `load()` |

```json
{"componentId":"component_loading","name":"componentLoading","version":"v1.0.0","slug":"loading","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Contents.Loading","loadMethod":"load","methods":["CANCEL"]}
```

## دسته‌بندی

جایگاه فعلی در category registry: **Fetch Components → Loading** (`fetch → loading`). مسیر facade هنوز alias قدیمی زیر `Contents` است؛ از همان مسیر facade بالا بارگذاری کنید.

## استفاده

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createLoading = await Framework.UI.Category.UI.Contents.Loading.load();
const loading = createLoading({
  classList: ["col-12", "position-relative"],
  prop_structureStyles: {position: "relative", minHeight: "200px"},
  prop_loadingWidth: 60,
  prop_loadingHeight: 60,
  prop_showCancel: true,
  prop_cancelDelay: 2000
}, {
  CANCEL: () => console.log("Loading cancelled")
});
document.querySelector<HTMLElement>("#app")!.append(loading.getElement());
```

## Propها

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_type` | `LoadingType` | `CIRCLE` | نوع animation؛ در حال حاضر circle ثبت شده است. |
| `prop_icon` | icon definition یا `null` | `null` | آیکون loading سفارشی. |
| `prop_backgroundLoading` | `string` | رنگ primary grade 1 | رنگ loading. |
| `prop_backgroundShadow` | `string` | رنگ shadow grade 4 | رنگ لایهٔ سایه. |
| `prop_loadingWidth` / `prop_loadingHeight` | `number` | `80` / `80` | اندازهٔ نشانگر. |
| `prop_showCancel` | `boolean` | `false` | نمایش دکمهٔ لغو. |
| `prop_cancelDelay` | `number` | `2000` | تأخیر نمایش دکمه بر حسب ms. |

## مثال ثبت‌شده

### Default (`loading_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createLoading = await Framework.UI.Category.UI.Contents.Loading.load();
const loading = createLoading({
  classList: ["col-12", "border", "rounded", "p-2"],
  styles: {minHeight: "200px"},
  prop_structureStyles: {position: "relative", minHeight: "200px"},
  prop_loadingWidth: 60,
  prop_loadingHeight: 60,
  prop_showCancel: true,
  prop_cancelDelay: 2000
}, {CANCEL: () => console.log("Loading cancelled!")});
document.querySelector<HTMLElement>("#app")!.append(loading.getElement());
```

## منابع

- [Lazy framework](../../../README.md#lazy-loading) · [Component discovery](../../../../mcp/component-discovery.md)

## HELPER METHODS

این جدول متدهای اختصاصی‌ای را نشان می‌دهد که مصرف‌کننده مستقیماً روی نمونه فراخوانی می‌کند. متدهای عمومی مشترک مانند `get`, `set`, `getElement`, `getReactiveElement` و `dispose` در اینجا تکرار نمی‌شوند؛ callbackها در بخش EVENTS مستند شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| — | بدون متد کمکی اختصاصی | این کامپوننت متد helper اختصاصی برای فراخوانی مستقیم ندارد. | — | — |

## EVENTS

callbackها با امضای `(event, dataArgs, componentArgs)` اجرا می‌شوند. `dataArgs` دادهٔ رخداد و `componentArgs` مقادیر propهایی است که در تنظیم callback تعریف شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| `CANCEL` | لغو | پس از لغو پنجره یا عملیات فراخوانی می‌شود. | `componentArgs.SHOW_CANCEL`<br>`componentArgs.CANCEL_DELAY` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |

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

- سند همین component: `component-manager://consumer-docs/consumer.components.fetch.loading.loading`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentLoading/props` |
| `methods` | `component-manager://source/components/componentLoading/methods` |
| `schemas` | `component-manager://source/components/componentLoading/schemas` |
| `main` | `component-manager://source/components/componentLoading/main` |
| `definition` | `component-manager://source/components/componentLoading/definition` |
