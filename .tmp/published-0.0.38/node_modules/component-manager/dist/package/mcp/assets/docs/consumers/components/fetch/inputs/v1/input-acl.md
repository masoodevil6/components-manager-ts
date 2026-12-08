# Input ACL (`componentInputAcl`)

انتخاب دسترسی‌ها را با جست‌وجوی صفحه‌بندی‌شده از endpoint برنامه فراهم می‌کند. endpoint باید آرایه‌ای از `{id, name}` برگرداند.

## خلاصهٔ مصرف‌کننده

`component_input_acl` · slug: `input-acl` · نسخه: `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Fetch.Inputs.V1.InputAcl` · **Fetch Components → Inputs → V1** (`fetch → inputs → v1`).

```json
{"componentId":"component_input_acl","name":"componentInputAcl","version":"v1.0.0","slug":"input-acl","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Fetch.Inputs.V1.InputAcl","loadMethod":"load","methods":["CHANGE","OPEN","ACCEPT","CANCEL","CLEAR"]}
```

## دسته‌بندی

**Fetch Components → Inputs → V1**
شناسه‌ها: `fetch → inputs → v1`.

## استفاده و قرارداد endpoint

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createAcl = await Framework.UI.Category.UI.Fetch.Inputs.V1.InputAcl.load();
const acl = createAcl({
  prop_name: "permissions",
  prop_labelTitle: "Access control",
  prop_title: "Select access rules",
  prop_value: [],
  prop_requestUrl: "/api/access-items",
  prop_requestCount: 100
}, {
  CHANGE: (_event, _dataArgs, args) => console.log("Current ACL:", args?.VALUE),
  ACCEPT: (_event, _dataArgs, args) => console.log("Accepted ACL:", args?.VALUE),
  CANCEL: () => console.log("Selection cancelled"),
  CLEAR: () => console.log("Selection cleared")
});
document.querySelector<HTMLElement>("#app")!.append(acl.getElement());
```

در حالت `prop_type: "server"`، بازشدن فهرست، جست‌وجو و رسیدن اسکرول به انتهای فهرست از مسیر `ComponentWidget` و `UtilTools.Fetch.Request` درخواست `POST` می‌فرستد. بدنهٔ درخواست `FormData` است و فیلدهای `count`، `search` و `page` را دارد؛ `prop_requestData` فیلدهای اضافی و `prop_requestHeaders` سرآیندها را اضافه می‌کنند. پاسخ باید آرایه‌ای از `{id, name}` باشد یا مسیر آن با `prop_responseItemsPath` تعیین شود؛ برای نمونه `data.result.list`. در حالت `prop_type: "static"` درخواست شبکه انجام نمی‌شود و جست‌وجو روی `prop_list` انجام می‌شود.

`prop_value` همیشه آرایه‌ای از `{id, name}` باقی می‌ماند. `prop_multiSelect` به‌طور پیش‌فرض `true` است؛ وقتی `false` باشد انتخاب جدید جای انتخاب قبلی را می‌گیرد. نام انتخاب‌ها در ورودی اصلی با `prop_concat` به هم وصل می‌شود.

## HELPER METHODS

این جدول متدهای اختصاصی‌ای را نشان می‌دهد که مصرف‌کننده مستقیماً روی نمونه فراخوانی می‌کند. متدهای عمومی مشترک مانند `get`, `set`, `getElement`, `getReactiveElement` و `dispose` در اینجا تکرار نمی‌شوند؛ callbackها در بخش EVENTS مستند شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| — | بدون متد کمکی اختصاصی | این کامپوننت متد helper اختصاصی برای فراخوانی مستقیم ندارد. | — | — |

## EVENTS

callbackها با امضای `(event, dataArgs, componentArgs)` اجرا می‌شوند. `dataArgs` دادهٔ رخداد و `componentArgs` مقادیر propهایی است که در تنظیم callback تعریف شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| `CHANGE` | تغییر مقدار | پس از تغییر مقدار یا انتخاب کنترل فراخوانی می‌شود. | `componentArgs.VALUE (مقدار فعلی)` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `OPEN` | بازکردن | هنگام بازشدن کامپوننت فراخوانی می‌شود. | — | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `ACCEPT` | تأیید | پس از تأیید انتخاب یا عملیات فراخوانی می‌شود. | `componentArgs.VALUE (مقدار فعلی)` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `CANCEL` | لغو | پس از لغو پنجره یا عملیات فراخوانی می‌شود. | — | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `CLEAR` | پاک‌سازی | پس از پاک‌کردن محتوا یا فیلتر فراخوانی می‌شود. | — | `void`؛ مقدار برگشتی استفاده نمی‌شود. |

## Propهای اصلی

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_name` | `string` | `""` | نام فیلد. |
| `prop_value` | `{id: string \| number; name: string}[]` | `[]` | دسترسی‌های انتخاب‌شده. |
| `prop_requestUrl` | `string` | `""` | endpoint جست‌وجوی دسترسی‌ها. |
| `prop_type` | `"server" \| "static"` | `"server"` | منبع فهرست را انتخاب می‌کند. |
| `prop_list` | `{id: string \| number; name: string}[]` | `[]` | گزینه‌های محلی در حالت static. |
| `prop_requestHeaders` | `HeadersInit \| null` | `null` | سرآیندهای درخواست سرور. |
| `prop_requestData` | `Record<string, unknown>` | `{}` | فیلدهای اضافی FormData. فیلدهای `count`, `search`, `page` را خود کامپوننت می‌سازد. |
| `prop_responseItemsPath` | `string` | `""` | مسیر نقطه‌جداشده تا آرایهٔ گزینه‌ها در پاسخ؛ رشتهٔ خالی یعنی خود پاسخ آرایه است. |
| `prop_requestCount` | `number` | `100` | تعداد درخواست‌شده در هر صفحه. |
| `prop_requestTimout` | `number` | `400` | تأخیر debounce جست‌وجو بر حسب میلی‌ثانیه. |
| `prop_concat` | `string` | `","` | جداکنندهٔ نام‌های انتخاب‌شده در ورودی اصلی. |
| `prop_multiSelect` | `boolean` | `true` | اگر `false` باشد، انتخاب تازه مقدار قبلی را جایگزین می‌کند. |
| `prop_bodyHeight` | `number` | `300` | ارتفاع پنل فهرست. |
| `prop_bodyTop` | `number` | `5` | فاصلهٔ بالای پنل. |
| `prop_isDisable` | `boolean` | `false` | غیرفعال‌سازی کنترل. |
| `prop_labelTitle` | `string \| null` | `null` | عنوان label. |

