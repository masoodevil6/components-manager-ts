# Layout Creator (`componentLayoutCreator`)

یک `componentLayout` را در حالت render یا edit نمایش می‌دهد. در حالت edit می‌توان فرزندها را اضافه، حذف و تنظیم کرد؛ در حالت render، component instanceهای داده‌شده را در grid قرار می‌دهد.

## خلاصهٔ مصرف‌کننده

`component_layout_creator` · slug: `layout-creator` · نسخهٔ `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Basic.Builder.LayoutCreator` · **Basic Components → Builder** (`basic → builder`).

```json
{"componentId":"component_layout_creator","name":"componentLayoutCreator","version":"v1.0.0","slug":"layout-creator","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Basic.Builder.LayoutCreator","loadMethod":"load","methods":[]}
```

## دسته‌بندی

**Basic Components → Builder**
شناسه‌ها: `basic → builder`.

## استفادهٔ پایه

برای render، `prop_initialLayoutContent` از component instanceهایی استفاده می‌کند که متدهای `getElement()` و `getComponentWorkflow()` دارند. lazy factory می‌تواند چنین instanceهایی بسازد؛ برای `workflowChildName` نام ثابت و یکتا به هر ردیف بدهید.

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const createInput = await Framework.UI.Category.UI.Inputs.Input.load();
const first = createInput({prop_name: "primaryInput", prop_labelTitle: "Primary input"});
const second = createInput({prop_name: "secondaryInput", prop_labelTitle: "Secondary input"});
const creator = await Framework.UI.Category.UI.Basic.Builder.LayoutCreator.load({
  prop_mode: "RENDER",
  prop_initialLayoutContent: [
    {content: first, workflowChildName: "primaryInput", col: "COL_6", styles: {minHeight: "5rem", display: "flex", alignItems: "center"}},
    {content: second, workflowChildName: "secondaryInput", col: "COL_6", styles: {minHeight: "5rem", display: "flex", alignItems: "center"}}
  ]
});

document.querySelector<HTMLElement>("#app")!.append(creator.getElement());
```

## Propها

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_mode` | `"RENDER" \| "EDIT"` | `"RENDER"` | نمایش layout یا ابزارهای ویرایش آن. |
| `prop_initialLayoutContent` | ردیف‌های component | `null` | محتوا، نام workflow فرزند، ستون، کلاس و style هر ردیف. `content` باید component instance یا template پشتیبانی‌شده باشد. |
| `prop_components` | `Function[] \| null` | `null` | محدودکردن component constructorهای قابل‌افزودن در edit mode. constructorها از lazy facade در دسترس نیستند؛ در نتیجه فهرست محدودشده فعلاً برای مصرف‌کنندهٔ lazy قابل‌ساخت نیست. |
| `prop_defaultColumn` | `LayoutColumn \| null` | `null` | ستون اولیهٔ آیتم جدید. |

`styles` هر آیتم باید از styleهایی باشد که `module_options_std` می‌شناسد. نام‌های ثابت workflow فرزند باید در هر layout یکتا باشند.

## مثال‌های ثبت‌شده در source

### Render (`layout_creator_render`)

نمونهٔ بالا معادل consumer-facing این مثال است؛ نمونهٔ source از constructorهای synchronous و style builder داخلی استفاده می‌کند.

### Edit (`layout_creator_edit`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const createInput = await Framework.UI.Category.UI.Inputs.Input.load();
const first = createInput({prop_name: "primaryInput", prop_labelTitle: "Primary input", prop_placeholder: "Enter a value"});
const second = createInput({prop_name: "secondaryInput", prop_labelTitle: "Secondary input", prop_placeholder: "Enter another value"});
const creator = await Framework.UI.Category.UI.Basic.Builder.LayoutCreator.load({
  prop_mode: "EDIT",
  prop_initialLayoutContent: [
    {content: first, workflowChildName: "primaryInput", col: "COL_6", styles: {minHeight: "5rem", display: "flex", alignItems: "center"}},
    {content: second, workflowChildName: "secondaryInput", col: "COL_6", styles: {minHeight: "5rem", display: "flex", alignItems: "center"}}
  ]
});
document.querySelector<HTMLElement>("#app")!.append(creator.getElement());
```

### Allowed components (`layout_creator_allowed_components`)

این مثال source، constructorهای `Input` و `Button` را به `prop_components` می‌دهد. lazy consumer API فعلاً constructorها را صادر نمی‌کند، بنابراین محدودیت مجازها را نمی‌توان با facade فعلی به‌شکل type-safe بازسازی کرد.

## منابع

- [Lazy framework](../../../README.md#lazy-loading) · [Component discovery](../../../../mcp/component-discovery.md)
