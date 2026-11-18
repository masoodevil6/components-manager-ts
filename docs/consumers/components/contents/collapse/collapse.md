# Collapse (`componentCollapse`)

یک بخش باز/بسته‌شونده با عنوان، محتوای دلخواه، آیکون و منوی اختیاری می‌سازد.

## خلاصهٔ مصرف‌کننده

`component_collapse` · slug: `collapse` · نسخهٔ `v1.0.0` · Lazy path: `Framework.UI.Category.UI.Contents.Collapse` · **Content Components → Collapse** (`contents → collapse`).

```json
{"componentId":"component_collapse","name":"componentCollapse","version":"v1.0.0","slug":"collapse","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Contents.Collapse","loadMethod":"load","methods":["CLICK","SELECT_MENU_ITEM"]}
```

## دسته‌بندی

**Content Components → Collapse**
شناسه‌ها: `contents → collapse`.

## Propها و رویدادها

| Prop | نوع | پیش‌فرض | رفتار |
|---|---|---:|---|
| `prop_collapseTitle` | `string \| null` | `null` | عنوان header. |
| `prop_collapseBody` | محتوای قابل رندر | `null` | محتوای body. |
| `prop_collapseBodyIsOpen` | `boolean` | `false` | حالت اولیه. |
| `prop_collapseIcon` | icon definition یا `null` | `null` | آیکون کنار عنوان. |
| `prop_collapseMenuItems` | `MenuMoreEntry[]` | `[]` | گزینه‌های منوی header. |
| `prop_collapseTitleWidth` | `string` | `160px` | عرض عنوان. |

`CLICK`، وضعیت `componentArgs.IS_OPEN` را گزارش می‌کند. `SELECT_MENU_ITEM` آیتم را در `dataArgs.ITEM` می‌دهد. برای body می‌توان HTMLElement ساخت و به‌عنوان `prop_collapseBody` داد.

## مثال‌های ثبت‌شده

### Default (`collapse_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const [createCollapse, icon] = await Promise.all([Framework.UI.Category.UI.Contents.Collapse.load(), Framework.Icons.InputNumber.load()]);
const body = document.createElement("div"); body.textContent = "This is the collapse body content.";
const collapse = createCollapse({prop_collapseTitle: "Section Title", prop_collapseIcon: icon, prop_collapseMenuItems: [{id: "collapse-details", title: "Details", action: "details"}], prop_collapseBody: body}, {
  SELECT_MENU_ITEM: (_event, dataArgs) => console.log("Menu item", dataArgs.ITEM)
});
document.querySelector<HTMLElement>("#app")!.append(collapse.getElement());
```

### Clickable (`collapse_clickable`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const [createCollapse, icon] = await Promise.all([Framework.UI.Category.UI.Contents.Collapse.load(), Framework.Icons.InputNumber.load()]);
const body = document.createElement("div"); body.textContent = "Click the header to open or close this section.";
const collapse = createCollapse({prop_collapseTitle: "Watch the open state", prop_collapseIcon: icon, prop_collapseBody: body}, {
  CLICK: (_event, _dataArgs, args) => console.info("Collapse open:", args?.IS_OPEN)
});
document.querySelector<HTMLElement>("#app")!.append(collapse.getElement());
```

### Initially open (`collapse_initially_open`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createCollapse = await Framework.UI.Category.UI.Contents.Collapse.load();
const body = document.createElement("div"); body.textContent = "This section is expanded when the page first renders.";
const collapse = createCollapse({prop_collapseTitle: "Quick start", prop_collapseBodyIsOpen: true, prop_collapseBody: body});
document.querySelector<HTMLElement>("#app")!.append(collapse.getElement());
```

### Title only (`collapse_title_only`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createCollapse = await Framework.UI.Category.UI.Contents.Collapse.load();
const body = document.createElement("div"); body.textContent = "This header uses its title and open/close arrow.";
const collapse = createCollapse({prop_collapseTitle: "More information", prop_collapseBody: body});
document.querySelector<HTMLElement>("#app")!.append(collapse.getElement());
```

### Styled (`collapse_styled`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createCollapse = await Framework.UI.Category.UI.Contents.Collapse.load();
const body = document.createElement("div"); body.textContent = "Border, title, and body colors can be customized independently.";
const collapse = createCollapse({prop_collapseTitle: "Custom appearance", prop_collapseBorderBackground: "#8b5cf6", prop_collapseTitleColor: "#5b21b6", prop_bodyBackgroundColor: "#f5f3ff", prop_collapseBodyStyles: {padding: "1rem"}, prop_collapseBody: body});
document.querySelector<HTMLElement>("#app")!.append(collapse.getElement());
```

## منابع

- [Lazy framework](../../../README.md#lazy-loading) · [Lazy icons](../../../README.md#lazy-loading) · [Component discovery](../../../../mcp/component-discovery.md)
