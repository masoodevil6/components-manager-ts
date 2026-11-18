# Workflow (`componentWorkflow`)

یک canvas آماده برای نمایش و مرور workflow فراهم می‌کند. این wrapper از قابلیت‌های zoom و pan در `componentMouseScroller` استفاده می‌کند و برای محتوای نموداری، نمای تمام‌صفحه و نوارهای جانبی پیش‌فرض می‌گذارد.

## خلاصهٔ مصرف‌کننده

`component_workflow` · slug: `workflow` · نسخهٔ `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Contents.Workflow` · **Content Components** (`contents`).

```json
{"componentId":"component_workflow","name":"componentWorkflow","version":"v1.0.0","slug":"workflow","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Contents.Workflow","loadMethod":"load","methods":[]}
```

## دسته‌بندی

**Content Components**
شناسه‌ها: `contents`.

## استفادهٔ پایه

در این wrapper مقدار پیش‌فرض `prop_content` خالی است. محتوای نمودار را خود برنامه می‌سازد و می‌تواند ابعاد نمایشی آن را با `styles` یا `prop_structureStyles` تعیین کند.

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const canvas = document.createElement("div");
Object.assign(canvas.style, {minWidth: "900px", minHeight: "600px", padding: "2rem", background: "#f8fafc"});
canvas.textContent = "Workflow canvas";
const workflow = await Framework.UI.Category.UI.Contents.Workflow.load({
  prop_content: canvas,
  prop_toolsZoomHas: true,
  prop_toolsColorModeHas: true,
  prop_sideBarHas: true,
  prop_sideBarTopHas: true,
  prop_sideBarBottomHas: true,
  styles: {width: "100%", height: "700px"},
  prop_structureStyles: {height: "100%"}
});

document.querySelector<HTMLElement>("#app")!.append(workflow.getElement());
```

## Propها

`componentWorkflow` props مربوط به `componentMouseScroller` را می‌پذیرد. موارد پرکاربرد:

| Prop | نوع | پیش‌فرض در Workflow | کاربرد |
|---|---|---:|---|
| `prop_content` | محتوای قابل‌رندر | `""` | canvas workflow. |
| `prop_zoom`, `prop_zoomMin`, `prop_zoomMax`, `prop_zoomStep` | `number` | `1`, `0.4`, `3`, `1.0015` | کنترل zoom. |
| `prop_toolsZoomHas`, `prop_toolsColorModeHas` | `boolean` | `true`, `true` | toolbarهای zoom و حالت رنگ. |
| `prop_sideBarHas`, `prop_sideBarTopHas`, `prop_sideBarBottomHas` | `boolean` | `true` | نمایش نوارهای جانبی. |
| `prop_sideBarWidth`, `prop_sideBarTopWidth`, `prop_sideBarBottomWidth` | `number \| null` | عرض کناری `150`؛ نوارهای بالا/پایین `40` | اندازهٔ نوارها. |
| `prop_colorMode` | `"light" \| "dark"` | `"light"` | حالت رنگ. |
| `prop_scrollLeft`, `prop_scrollTop` | `number` | `0`, `0` | موقعیت اولیهٔ canvas. |
| `styles`, `prop_structureStyles` | style map | عرض/ارتفاع viewport و ارتفاع داخلی `100%` | ابعاد wrapper و canvas. |

## مثال‌های ثبت‌شده

برای این کامپوننت در source فعلاً مثال ثبت‌شده‌ای وجود ندارد.

## منابع

- [Lazy framework](../../../README.md#lazy-loading) · [مستند Mouse Scroller](../mouse-scroller/mouse-scroller.md) · [Component discovery](../../../../mcp/component-discovery.md)
