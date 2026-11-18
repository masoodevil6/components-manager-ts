# Layout (`componentLayout`)

فرزندان را در grid دوازده‌ستونه قرار می‌دهد. عرض پیش‌فرض هر آیتم از `prop_col` می‌آید و مقدار `col` در هر آیتم می‌تواند آن را برای همان ردیف override کند.

## خلاصهٔ مصرف‌کننده

`component_layout` · slug: `layout` · نسخهٔ `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Basic.Layout` · **Basic Components** (`basic → layout`).

```json
{"componentId":"component_layout","name":"componentLayout","version":"v1.0.0","slug":"layout","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Basic.Layout","loadMethod":"load","methods":[]}
```

## دسته‌بندی

**Basic Components**
شناسه‌ها: `basic → layout`.

## استفادهٔ پایه

`prop_layoutContent` هر ردیف را با `{content, col?, class?, styles?}` می‌گیرد. `col: null` از مقدار `prop_col` استفاده می‌کند؛ در حالت `CUSTOM` عرض را با کلاس یا style تعیین کنید.

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const layout = await Framework.UI.Category.UI.Basic.Layout.load({
  prop_col: "COL_6",
  prop_layoutContent: [
    {content: Object.assign(document.createElement("div"), {textContent: "First column"}), col: null, class: ["p-2"]},
    {content: Object.assign(document.createElement("div"), {textContent: "Second column"}), col: null, class: ["p-2"]}
  ],
  prop_layoutStyles: {minHeight: "48px"}
});
document.querySelector<HTMLElement>("#app")!.append(layout.getElement());
```

## Propها

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_col` | `"CUSTOM" \| "COL_1" ... "COL_12"` | `"COL_12"` | عرض مشترک فرزندان. `COL_n` به grid کلاس `col-n` تبدیل می‌شود. |
| `prop_layoutContent` | `{content, col?, class?, styles?}[] \| null` | `null` | محتوای ردیف‌ها، override اختیاری ستون و تنظیمات هر آیتم. |
| `prop_layoutClass` | `string[]` | `[]` | کلاس‌های container لایه‌بندی. |
| `prop_layoutStyles` | `Record<string,string>` | `{}` | styleهای container. |

## مثال‌های ثبت‌شده

### Default (`layout_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const layout = await Framework.UI.Category.UI.Basic.Layout.load({
  classList: ["w-100"],
  prop_layoutClass: ["border", "rounded", "p-3"],
  prop_layoutStyles: {minHeight: "48px"},
  prop_col: "COL_6",
  prop_layoutContent: [
    {content: "First column", col: null, class: ["p-2"]},
    {content: "Second column", col: null, class: ["p-2"]}
  ]
});
document.querySelector<HTMLElement>("#app")!.append(layout.getElement());
```

### Reactive content (`layout_reactive_content`)

The registered source example updates `prop_layoutContent` through an internal observable, which is not exported by the lazy consumer facade. Use the documented public `set("prop_layoutContent", nextRows)` method on the loaded component when replacing the full row list:

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const layout = await Framework.UI.Category.UI.Basic.Layout.load({
  prop_layoutClass: ["border", "rounded", "p-3"],
  prop_layoutContent: [{content: "Initial reactive content", col: null}]
});
const update = document.createElement("button");
update.type = "button";
update.textContent = "Update content";
update.addEventListener("click", () => layout.set("prop_layoutContent", [{content: "Updated reactive content", col: null}]));
document.querySelector<HTMLElement>("#app")!.append(layout.getElement(), update);
```

### Slotted content (`layout_slotted_content`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const fallback = document.createElement("section");
fallback.textContent = "Fallback body content";
const layout = await Framework.UI.Category.UI.Basic.Layout.load({
  prop_layoutClass: ["border", "rounded", "p-3"],
  prop_layoutContent: null,
  content: () => fallback
});
document.querySelector<HTMLElement>("#app")!.append(layout.getElement());
```

## منابع

- [Lazy framework](../../../README.md#lazy-loading) · [Component discovery](../../../../mcp/component-discovery.md)