## مثال ثبت‌شده

### Default (`input_acl_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createAcl = await Framework.UI.Category.UI.Fetch.Inputs.V1.InputAcl.load();
const acl = createAcl({prop_labelTitle: "Access control", prop_title: "Select access rules", prop_value: [], prop_requestUrl: "/api/access-items"});
document.querySelector<HTMLElement>("#app")!.append(acl.getElement());
```

این نمونه حالت server را با endpoint نمونه نشان می‌دهد؛ برای اجرا، `prop_requestUrl` را با نشانی واقعی پروژه جایگزین کنید.

### Static multi-select (`input_acl_static_multi`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createAcl = await Framework.UI.Category.UI.Fetch.Inputs.V1.InputAcl.load();
const acl = createAcl({
  prop_name: "permissions",
  prop_title: "Choose permissions",
  prop_type: "static",
  prop_list: [
    {id: "read", name: "Read"},
    {id: "write", name: "Write"},
    {id: "manage", name: "Manage"}
  ],
  prop_value: [{id: "read", name: "Read"}],
  prop_multiSelect: true,
  prop_concat: " · "
});
document.querySelector<HTMLElement>("#app")!.append(acl.getElement());
```

### Static single-select (`input_acl_static_single`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createAcl = await Framework.UI.Category.UI.Fetch.Inputs.V1.InputAcl.load();
const acl = createAcl({
  prop_name: "role",
  prop_title: "Choose one role",
  prop_type: "static",
  prop_list: [
    {id: "viewer", name: "Viewer"},
    {id: "editor", name: "Editor"},
    {id: "owner", name: "Owner"}
  ],
  prop_value: [{id: "viewer", name: "Viewer"}],
  prop_multiSelect: false
});
document.querySelector<HTMLElement>("#app")!.append(acl.getElement());
```

### Nested server response (`input_acl_server_nested`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createAcl = await Framework.UI.Category.UI.Fetch.Inputs.V1.InputAcl.load();
const acl = createAcl({
  prop_name: "permissions",
  prop_title: "Search permissions",
  prop_type: "server",
  prop_requestUrl: "/api/access-items",
  prop_requestHeaders: {"X-Requested-With": "XMLHttpRequest"},
  prop_requestData: {module: "admin", includeInactive: false},
  prop_responseItemsPath: "data.result.list",
  prop_requestCount: 50,
  prop_value: []
});
document.querySelector<HTMLElement>("#app")!.append(acl.getElement());
```

با این مسیر پاسخ نمونهٔ زیر قابل استفاده است:

```json
{"data":{"result":{"list":[{"id":1,"name":"Read"},{"id":2,"name":"Write"}]}}}
```

## منابع

