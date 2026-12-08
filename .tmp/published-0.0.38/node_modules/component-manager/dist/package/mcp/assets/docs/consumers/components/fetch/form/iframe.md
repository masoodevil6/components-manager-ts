# Iframe (`componentIframe`)

یک URL را در iframe و قاب componentBorder نمایش می‌دهد. ارتفاع را می‌توان ثابت گذاشت یا با حالت auto از محتوای iframe گرفت.

## خلاصهٔ مصرف‌کننده

`component_iframe` · slug: `iframe` · نسخه: `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Fetch.Iframe` · **Fetch Components → Form** (`fetch → form`). مسیر facade مستقیم زیر `Fetch` است.

```json
{"componentId":"component_iframe","name":"componentIframe","version":"v1.0.0","slug":"iframe","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Fetch.Iframe","loadMethod":"load","methods":[]}
```

## دسته‌بندی

**Fetch Components → Form**
شناسه‌ها: `fetch → form`.

## HELPER METHODS

این جدول متدهای اختصاصی‌ای را نشان می‌دهد که مصرف‌کننده مستقیماً روی نمونه فراخوانی می‌کند. متدهای عمومی مشترک مانند `get`, `set`, `getElement`, `getReactiveElement` و `dispose` در اینجا تکرار نمی‌شوند؛ callbackها در بخش EVENTS مستند شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| — | بدون متد کمکی اختصاصی | این کامپوننت متد helper اختصاصی برای فراخوانی مستقیم ندارد. | — | — |

## EVENTS

callbackها با امضای `(event, dataArgs, componentArgs)` اجرا می‌شوند. `dataArgs` دادهٔ رخداد و `componentArgs` مقادیر propهایی است که در تنظیم callback تعریف شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| — | بدون رویداد عمومی | این کامپوننت callback عمومی در API مصرف‌کننده ثبت نمی‌کند. | — | — |

## Propهای اصلی

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_url` | `string` | `""` | صفحهٔ iframe. |
| `prop_width` | `string \| number` | `"100%"` | عرض iframe. |
| `prop_height` | `string \| number` | `"1000"` | ارتفاع ثابت. |
| `prop_heightAuto` | `boolean` | `true` | تنظیم ارتفاع خودکار. |
| `prop_iframeClass` | `string[]` | `[]` | کلاس‌های iframe. |
| `prop_iframeStyles` | `Record<string,string>` | `{}` | styleهای iframe. |
| `prop_widgetWidth` / `prop_widgetHeight` | `string \| null` | `null` | اندازهٔ قاب widget. |

## مثال‌های ثبت‌شده

### Default (`component_iframe_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createIframe = await Framework.UI.Category.UI.Fetch.Iframe.load();
const iframe = createIframe({prop_url: "https://example.com/", prop_width: "100%", prop_heightAuto: true, prop_componentBorderStructureStyles: {minHeight: "320px"}});
document.querySelector<HTMLElement>("#app")!.append(iframe.getElement());
```

### Fixed height (`component_iframe_fixed_height`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createIframe = await Framework.UI.Category.UI.Fetch.Iframe.load();
const iframe = createIframe({prop_url: "https://example.com/", prop_width: "100%", prop_height: 360, prop_heightAuto: false, prop_widgetWidth: "100%", prop_widgetHeight: "360px", prop_iframeClass: ["d-block"], prop_iframeStyles: {width: "100%"}, prop_componentBorderStyles: {overflow: "hidden"}});
document.querySelector<HTMLElement>("#app")!.append(iframe.getElement());
```

