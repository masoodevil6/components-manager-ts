# JSON Tree (`componentJsonTree`)

آبجکت یا آرایهٔ JSON را به شکل درخت تعاملی نمایش می‌دهد. با عمق گسترش اولیه، جست‌وجو، expand/collapse کلی و کپی‌کردن مسیر/مقدار کنترل می‌شود.

## خلاصهٔ مصرف‌کننده

`component_json_tree` · slug: `json-tree` · نسخهٔ `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Tools.DataType.JsonTree` · **Tools Components → Data Type** (`tools → dataType`).

```json
{"componentId":"component_json_tree","name":"componentJsonTree","version":"v1.0.0","slug":"json-tree","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Tools.DataType.JsonTree","loadMethod":"load","methods":["NODE_TOGGLE","SEARCH_CHANGE","EXPAND_ALL","COLLAPSE_ALL","COPY"]}
```

## دسته‌بندی

**Tools Components → Data Type**
شناسه‌ها: `tools → dataType`.

## استفادهٔ پایه

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const createJsonTree = await Framework.UI.Category.UI.Tools.DataType.JsonTree.load();
const tree = createJsonTree({
  prop_data: {user: {name: "Ada", active: true}, tags: ["ui", "data"], score: null},
  prop_initialExpandDepth: 2
}, {
  NODE_TOGGLE: (_event, args) => console.log("Node:", args.PATH, "expanded:", args.EXPANDED),
  SEARCH_CHANGE: (_event, args) => console.log("Search:", args.QUERY),
  COPY: (_event, args) => console.log("Copied:", args.SUCCESS, args.PATH)
});
document.querySelector<HTMLElement>("#app")!.append(tree.getElement());
```

## Props

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_data` | JSON value | `undefined` | دادهٔ object، array، مقدار primitive، `null` یا `Date`. |
| `prop_initialExpandDepth` | `number` | `1` | عمق اولیهٔ بازشده. |
| `prop_maxDepth` | `number` | `32` | حداکثر عمق رندر. |
| `prop_maxNodes` | `number` | `2000` | سقف تعداد nodeهای نمایش‌داده‌شده. |
| `prop_showSearch` | `boolean` | `true` | نمایش فیلد جست‌وجو. |
| `prop_showExpandControls` | `boolean` | `true` | نمایش کنترل‌های بازکردن/بستن همه. |
| `prop_showCopyButton` | `boolean` | `true` | نمایش کنترل کپی. |
| `prop_treeHorizontalScroll` | `boolean` | `false` | فعال‌کردن اسکرول افقی درخت. |
| `prop_treeFillHeight` | `boolean` | `false` | پرکردن ارتفاع والد. |
| `prop_searchPlaceholder` / `prop_emptyText` | `string` | ترجمهٔ جست‌وجو / خالی | متن placeholder جست‌وجو و متن دادهٔ خالی. |
| `prop_headerBackgroundColor` | `string \| null` | رنگ primary درجهٔ ۱ | پس‌زمینهٔ header درخت. |
| `prop_componentBorder...` | تنظیم‌های قاب | مقادیر پیش‌فرض `componentBorder` | کلاس، style، رنگ، نوع و ابعاد قاب را تنظیم می‌کند؛ برای فهرست aliasها و معنای آن‌ها [مستند Border](../../contents/border/border.md) را ببینید. |

## Callbackها

| Callback | داده |
|---|---|
| `NODE_TOGGLE` | `{PATH, EXPANDED, VALUE}` برای node باز/بسته‌شده. |
| `SEARCH_CHANGE` | `{QUERY: string}`. |
| `EXPAND_ALL` / `COLLAPSE_ALL` | `{COUNT: number}` تعداد nodeهای تغییرکرده. |
| `COPY` | `{SUCCESS, PATH, VALUE}`. |

## مثال‌های ثبت‌شده

### Default (`json_tree_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const createJsonTree = await Framework.UI.Category.UI.Tools.DataType.JsonTree.load();
const tree = createJsonTree({prop_data: {
  name: "Ada Lovelace", active: true, score: 0, nickname: "",
  address: {city: "London", postalCode: "N1 7GU"},
  tags: ["mathematics", "computing"], metadata: null
}});
document.querySelector<HTMLElement>("#app")!.append(tree.getElement());
```

### Nested (`json_tree_nested`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const createJsonTree = await Framework.UI.Category.UI.Tools.DataType.JsonTree.load();
const tree = createJsonTree({
  prop_data: {
    request: {id: "req_1042", method: "GET", headers: {accept: "application/json", authorization: {scheme: "Bearer", present: true}}, query: {page: 2, filters: ["active", "verified"]}},
    response: {status: 200, ok: true, elapsedMs: 84, body: {items: [{id: 1, label: "First"}, {id: 2, label: "Second"}], total: 2}}
  },
  prop_initialExpandDepth: 2
});
document.querySelector<HTMLElement>("#app")!.append(tree.getElement());
```

### Search and controls (`json_tree_search_controls`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const createJsonTree = await Framework.UI.Category.UI.Tools.DataType.JsonTree.load();
const tree = createJsonTree({
  prop_data: {
    application: {name: "ComponentManager", version: "43.1.0", environment: "development"},
    user: {id: 72, name: "Grace Hopper", roles: ["admin", "reviewer"], preferences: {theme: "dark", notifications: true}},
    metrics: {requests: 1240, errors: 3, availability: 0.998},
    flags: {preview: false, beta: true}
  },
  prop_initialExpandDepth: 1,
  prop_maxDepth: 12,
  prop_showSearch: true,
  prop_showExpandControls: true,
  prop_showCopyButton: true
});
document.querySelector<HTMLElement>("#app")!.append(tree.getElement());
```

## منابع

- [راهنمای lazy framework](../../../README.md#lazy-loading) · [Component discovery برای MCP](../../../../mcp/component-discovery.md)
