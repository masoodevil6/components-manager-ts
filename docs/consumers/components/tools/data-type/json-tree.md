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

## HELPER METHODS

این جدول متدهای اختصاصی‌ای را نشان می‌دهد که مصرف‌کننده مستقیماً روی نمونه فراخوانی می‌کند. متدهای عمومی مشترک مانند `get`, `set`, `getElement`, `getReactiveElement` و `dispose` در اینجا تکرار نمی‌شوند؛ callbackها در بخش EVENTS مستند شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| `getToolbarElement()` | دریافت نوار ابزار | عنصر HTML نوار ابزار ساخته‌شده را برمی‌گرداند؛ اگر نوار ابزار ساخته نشده باشد `null` است. | — | `HTMLElement \| null` |

## EVENTS

callbackها با امضای `(event, dataArgs, componentArgs)` اجرا می‌شوند. `dataArgs` دادهٔ رخداد و `componentArgs` مقادیر propهایی است که در تنظیم callback تعریف شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| `NODE_TOGGLE` | تغییر وضعیت گره | هنگام باز یا بسته‌شدن گرهٔ آبجکت یا آرایه اجرا می‌شود. | `dataArgs.PATH (مسیر)`<br>`dataArgs.EXPANDED`<br>`dataArgs.VALUE (مقدار فعلی)`<br>`componentArgs.DATA (داده)` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `SEARCH_CHANGE` | تغییر جست‌وجو | هنگام تغییر عبارت جست‌وجو اجرا می‌شود. | `dataArgs.QUERY` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `EXPAND_ALL` | بازکردن همهٔ گره‌ها | پس از بازشدن شاخه‌های درخت اجرا می‌شود. | `dataArgs.COUNT` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `COLLAPSE_ALL` | بستن همهٔ گره‌ها | پس از بسته‌شدن شاخه‌های درخت اجرا می‌شود. | `dataArgs.COUNT` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `COPY` | کپی | پس از کپی موفق دادهٔ JSON اجرا می‌شود. | `dataArgs.SUCCESS`<br>`dataArgs.PATH (مسیر)`<br>`dataArgs.VALUE (مقدار فعلی)`<br>`componentArgs.DATA (داده)` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |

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
| `prop_componentBorderSelector` | سلکتور | string \| null | سلکتور عنصر هدف برای جای‌گذاری کامپوننت |
| `prop_componentBorderAppend` | افزودن | boolean | اگر فعال باشد، کامپوننت به عنصر هدف اضافه می‌شود، در غیر این صورت جایگزین می‌کند |
| `prop_componentBorderClassList` | کلاس‌ها | string[] | لیست کلاس‌های CSS اعمال شده روی کامپوننت |
| `prop_componentBorderElementStyles` | استایل‌ها | Record<string, any> | استایل‌های CSS اعمال شده روی کامپوننت |
| `prop_componentBorderShow` | نمایش | boolean | وضعیت نمایش یا مخفی بودن کامپوننت |
| `prop_componentBorderStructureClass` | کلاس‌های ساختار | string[] \| null | لیست کلاس‌های CSS اعمال شده روی لایه ساختار |
| `prop_componentBorderStructureStyles` | استایل‌های ساختار | Record<string, string> \| null | استایل‌های CSS اعمال شده روی لایه ساختار |
| `prop_componentBorderContentSize` | اندازه محتوا | DefaultOf<typeof BorderProps.prop_contentSize> | اندازه استاندارد محتوا |
| `prop_componentBorderContentColor` | رنگ محتوا | DefaultOf<typeof BorderProps.prop_contentColor> | رنگ متن محتوا |
| `prop_componentBorderContentColorHover` | رنگ محتوا (hover) | DefaultOf<typeof BorderProps.prop_contentColor_hover> | رنگ متن محتوا در حالت hover |
| `prop_componentBorderContentBackgroundColor` | رنگ پس‌زمینه محتوا | DefaultOf<typeof BorderProps.prop_contentBackgroundColor> | رنگ پس‌زمینه محتوای داخل حاشیه |
| `prop_componentBorderContentBackgroundColorHover` | رنگ پس‌زمینه محتوا (hover) | DefaultOf<typeof BorderProps.prop_contentBackgroundColor_hover> | رنگ پس‌زمینه محتوا در حالت hover |
| `prop_componentBorderColor` | رنگ حاشیه | DefaultOf<typeof BorderProps.prop_borderColor> | رنگ حاشیه اصلی |
| `prop_componentBorderColorHover` | رنگ حاشیه (hover) | DefaultOf<typeof BorderProps.prop_borderColor_hover> | رنگ حاشیه در حالت hover |
| `prop_componentBorderClass` | کلاس حاشیه | string[] | کلاس‌های CSS اضافی حاشیه |
| `prop_componentBorderStyles` | استایل حاشیه | DefaultOf<typeof BorderProps.prop_borderStyles> | استایل‌های CSS اضافی حاشیه |
| `prop_componentBorderType` | نوع حاشیه | DefaultOf<typeof BorderProps.prop_borderType> | نوع خط حاشیه: solid یا dashed |
| `prop_componentBorderOpacity` | شفافیت حاشیه | DefaultOf<typeof BorderProps.prop_borderOpacity> | درصد شفافیت حاشیه (0-100) |
| `prop_componentBorderArrowType` | نوع فلش | DefaultOf<typeof BorderProps.prop_borderArrowType> | جهت فلش حاشیه: top، right، bottom یا left |
| `prop_componentBorderArrowWidth` | عرض فلش | DefaultOf<typeof BorderProps.prop_borderArrowWidth> | عرض فلش حاشیه به پیکسل |
| `prop_componentBorderArrowPosition` | موقعیت فلش | DefaultOf<typeof BorderProps.prop_borderArrowPosition> | موقعیت فلش روی حاشیه |
| `prop_componentBorderMinWidth` | حداقل عرض | DefaultOf<typeof BorderProps.prop_minWidth> | حداقل عرض حاشیه |
| `prop_componentBorderWidth` | عرض | DefaultOf<typeof BorderProps.prop_width> | عرض حاشیه |
| `prop_componentBorderTopLeftRadiusHas` | گوشه بالا-چپ | DefaultOf<typeof BorderProps.prop_borderTopLeftRadiusHas> | فعال بودن radius گوشه بالا-چپ |
| `prop_componentBorderTopRightRadiusHas` | گوشه بالا-راست | DefaultOf<typeof BorderProps.prop_borderTopRightRadiusHas> | فعال بودن radius گوشه بالا-راست |
| `prop_componentBorderBottomLeftRadiusHas` | گوشه پایین-چپ | DefaultOf<typeof BorderProps.prop_borderBottomLeftRadiusHas> | فعال بودن radius گوشه پایین-چپ |
| `prop_componentBorderBottomRightRadiusHas` | گوشه پایین-راست | DefaultOf<typeof BorderProps.prop_borderBottomRightRadiusHas> | فعال بودن radius گوشه پایین-راست |
| `prop_componentBorderTopHas` | حاشیه بالا | DefaultOf<typeof BorderProps.prop_borderTopHas> | فعال بودن حاشیه بالا |
| `prop_componentBorderRightHas` | حاشیه راست | DefaultOf<typeof BorderProps.prop_borderRightHas> | فعال بودن حاشیه راست |
| `prop_componentBorderBottomHas` | حاشیه پایین | DefaultOf<typeof BorderProps.prop_borderBottomHas> | فعال بودن حاشیه پایین |
| `prop_componentBorderLeftHas` | حاشیه چپ | DefaultOf<typeof BorderProps.prop_borderLeftHas> | فعال بودن حاشیه چپ |

## لینک‌های مرتبط

این بخش مسیرهای قابل استفاده برای مطالعهٔ مستندات و دریافت metadata یا source نسخهٔ منتشرشده را نگه می‌دارد.

### مستندات مصرف‌کننده

- [راهنمای lazy framework](../../../README.md#lazy-loading) — بارگذاری component و metadata مسیر.
- [فهرست کامپوننت‌ها](../../README.md) — پیدا کردن راهنماهای مرتبط.
- [راهنمای component discovery برای MCP](../../../../mcp/component-discovery.md) — قرارداد manifest و discovery.

### منابع MCP

- سند همین component: `component-manager://consumer-docs/consumer.components.tools.data-type.json-tree`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentJsonTree/props` |
| `methods` | `component-manager://source/components/componentJsonTree/methods` |
| `types` | `component-manager://source/components/componentJsonTree/types` |
| `schemas` | `component-manager://source/components/componentJsonTree/schemas` |
| `main` | `component-manager://source/components/componentJsonTree/main` |
| `definition` | `component-manager://source/components/componentJsonTree/definition` |