از URLای استفاده کنید که سیاست امنیتی مقصد اجازهٔ نمایش آن در iframe را می‌دهد؛ بسیاری از سایت‌ها embedding را مسدود می‌کنند.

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
| `prop_componentBorderSelector` | سلکتور | string \| null | سلکتور عنصر هدف برای جای‌گذاری کامپوننت |
| `prop_componentBorderAppend` | افزودن | boolean | اگر فعال باشد، کامپوننت به عنصر هدف اضافه می‌شود، در غیر این صورت جایگزین می‌کند |
| `prop_componentBorderClassList` | کلاس‌ها | string[] | لیست کلاس‌های CSS اعمال شده روی کامپوننت |
| `prop_componentBorderElementStyles` | استایل‌ها | Record<string, any> | استایل‌های CSS اعمال شده روی کامپوننت |
| `prop_componentBorderShow` | نمایش | boolean | وضعیت نمایش یا مخفی بودن کامپوننت |
| `prop_componentBorderStructureClass` | کلاس‌های ساختار | string[] \| null | لیست کلاس‌های CSS اعمال شده روی لایه ساختار |
| `prop_componentBorderStructureStyles` | استایل‌های ساختار | Record<string, string> \| null | استایل‌های CSS اعمال شده روی لایه ساختار |
| `prop_componentBorderContentSize` | اندازه محتوا | UtilConst.Sizes | اندازه استاندارد محتوا |
| `prop_componentBorderContentColor` | رنگ محتوا | string \| null | رنگ متن محتوا |
| `prop_componentBorderContentColorHover` | رنگ محتوا (hover) | string \| null | رنگ متن محتوا در حالت hover |
| `prop_componentBorderContentBackgroundColor` | رنگ پس‌زمینه محتوا | string \| null | رنگ پس‌زمینه محتوای داخل حاشیه |
| `prop_componentBorderContentBackgroundColorHover` | رنگ پس‌زمینه محتوا (hover) | string \| null | رنگ پس‌زمینه محتوا در حالت hover |
| `prop_componentBorderColor` | رنگ حاشیه | string \| null | رنگ حاشیه اصلی |
| `prop_componentBorderColorHover` | رنگ حاشیه (hover) | string \| null | رنگ حاشیه در حالت hover |
| `prop_componentBorderClass` | کلاس حاشیه | string[] | کلاس‌های CSS اضافی حاشیه |
| `prop_componentBorderStyles` | استایل حاشیه | Record<string, string> | استایل‌های CSS اضافی حاشیه |
| `prop_componentBorderType` | نوع حاشیه | BorderTypes | نوع خط حاشیه: solid یا dashed |
| `prop_componentBorderOpacity` | شفافیت حاشیه | number \| null | درصد شفافیت حاشیه (0-100) |
| `prop_componentBorderArrowType` | نوع فلش | ArrowTypes \| null | جهت فلش حاشیه: top، right، bottom یا left |
| `prop_componentBorderArrowWidth` | عرض فلش | number | عرض فلش حاشیه به پیکسل |
| `prop_componentBorderArrowPosition` | موقعیت فلش | string \| null | موقعیت فلش روی حاشیه |
| `prop_componentBorderMinWidth` | حداقل عرض | string \| null | حداقل عرض حاشیه |
| `prop_componentBorderWidth` | عرض | string \| null | عرض حاشیه |
| `prop_componentBorderTopLeftRadiusHas` | گوشه بالا-چپ | boolean | فعال بودن radius گوشه بالا-چپ |
| `prop_componentBorderTopRightRadiusHas` | گوشه بالا-راست | boolean | فعال بودن radius گوشه بالا-راست |
| `prop_componentBorderBottomLeftRadiusHas` | گوشه پایین-چپ | boolean | فعال بودن radius گوشه پایین-چپ |
| `prop_componentBorderBottomRightRadiusHas` | گوشه پایین-راست | boolean | فعال بودن radius گوشه پایین-راست |
| `prop_componentBorderTopHas` | حاشیه بالا | boolean | فعال بودن حاشیه بالا |
| `prop_componentBorderRightHas` | حاشیه راست | boolean | فعال بودن حاشیه راست |
| `prop_componentBorderBottomHas` | حاشیه پایین | boolean | فعال بودن حاشیه پایین |
| `prop_componentBorderLeftHas` | حاشیه چپ | boolean | فعال بودن حاشیه چپ |

## لینک‌های مرتبط

این بخش مسیرهای قابل استفاده برای مطالعهٔ مستندات و دریافت metadata یا source نسخهٔ منتشرشده را نگه می‌دارد.

### مستندات مصرف‌کننده

- [راهنمای lazy framework](../../../README.md#lazy-loading) — بارگذاری component و metadata مسیر.
- [فهرست کامپوننت‌ها](../../README.md) — پیدا کردن راهنماهای مرتبط.
- [راهنمای component discovery برای MCP](../../../../mcp/component-discovery.md) — قرارداد manifest و discovery.

### منابع MCP

- سند همین component: `component-manager://consumer-docs/consumer.components.fetch.form.iframe`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentIframe/props` |
| `methods` | `component-manager://source/components/componentIframe/methods` |
| `schemas` | `component-manager://source/components/componentIframe/schemas` |
| `main` | `component-manager://source/components/componentIframe/main` |
| `definition` | `component-manager://source/components/componentIframe/definition` |
