# Effect Change (`componentEffectChange`)

محتوای فعلی را هنگام جایگزینی با محتوای تازه transition می‌دهد. مقدار را می‌توان با `set` عوض کرد؛ transitionهای شروع و پایان هم callback دارند.

## خلاصهٔ مصرف‌کننده

`component_effect_change` · slug: `effect-change` · نسخهٔ `v1.0.0`  
مسیر اصلی: `Framework.UI.Category.UI.Tools.Effects.EffectChange` · **Tools Components → Effects** (`tools → effects`). مسیر `Framework.UI.Category.UI.Effects.EffectChange` نیز alias است.

```json
{"componentId":"component_effect_change","name":"componentEffectChange","version":"v1.0.0","slug":"effect-change","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Tools.Effects.EffectChange","loadMethod":"load","methods":["TRANSITION_START","TRANSITION_END"]}
```

## دسته‌بندی

**Tools Components → Effects**
شناسه‌ها: `tools → effects`.

## استفادهٔ پایه

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const createEffect = await Framework.UI.Category.UI.Tools.Effects.EffectChange.load();
const effect = createEffect({
  prop_content: "First content",
  prop_mode: "fade",
  prop_duration: 350
}, {
  TRANSITION_START: (_event, args) => console.log("Transition started:", args.DIRECTION),
  TRANSITION_END: (_event, args) => console.log("Transition ended:", args.CONTENT)
});
document.querySelector<HTMLElement>("#app")!.append(effect.getElement());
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
| `TRANSITION_START` | شروع گذار | هنگام شروع انیمیشن یا گذار فراخوانی می‌شود. | — | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `TRANSITION_END` | پایان گذار | هنگام پایان انیمیشن یا گذار فراخوانی می‌شود. | — | `void`؛ مقدار برگشتی استفاده نمی‌شود. |

## Props

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_content` | string, `Node`, component-like, observable | `null` | `null` | محتوایی که در transition جابه‌جا می‌شود. |
| `prop_mode` | `"none" \| "fade" \| "slide" \| "scale" \| "loading"` | `"fade"` | نوع transition. |
| `prop_changeDirection` | `"forward" \| "backward"` | `"forward"` | جهت حرکت transitionهای جهت‌دار. |
| `prop_duration` | `number` | `300` | زمان transition به میلی‌ثانیه. |
| `prop_easing` | `string` | `"ease-in-out"` | تابع easing CSS. |
| `prop_respectReducedMotion` | `boolean` | `true` | رعایت ترجیح reduced motion مرورگر. |

## Callbackها

`TRANSITION_START` و `TRANSITION_END` هر دو دادهٔ `{PREVIOUS_CONTENT, CONTENT, DIRECTION}` می‌گیرند؛ `DIRECTION` برابر `"forward"` یا `"backward"` است.

## مثال‌های ثبت‌شده

### Default (`effect_change_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const [createEffect, createButton] = await Promise.all([
  Framework.UI.Category.UI.Tools.Effects.EffectChange.load(),
  Framework.UI.Category.UI.Simples.Button.load()
]);
const effect = createEffect({prop_content: "First content", prop_mode: "fade", prop_duration: 350});
let next = false;
const button = createButton({prop_btnTitle: "Change content", prop_btnClass: ["mb-2"]}, {
  CLICK: () => { next = !next; effect.set("prop_content", next ? "Second content" : "First content"); }
});
const host = document.createElement("div");
host.append(button.getElement(), effect.getElement());
document.querySelector<HTMLElement>("#app")!.append(host);
```

### Page change (`effect_change_page_change`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const [createEffect, createButton] = await Promise.all([
  Framework.UI.Category.UI.Tools.Effects.EffectChange.load(),
  Framework.UI.Category.UI.Simples.Button.load()
]);
const pages = ["Overview", "Settings", "Profile"];
let index = 0;
const effect = createEffect({prop_content: `${pages[index]} page`, prop_mode: "slide", prop_changeDirection: "forward", prop_duration: 300});
const update = (step: number) => { index = (index + step + pages.length) % pages.length; effect.set("prop_content", `${pages[index]} page`); };
const previous = createButton({prop_btnTitle: "Previous", prop_btnClass: ["me-2"]}, {CLICK: () => update(-1)});
const next = createButton({prop_btnTitle: "Next"}, {CLICK: () => update(1)});
const host = document.createElement("div");
host.append(previous.getElement(), next.getElement(), effect.getElement());
document.querySelector<HTMLElement>("#app")!.append(host);
```

### Slider (`effect_change_slider`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const [createEffect, createButton] = await Promise.all([
  Framework.UI.Category.UI.Tools.Effects.EffectChange.load(),
  Framework.UI.Category.UI.Simples.Button.load()
]);
const slides = ["Slide 1", "Slide 2", "Slide 3"];
let index = 0;
const effect = createEffect({prop_content: slides[index], prop_mode: "slide", prop_changeDirection: "forward", prop_duration: 400});
const update = (step: number) => {
  effect.set("prop_changeDirection", step < 0 ? "backward" : "forward");
  index = (index + step + slides.length) % slides.length;
  effect.set("prop_content", slides[index]);
};
const previous = createButton({prop_btnTitle: "Previous", prop_btnClass: ["me-2"]}, {CLICK: () => update(-1)});
const next = createButton({prop_btnTitle: "Next"}, {CLICK: () => update(1)});
const host = document.createElement("div");
host.append(previous.getElement(), next.getElement(), effect.getElement());
document.querySelector<HTMLElement>("#app")!.append(host);
```

### Loading (`effect_change_loading`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const [createEffect, createButton] = await Promise.all([
  Framework.UI.Category.UI.Tools.Effects.EffectChange.load(),
  Framework.UI.Category.UI.Simples.Button.load()
]);
const effect = createEffect({prop_content: "Ready to load content.", prop_mode: "fade"});
let loadCount = 0;
const start = createButton({prop_btnTitle: "Start loading", prop_btnClass: ["me-2"]}, {
  CLICK: () => effect.set("prop_mode", "loading")
});
const finish = createButton({prop_btnTitle: "Finish"}, {
  CLICK: () => { effect.set("prop_mode", "fade"); effect.set("prop_content", `Loaded content ${++loadCount}`); }
});
const host = document.createElement("div");
host.append(start.getElement(), finish.getElement(), effect.getElement());
document.querySelector<HTMLElement>("#app")!.append(host);
```

## منابع

- [راهنمای lazy framework](../../../README.md#lazy-loading) · [Component discovery برای MCP](../../../../mcp/component-discovery.md)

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

- سند همین component: `component-manager://consumer-docs/consumer.components.tools.effects.effect-change`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentEffectChange/props` |
| `methods` | `component-manager://source/components/componentEffectChange/methods` |
| `schemas` | `component-manager://source/components/componentEffectChange/schemas` |
| `main` | `component-manager://source/components/componentEffectChange/main` |
| `definition` | `component-manager://source/components/componentEffectChange/definition` |
