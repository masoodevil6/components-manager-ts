# Mouse Scroller (`componentMouseScroller`)

محتوا را در canvas قابل‌جابجایی نمایش می‌دهد. کاربر می‌تواند با اسکرول zoom کند و محتوا را drag کند؛ toolbar برای zoom و تغییر حالت رنگ نیز قابل‌کنترل است.

## خلاصهٔ مصرف‌کننده

`component_mouse_scroller` · slug: `mouse-scroller` · نسخهٔ `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Contents.MouseScroller` · **Content Components** (`contents`).

```json
{"componentId":"component_mouse_scroller","name":"componentMouseScroller","version":"v1.0.0","slug":"mouse-scroller","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Contents.MouseScroller","loadMethod":"load","methods":["ZOOM_IN","ZOOM_OUT","ZOOM_REFRESH","COLOR_MODE_LIGHT","COLOR_MODE_DARK"]}
```

## دسته‌بندی

**Content Components**
شناسه‌ها: `contents`.

## استفادهٔ پایه

`prop_content` می‌تواند DOM element یا محتوای کامپوننت باشد. اندازهٔ canvas را در خود محتوای شما تعیین کنید.

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const canvas = document.createElement("div");
canvas.textContent = "Drag to pan · Scroll to zoom";
Object.assign(canvas.style, {width: "800px", height: "600px", display: "grid", placeItems: "center", background: "#475569", color: "white", fontSize: "24px"});
const scroller = await Framework.UI.Category.UI.Contents.MouseScroller.load({
  prop_content: canvas,
  prop_zoom: 1,
  prop_zoomMin: 0.4,
  prop_zoomMax: 3,
  prop_toolsZoomHas: true,
  prop_toolsColorModeHas: true,
  prop_colorMode: "light",
  prop_structureStyles: {position: "relative", width: "100%", height: "400px", overflow: "hidden"}
}, {
  ZOOM_IN: (_event, _dataArgs, args) => console.log("Zoom in", args?.ZOOM),
  ZOOM_OUT: (_event, _dataArgs, args) => console.log("Zoom out", args?.ZOOM),
  ZOOM_REFRESH: (_event, _dataArgs, args) => console.log("Reset zoom", args?.ZOOM),
  COLOR_MODE_LIGHT: () => console.log("Light mode selected"),
  COLOR_MODE_DARK: () => console.log("Dark mode selected")
});
document.querySelector<HTMLElement>("#app")!.append(scroller.getElement());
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
| `ZOOM_IN` | بزرگ‌نمایی | پس از بزرگ‌نمایی ناحیهٔ محتوا فراخوانی می‌شود. | `componentArgs.ZOOM`<br>`componentArgs.SCROLL_LEFT`<br>`componentArgs.SCROLL_TOP` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `ZOOM_OUT` | کوچک‌نمایی | پس از کوچک‌نمایی ناحیهٔ محتوا فراخوانی می‌شود. | `componentArgs.ZOOM`<br>`componentArgs.SCROLL_LEFT`<br>`componentArgs.SCROLL_TOP` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `ZOOM_REFRESH` | بازنشانی بزرگ‌نمایی | پس از بازنشانی بزرگ‌نمایی و موقعیت فراخوانی می‌شود. | `componentArgs.ZOOM`<br>`componentArgs.SCROLL_LEFT`<br>`componentArgs.SCROLL_TOP` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `COLOR_MODE_LIGHT` | حالت رنگ روشن | پس از انتخاب حالت رنگ روشن فراخوانی می‌شود. | `componentArgs.COLOR_MODE` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `COLOR_MODE_DARK` | حالت رنگ تیره | پس از انتخاب حالت رنگ تیره فراخوانی می‌شود. | `componentArgs.COLOR_MODE` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |

## رویدادها و Propها

