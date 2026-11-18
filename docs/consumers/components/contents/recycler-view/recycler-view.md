# Recycler View (`componentRecyclerView`)

یک فهرست از عناصر را با چیدمان افقی یا عمودی رندر می‌کند. عناصر می‌توانند nodeهای DOM یا عنصرهای reactive حاصل از کامپوننت‌های دیگر باشند.

## خلاصهٔ مصرف‌کننده

`component_recycler_view` · slug: `recycler-view` · نسخهٔ `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Contents.RecyclerView` · **Content Components** (`contents`).

```json
{"componentId":"component_recycler_view","name":"componentRecyclerView","version":"v1.0.0","slug":"recycler-view","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Contents.RecyclerView","loadMethod":"load","methods":[]}
```

## دسته‌بندی

**Content Components**
شناسه‌ها: `contents`.

## استفادهٔ پایه

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const items = ["Item 1", "Item 2", "Item 3"].map((text) => {
  const item = document.createElement("section");
  item.textContent = text;
  item.className = "border-end border-dark px-2";
  return item;
});
const list = await Framework.UI.Category.UI.Contents.RecyclerView.load({
  prop_formDirection: "horizontal",
  prop_formComponents: items
});

document.querySelector<HTMLElement>("#app")!.append(list.getElement());
```

## Propها

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_formComponents` | `unknown[]` | `[]` | عناصر فرزند به ترتیبی که باید رندر شوند. |
| `prop_formDirection` | `"vertical" \| "vertical_reverse" \| "horizontal" \| "horizontal_reverse"` | `"vertical"` | جهت و ترتیب چیدمان. |
| `prop_formClass` | `string[]` | `[]` | کلاس‌های container. |
| `prop_formStyles` | `Record<string,string>` | `{}` | styleهای container. |

## مثال‌های ثبت‌شده

### Horizontal (`recycler_view_horizontal`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const items = ["Item 1", "Item 2", "Item 3"].map((text) => {
  const item = document.createElement("section");
  item.textContent = text;
  item.className = "border-end border-dark px-2";
  return item;
});
const list = await Framework.UI.Category.UI.Contents.RecyclerView.load({
  prop_formDirection: "horizontal",
  prop_formComponents: items
});
document.querySelector<HTMLElement>("#app")!.append(list.getElement());
```

### Vertical (`recycler_view_vertical`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const items = ["Item 1", "Item 2", "Item 3"].map((text) => {
  const item = document.createElement("section");
  item.textContent = text;
  item.className = "border-bottom border-dark py-2";
  return item;
});
const list = await Framework.UI.Category.UI.Contents.RecyclerView.load({
  prop_formDirection: "vertical",
  prop_formComponents: items
});
document.querySelector<HTMLElement>("#app")!.append(list.getElement());
```

## منابع

- [Lazy framework](../../../README.md#lazy-loading) · [Component discovery](../../../../mcp/component-discovery.md)