- [Lazy framework](../../../../README.md#lazy-loading) · [Component discovery](../../../../../mcp/component-discovery.md)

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
| `prop_title` | عنوان | string | متن جایگزین هنگام نبود انتخاب |
| `prop_icon` | آیکون انتخاب‌گر | IconDefinition \| null | آیکون بخش انتخاب‌گر؛ مقدار پیش‌فرض آیکون قفل است و می‌توان آن را با `null` پنهان کرد. |
| `prop_iconColor` | رنگ آیکون انتخاب‌گر | string \| null | رنگ آیکون بخش انتخاب‌گر؛ `null` رنگ پیش‌فرض `componentInput` را نگه می‌دارد. |
| `prop_iconSearch` | آیکون جست‌وجو | IconDefinition \| null | آیکون ورودی جست‌وجو؛ مقدار پیش‌فرض آیکون جست‌وجو است و می‌توان آن را با `null` پنهان کرد. |
| `prop_iconSearchColor` | رنگ آیکون جست‌وجو | string \| null | رنگ آیکون ورودی جست‌وجو؛ `null` رنگ پیش‌فرض `componentInput` را نگه می‌دارد. |
| `prop_backgroundColorHeaderList` | پس‌زمینهٔ سربرگ | string \| null | رنگ پس‌زمینهٔ سربرگ انتخاب‌گر |
| `prop_backgroundColorBodyHeader` | پس‌زمینهٔ سربرگ منو | string \| null | رنگ پس‌زمینهٔ سربرگ منو |
| `prop_backgroundColorBodyFoter` | پس‌زمینهٔ پابرگ منو | string \| null | رنگ پس‌زمینهٔ پابرگ منو |
| `prop_borderColorSelector` | رنگ بردر انتخاب‌گر | string \| null | رنگ بردر انتخاب‌گر |
| `prop_btnColor` | رنگ عملیات | string \| null | رنگ آیکون‌های عملیات منو |
| `prop_itemAclColorUnSelected` | متن مورد در دسترس | string \| null | رنگ متن مورد انتخاب‌نشده |
| `prop_itemAclIconColorUnSelected` | آیکون مورد در دسترس | string \| null | رنگ آیکون مورد انتخاب‌نشده |
| `prop_itemAclBorderColorUnSelected` | بردر مورد در دسترس | string \| null | رنگ بردر مورد انتخاب‌نشده |
| `prop_itemAclBackgroundColorUnSelected` | پس‌زمینهٔ مورد در دسترس | string \| null | پس‌زمینهٔ مورد انتخاب‌نشده |
| `prop_itemAclColorUnSelectedHover` | متن هنگام hover مورد در دسترس | string \| null | رنگ متن hover مورد انتخاب‌نشده |
| `prop_itemAclBackgroundColorUnSelectedHover` | پس‌زمینه هنگام hover مورد در دسترس | string \| null | پس‌زمینهٔ hover مورد انتخاب‌نشده |
| `prop_itemAclColorSelected` | متن مورد انتخاب‌شده | string \| null | رنگ متن مورد انتخاب‌شده |
| `prop_itemAclIconColorSelected` | آیکون مورد انتخاب‌شده | string \| null | رنگ آیکون مورد انتخاب‌شده |
| `prop_itemAclBorderColorSelected` | بردر مورد انتخاب‌شده | string \| null | رنگ بردر مورد انتخاب‌شده |
| `prop_itemAclBackgroundColorSelected` | پس‌زمینهٔ مورد انتخاب‌شده | string \| null | پس‌زمینهٔ مورد انتخاب‌شده |
| `prop_itemAclColorSelectedHover` | متن هنگام hover مورد انتخاب‌شده | string \| null | رنگ متن hover مورد انتخاب‌شده |
| `prop_itemAclBackgroundColorSelectedHover` | پس‌زمینه هنگام hover مورد انتخاب‌شده | string \| null | پس‌زمینهٔ hover مورد انتخاب‌شده |
| `prop_hasRules` | فعال‌سازی اعتبارسنجی | boolean | نمایش قواعد اعتبارسنجی انتخاب‌ها |
| `prop_isAbsoluteRule` | جایگاه مطلق اعتبارسنجی | boolean | نمایش مطلق پیام‌های اعتبارسنجی |
| `prop_listRules` | قواعد اعتبارسنجی | ValidatorRule[] | قواعد اعمال‌شده بر موارد انتخاب‌شده |
| `prop_msgRules` | پیام‌های اعتبارسنجی | Record<string,string> | پیام‌های سفارشی اعتبارسنجی |

## لینک‌های مرتبط

این بخش مسیرهای قابل استفاده برای مطالعهٔ مستندات و دریافت metadata یا source نسخهٔ منتشرشده را نگه می‌دارد.

### مستندات مصرف‌کننده

- [راهنمای lazy framework](../../../../README.md#lazy-loading) — بارگذاری component و metadata مسیر.
- [فهرست کامپوننت‌ها](../../../README.md) — پیدا کردن راهنماهای مرتبط.
- [راهنمای component discovery برای MCP](../../../../../mcp/component-discovery.md) — قرارداد manifest و discovery.

### منابع MCP

- سند همین component: `component-manager://consumer-docs/consumer.components.fetch.inputs.v1.input-acl`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentInputAcl/props` |
| `methods` | `component-manager://source/components/componentInputAcl/methods` |
| `schemas` | `component-manager://source/components/componentInputAcl/schemas` |
| `main` | `component-manager://source/components/componentInputAcl/main` |
| `definition` | `component-manager://source/components/componentInputAcl/definition` |
