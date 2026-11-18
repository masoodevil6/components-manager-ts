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
