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

جست‌وجو با `POST` به `prop_requestUrl` فرستاده می‌شود؛ JSON body شامل `{count, search, page}` است. پاسخ باید JSON array باشد و هر عضو دست‌کم `id` رشته‌ای/عددی و `name` رشته‌ای داشته باشد. endpoint خالی باشد، درخواستی انجام نمی‌شود.

## Propهای اصلی

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_name` | `string` | `""` | نام فیلد. |
| `prop_value` | `{id: string \| number; name: string}[]` | `[]` | دسترسی‌های انتخاب‌شده. |
| `prop_requestUrl` | `string` | `""` | endpoint جست‌وجوی دسترسی‌ها. |
| `prop_requestCount` | `number` | `100` | تعداد درخواست‌شده در هر صفحه. |
| `prop_requestTimout` | `number` | `400` | تأخیر debounce جست‌وجو بر حسب میلی‌ثانیه. |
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

نمونهٔ داخلی `prop_requestUrl` را مشخص نمی‌کند؛ بنابراین برای دریافت فهرست باید endpoint برنامه را مانند مثال پایه تنظیم کنید.

## منابع

- [Lazy framework](../../../../README.md#lazy-loading) · [Component discovery](../../../../../mcp/component-discovery.md)
