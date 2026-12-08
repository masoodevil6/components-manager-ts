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

## HELPER METHODS

این جدول متدهای اختصاصی‌ای را نشان می‌دهد که مصرف‌کننده مستقیماً روی نمونه فراخوانی می‌کند. متدهای عمومی مشترک مانند `get`, `set`, `getElement`, `getReactiveElement` و `dispose` در اینجا تکرار نمی‌شوند؛ callbackها در بخش EVENTS مستند شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| — | بدون متد کمکی اختصاصی | این کامپوننت متد helper اختصاصی برای فراخوانی مستقیم ندارد. | — | — |

## EVENTS

callbackها با امضای `(event, dataArgs, componentArgs)` اجرا می‌شوند. `dataArgs` دادهٔ رخداد و `componentArgs` مقادیر propهایی است که در تنظیم callback تعریف شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| `UPDATE` | به‌روزرسانی | فراخوانی پس از تغییر ترتیب | `componentArgs.ORDER`<br>`componentArgs.LIST` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |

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

## لینک‌های مرتبط

این بخش مسیرهای قابل استفاده برای مطالعهٔ مستندات و دریافت metadata یا source نسخهٔ منتشرشده را نگه می‌دارد.

### مستندات مصرف‌کننده

- [راهنمای lazy framework](../../../README.md#lazy-loading) — بارگذاری component و metadata مسیر.
- [فهرست کامپوننت‌ها](../../README.md) — پیدا کردن راهنماهای مرتبط.
- [راهنمای component discovery برای MCP](../../../../mcp/component-discovery.md) — قرارداد manifest و discovery.

### منابع MCP

- سند همین component: `component-manager://consumer-docs/consumer.components.tools.draggable.draggable-orders-y`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentDraggableOrdersY/props` |
| `methods` | `component-manager://source/components/componentDraggableOrdersY/methods` |
| `schemas` | `component-manager://source/components/componentDraggableOrdersY/schemas` |
| `main` | `component-manager://source/components/componentDraggableOrdersY/main` |
| `definition` | `component-manager://source/components/componentDraggableOrdersY/definition` |
