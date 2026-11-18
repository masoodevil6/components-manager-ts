# Draggable Orders Y (`componentDraggableOrdersY`)

فهرستی عمودی می‌سازد که آیتم‌های آن با drag جابه‌جا می‌شوند. آیتم pin شده جابه‌جا نمی‌شود و می‌تواند کنترل pin نمایشی داشته باشد. ترتیب دستی شناسه‌ها در `prop_draggableOrders` نگهداری می‌شود.

## خلاصهٔ مصرف‌کننده

`component_draggable_orders_y` · slug: `draggable-orders-y` · نسخهٔ `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Tools.Draggable.DraggableOrdersY` · **Tools Components → Draggable** (`tools → draggable`).

```json
{"componentId":"component_draggable_orders_y","name":"componentDraggableOrdersY","version":"v1.0.0","slug":"draggable-orders-y","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Tools.Draggable.DraggableOrdersY","loadMethod":"load","methods":["UPDATE"]}
```

## دسته‌بندی

**Tools Components → Draggable**
شناسه‌ها: `tools → draggable`.

## Props

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_draggableItems` | `{id: string \| number, body: ReactiveElement \| (() => ReactiveElement), isPin?: boolean}[]` | `[]` | آیتم‌ها و محتوای هر ردیف. برای `body` می‌توان محتوای reactive را از `getReactiveElement()` یک کامپوننت lazy ساخت. |
| `prop_draggableOrders` | `(string \| number)[]` | `[]` | شناسه‌های آیتم‌های جابه‌جا‌شده؛ آیتم‌های ذکرنشده پس از آن‌ها می‌آیند. |
| `prop_draggableOrderStatus` | `boolean` | `true` | فعال/غیرفعال‌کردن جابه‌جایی. |
| `prop_draggablePinStatus` | `boolean` | `true` | نمایش کنترل pin هنگام hover. |

آیتم‌های `isPin: true` پیش از آیتم‌های قابل جابه‌جایی قرار می‌گیرند. برای ردیف‌های کامپوننتی، برای هر فرزند `prop_workflowChildName` یکتا بدهید تا workflow آن درخت والد قابل‌شناسایی باشد.

## Callback

`UPDATE` پس از تغییر ترتیب اجرا می‌شود. `componentArgs` شامل `ORDER` و `LIST` است؛ `ORDER` فهرست شناسه‌های جدید و `LIST` فهرست آیتم‌هاست.

## مثال ثبت‌شده

### Default (`draggable_orders_y_default`)

نمونهٔ سورس سه ردیف می‌سازد و آیتم دوم را pin و آیتم سوم را در ترتیب دستی قرار می‌دهد. در مصرف‌کننده، ردیف‌ها را با factoryهای lazy می‌سازیم و عنصر reactive آن‌ها را به لیست می‌دهیم.

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const [createList, createLabel] = await Promise.all([
  Framework.UI.Category.UI.Tools.Draggable.DraggableOrdersY.load(),
  Framework.UI.Category.UI.Simples.Label.load()
]);
const first = createLabel({prop_labelTitle: "Item 1", prop_workflowChildName: "itemOne"});
const pinned = createLabel({prop_labelTitle: "Item 2 (pinned)", prop_workflowChildName: "itemTwo"});
const third = createLabel({prop_labelTitle: "Item 3", prop_workflowChildName: "itemThree"});
const list = createList({
  prop_draggableItems: [
    {id: 1, body: () => first.getReactiveElement()},
    {id: 2, body: () => pinned.getReactiveElement(), isPin: true},
    {id: 3, body: () => third.getReactiveElement()}
  ],
  prop_draggableOrders: [3]
}, {
  UPDATE: (_event, _dataArgs, args) => console.log("New order:", args.ORDER)
});
document.querySelector<HTMLElement>("#app")!.append(list.getElement());
```

## منابع

- [راهنمای lazy framework](../../../README.md#lazy-loading) · [راهنمای workflow](../../contents/workflow/workflow.md) · [Component discovery برای MCP](../../../../mcp/component-discovery.md)
