# Effective (`componentEffective`)

قاب محتوایی را با نمایش/پنهان‌سازی انیمیشنی کنترل می‌کند. حالت نمایش و پنهان‌سازی و مدت هر کدام را جداگانه تنظیم کنید. تنظیم‌های ظاهری قاب از `componentBorder` به ارث می‌رسند.

## خلاصهٔ مصرف‌کننده

`component_effective` · slug: `effective` · نسخهٔ `v1.0.0`  
مسیر اصلی: `Framework.UI.Category.UI.Tools.Effects.Effective` · **Tools Components → Effects** (`tools → effects`). مسیر `Framework.UI.Category.UI.Effects.Effective` نیز alias است.

```json
{"componentId":"component_effective","name":"componentEffective","version":"v1.0.0","slug":"effective","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Tools.Effects.Effective","loadMethod":"load","methods":[]}
```

## دسته‌بندی

**Tools Components → Effects**
شناسه‌ها: `tools → effects`.

## استفادهٔ پایه

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const createEffective = await Framework.UI.Category.UI.Tools.Effects.Effective.load();
const panel = createEffective({
  prop_content: "This panel fades in and out.",
  prop_isVisible: true,
  prop_showMode: "fade",
  prop_hideMode: "fade",
  prop_borderClass: ["shadow-sm", "position-relative", "p-3"]
});
document.querySelector<HTMLElement>("#app")!.append(panel.getElement());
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
| — | بدون رویداد عمومی | این کامپوننت callback عمومی در API مصرف‌کننده ثبت نمی‌کند. | — | — |

## Props

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_isVisible` | `boolean` | `true` | وضعیت قابل‌مشاهدهٔ محتوا؛ با `set("prop_isVisible", value)` تغییرش دهید. |
| `prop_showMode` / `prop_hideMode` | `"none" \| "fade" \| "slide" \| "scale"` | `"fade"` / `"fade"` | نوع transition برای ظاهر و پنهان‌شدن. |
| `prop_showDuration` / `prop_hideDuration` | `number` | `200` / `200` | مدت هر transition بر حسب میلی‌ثانیه. |
| `prop_easing` | `string` | `"ease"` | تابع easing CSS. |
| `prop_collapseSpaceWhenHidden` | `boolean` | `true` | حذف فضای قاب وقتی محتوا پنهان است. |
| `prop_content` و `prop_border*` | مطابق `componentBorder` | مقادیر پیش‌فرض Border | متن/عنصر داخلی و ظاهر قاب. فهرست و معنا در [مستند Border](../../contents/border/border.md) است. |

## مثال‌های ثبت‌شده

### Default (`effective_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const createEffective = await Framework.UI.Category.UI.Tools.Effects.Effective.load();
const panel = createEffective({
  prop_content: "A bordered panel with a fade transition.",
  prop_borderClass: ["shadow-sm", "position-relative", "p-3"],
  prop_borderColor: "var(--primaryColor1)",
  prop_contentBackgroundColor: "var(--shanColor1)"
});
document.querySelector<HTMLElement>("#app")!.append(panel.getElement());
```

### Separate show/hide modes (`effective_separate_show_hide_modes`)

این مثال هنگام ظاهرشدن scale و هنگام پنهان‌شدن slide اجرا می‌کند.

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const [createEffective, createButton] = await Promise.all([
  Framework.UI.Category.UI.Tools.Effects.Effective.load(),
  Framework.UI.Category.UI.Simples.Button.load()
]);
const panel = createEffective({
  prop_isVisible: true,
  prop_showMode: "scale",
  prop_hideMode: "slide",
  prop_showDuration: 280,
  prop_hideDuration: 220,
  prop_content: "The parent controls this panel's visibility and border appearance.",
  prop_borderClass: ["shadow-sm", "position-relative", "p-3"],
  prop_borderColor: "var(--secondaryColor1)",
  prop_contentBackgroundColor: "var(--shanColor1)",
  prop_width: "100%"
});
const toggle = createButton({prop_btnTitle: "Toggle visibility", prop_btnClass: ["mb-2"]}, {
  CLICK: () => panel.set("prop_isVisible", !panel.get("prop_isVisible"))
});
const host = document.createElement("div");
host.append(toggle.getElement(), panel.getElement());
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

- سند همین component: `component-manager://consumer-docs/consumer.components.tools.effects.effective`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentEffective/props` |
| `methods` | `component-manager://source/components/componentEffective/methods` |
| `schemas` | `component-manager://source/components/componentEffective/schemas` |
| `main` | `component-manager://source/components/componentEffective/main` |
| `definition` | `component-manager://source/components/componentEffective/definition` |
