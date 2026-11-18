# Widget (`componentWidget`)

محتوای ثابت، پاسخ HTTP یا پاسخ controller را داخل قاب component نمایش می‌دهد؛ loading، پیام خطا و retry نیز در فرایند درخواست مدیریت می‌شوند.

## خلاصهٔ مصرف‌کننده

`component_widget` · slug: `widget` · نسخه: `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Fetch.Widget` · **Fetch Components → Form** (`fetch → form`). در facade فعلی مسیر مستقیم `Fetch.Widget` است.

```json
{"componentId":"component_widget","name":"componentWidget","version":"v1.0.0","slug":"widget","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Fetch.Widget","loadMethod":"load","methods":["BEFORE_FETCH","GET_RESPONSE","RESPONSE","RETRY_CLICK"]}
```

## دسته‌بندی

**Fetch Components → Form**
شناسه‌ها: `fetch → form`.

## استفاده با محتوای ثابت

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createWidget = await Framework.UI.Category.UI.Fetch.Widget.load();
const widget = createWidget({
  prop_layoutContent: "Widget content is rendered inside ComponentBorder.",
  prop_widgetWidth: "100%",
  prop_widgetHeight: "180px",
  prop_widgetStyles: {"min-height": "120px", padding: "1rem"}
});
document.querySelector<HTMLElement>("#app")!.append(widget.getElement());
```

برای controller باید `prop_controller` پاسخ معتبر `RequestState` برگرداند. برای HTTP از `prop_fetch: {url, data?, method?, contentType?}` استفاده کنید. `RETRY_CLICK` برای retry و `RESPONSE` برای دریافت پاسخ/داده است.

## Propهای اصلی

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_layoutContent` | محتوای قابل‌رندر | `null` | محتوای اولیهٔ widget. |
| `prop_widgetWidth` / `prop_widgetHeight` | `string \| null` | `null` | اندازهٔ frame محتوا. |
| `prop_widgetMinHeight` | `string \| null` | `null` | کمینهٔ ارتفاع. |
| `prop_widgetStyles` | `Record<string,string>` | `{"min-height":"80px"}` | styleهای محتوا. |
| `prop_fetch` | `{url; data?; method?; contentType?}` | `{url:"", data:null}` | تنظیم HTTP خودکار. |
| `prop_controller` | controller یا handler | `null` | درخواست controller؛ باید RequestState برگرداند. |
| `prop_requestData` | `unknown` | `null` | دادهٔ ورودی در چرخهٔ controller. |
| `prop_btnMore_show` | `boolean` | `false` | نمایش دکمهٔ more. |

## مثال ثبت‌شده

### Default (`component_widget_default`)

مثال داخلی به controller آزمایشی `testConnect` وابسته است؛ چون آن controller عمومی نیست، این نسخه رفتار بصری مثال را با محتوای ثابت قابل‌اجرا نگه می‌دارد:

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createWidget = await Framework.UI.Category.UI.Fetch.Widget.load();
const widget = createWidget({
  prop_layoutContent: "Widget content is rendered inside ComponentBorder.",
  prop_widgetWidth: "100%",
  prop_widgetHeight: "180px",
  prop_widgetStyles: {"min-height": "120px", padding: "1rem"},
  prop_componentBorderClass: ["shadow-sm", "position-relative"]
});
document.querySelector<HTMLElement>("#app")!.append(widget.getElement());
```

## منابع

- [Lazy framework](../../../README.md#lazy-loading) · [Controllers](../../../controllers/README.md) · [Component discovery](../../../../mcp/component-discovery.md)