| رویداد | اطلاعات componentArgs |
|---|---|
| `ZOOM_IN`, `ZOOM_OUT`, `ZOOM_REFRESH` | `ZOOM`, `SCROLL_LEFT`, `SCROLL_TOP`. |
| `COLOR_MODE_LIGHT`, `COLOR_MODE_DARK` | `COLOR_MODE`. |

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_content` | محتوای قابل‌رندر | `""` | canvas اصلی. |
| `prop_zoom`, `prop_zoomMin`, `prop_zoomMax`, `prop_zoomStep` | `number` | `1`, `0.4`, `3`, `1.0015` | مقدار zoom و محدوده/گام آن. |
| `prop_scrollLeft`, `prop_scrollTop` | `number` | `0`, `0` | مختصات شروع اسکرول. |
| `prop_toolsZoomHas`, `prop_toolsColorModeHas` | `boolean` | `true`, `true` | نمایش toolbarهای zoom و رنگ. |
| `prop_toolsOpacity` | `number \| null` | `40` | opacity toolbar. |
| `prop_colorMode` | `"light" \| "dark"` | `"light"` | حالت رنگ فعلی. |
| `prop_borderBackgroundColor_light`, `prop_borderBackgroundColor_dark`, `prop_borderColor` | `string \| null` | رنگ‌های theme | رنگ قاب در دو حالت و رنگ خط. |
| `prop_borderWidth`, `prop_borderRadius` | `string \| number \| null` | `M`, `M` | ضخامت و گردی قاب. |
| `prop_sideBarHas`, `prop_sideBarTopHas`, `prop_sideBarBottomHas` | `boolean` | `false` | نمایش sidebarهای چپ/راست، بالا و پایین. |
| `prop_sideBarContent`, `prop_sideBarTopContent`, `prop_sideBarBottomContent` | محتوای قابل‌رندر | `null` | محتوای نوارهای اختیاری. |
| `prop_sideBarWidth`, `prop_sideBarTopWidth`, `prop_sideBarBottomWidth`, `prop_sideBarsMargin` | `number \| null` | `40`, `40`, `40`, `5` | اندازهٔ نوارها و فاصلهٔ بینشان. |
| `prop_sideBarBtnOpenHas` | `boolean` | `true` | نمایش دکمهٔ بازکردن نوار کناری. |

## مثال‌های ثبت‌شده

### Default (`mouse_scroller_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const canvas = document.createElement("div");
Object.assign(canvas.style, {width: "800px", height: "600px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "16px", fontSize: "24px", color: "white", background: "#475569"});
canvas.innerHTML = "<b>MouseScroller Demo</b><div style='font-size:16px;opacity:.8'>Scroll to zoom · Drag to pan</div><div style='width:400px;height:300px;display:grid;place-items:center;background:#7c3aed;border-radius:12px'>Zoomable Box</div>";
const scroller = await Framework.UI.Category.UI.Contents.MouseScroller.load({
  prop_content: canvas,
  prop_zoom: 1,
  prop_zoomMin: 0.4,
  prop_zoomMax: 3,
  prop_toolsZoomHas: true,
  prop_toolsColorModeHas: true,
  prop_colorMode: "light",
  prop_sideBarHas: true,
  prop_sideBarContent: "Sidebar",
  prop_sideBarWidth: 120,
  prop_sideBarTopHas: true,
  prop_sideBarTopContent: "Top",
  prop_sideBarBottomHas: true,
  prop_sideBarBottomContent: "Bottom",
  prop_structureStyles: {position: "relative", width: "100%", height: "400px", overflow: "hidden"}
});
document.querySelector<HTMLElement>("#app")!.append(scroller.getElement());
```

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

- سند همین component: `component-manager://consumer-docs/consumer.components.contents.mouse-scroller.mouse-scroller`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentMouseScroller/props` |
| `methods` | `component-manager://source/components/componentMouseScroller/methods` |
| `schemas` | `component-manager://source/components/componentMouseScroller/schemas` |
| `main` | `component-manager://source/components/componentMouseScroller/main` |
| `definition` | `component-manager://source/components/componentMouseScroller/definition` |
