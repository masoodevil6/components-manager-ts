# Collapse Line (`componentCollapseLine`)

خط جداکننده با عنوان و فلش اختیاری نمایش می‌دهد. می‌توان آن را فقط جداکننده نگه داشت یا body آن را باز و بسته کرد.

## خلاصهٔ مصرف‌کننده

`component_collapse_line` · slug: `collapse-line` · نسخهٔ `v1.0.0` · Lazy path: `Framework.UI.Category.UI.Contents.CollapseLine` · **Content Components → Collapse** (`contents → collapse`).

```json
{"componentId":"component_collapse_line","name":"componentCollapseLine","version":"v1.0.0","slug":"collapse-line","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Contents.CollapseLine","loadMethod":"load","methods":["CLICK"]}
```

## دسته‌بندی

**Content Components → Collapse**
شناسه‌ها: `contents → collapse`.

## Propها و callback

| Prop | نوع | پیش‌فرض | رفتار |
|---|---|---:|---|
| `prop_collapseLineCanCollapse` | `boolean` | `false` | فعال‌کردن کنترل باز/بسته. |
| `prop_collapseLineBodyIsOpen` | `boolean` | `false` | وضعیت آغازین body. |
| `prop_collapseLineTitle` | `string \| null` | `null` | عنوان روی خط. |
| `prop_collapseLineBody` | محتوای قابل رندر یا `null` | `null` | محتوای body. |
| `prop_lineBackground` | `string \| null` | رنگ primary grade 1 | رنگ خط. |
| `prop_isCenter` | `boolean` | `true` | true مرکزگرا؛ false با جهت متن صفحه هماهنگ می‌شود. |
| `prop_collapseLineThickness` | `number \| string` | `1` | ضخامت خط. |

`CLICK` هنگام تغییر وضعیت بازشدن، `componentArgs.IS_OPEN` را گزارش می‌کند.

## مثال‌های ثبت‌شده

### Default (`collapse_line_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createLine = await Framework.UI.Category.UI.Contents.CollapseLine.load();
const line = createLine({prop_collapseLineStyles: {marginBlock: "1rem"}});
document.querySelector<HTMLElement>("#app")!.append(line.getElement());
```

### Labeled (`collapse_line_labeled`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createLine = await Framework.UI.Category.UI.Contents.CollapseLine.load();
const line = createLine({prop_collapseLineTitle: "Account details", prop_lineBackground: "#cbd5e1", prop_collapseLineStyles: {marginBlock: "1rem"}});
document.querySelector<HTMLElement>("#app")!.append(line.getElement());
```

### Body always visible (`collapse_line_body_always_visible`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createLine = await Framework.UI.Category.UI.Contents.CollapseLine.load();
const body = document.createElement("p"); body.textContent = "This body stays visible because collapse is disabled.";
const line = createLine({prop_collapseLineTitle: "Always visible content", prop_collapseLineBody: body, prop_collapseLineStyles: {marginBlock: "1rem"}});
document.querySelector<HTMLElement>("#app")!.append(line.getElement());
```

### Collapsible (`collapse_line_collapsible`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createLine = await Framework.UI.Category.UI.Contents.CollapseLine.load();
const body = document.createElement("p"); body.textContent = "This content opens and closes from the divider control.";
const line = createLine({prop_collapseLineCanCollapse: true, prop_collapseLineTitle: "Advanced settings", prop_collapseLineBody: body, prop_collapseLineStyles: {marginBlock: "1rem"}}, {
  CLICK: (_event, _dataArgs, args) => console.info("CollapseLine open:", args?.IS_OPEN)
});
document.querySelector<HTMLElement>("#app")!.append(line.getElement());
```

### Direction aligned (`collapse_line_direction_aligned`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createLine = await Framework.UI.Category.UI.Contents.CollapseLine.load();
const body = document.createElement("p"); body.textContent = "This section follows the active text direction.";
const line = createLine({prop_isCenter: false, prop_collapseLineCanCollapse: true, prop_collapseLineTitle: "Advanced settings", prop_collapseLineBody: body, prop_collapseLineStyles: {marginBlock: "1rem"}});
document.querySelector<HTMLElement>("#app")!.append(line.getElement());
```

## منابع

- [Lazy framework](../../../README.md#lazy-loading) · [Component discovery](../../../../mcp/component-discovery.md)
