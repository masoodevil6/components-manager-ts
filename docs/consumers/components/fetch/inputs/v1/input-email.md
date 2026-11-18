# Input Email (`componentInputEmail`)

ورودی اختصاصی ایمیل با مقدار پیش‌فرض خالی، آیکون ایمیل و callbackهای تغییر، focus و blur.

## خلاصهٔ مصرف‌کننده

| Component ID | Slug | مسیر lazy |
|---|---|---|
| `component_input_email` | `input-email` | `Framework.UI.Category.UI.Fetch.Inputs.V1.InputEmail` |

**Fetch Components → Inputs → V1** (`fetch → inputs → v1`)، نسخهٔ `v1.0.0`.

```json
{"componentId":"component_input_email","name":"componentInputEmail","version":"v1.0.0","slug":"input-email","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Fetch.Inputs.V1.InputEmail","loadMethod":"load","methods":["INPUT_CHANGE","INPUT_FOCUS","INPUT_BLUR"]}
```

## دسته‌بندی

**Fetch Components → Inputs → V1**
شناسه‌ها: `fetch → inputs → v1`.

## استفاده

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountEmail() {
  const [createEmail, icon] = await Promise.all([
    Framework.UI.Category.UI.Fetch.Inputs.V1.InputEmail.load(),
    Framework.Icons.UserEmail1.load()
  ]);
  const email = createEmail({prop_name: "email", prop_labelTitle: "Email", prop_title: "Email", prop_placeholder: "name@example.com", prop_icon: icon}, {
    INPUT_CHANGE: (_event, _dataArgs, args) => console.log("Email:", args?.VALUE)
  });
  document.querySelector<HTMLElement>("#app")!.append(email.getElement());
}

void mountEmail();
```

## Propهای اصلی

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_name` | `string \| null` | `null` | نام فیلد. |
| `prop_value` | `string \| null` | `""` | ایمیل اولیه. |
| `prop_isDisable` | `boolean` | `false` | غیرفعال‌سازی. |
| `prop_title` | `string \| null` | `null` | متن کمکی. |
| `prop_placeholder` | `string \| null` | `null` | placeholder. |
| `prop_icon` | icon definition یا `null` | `null` | آیکون ورودی. |
| `prop_iconEmail` | icon definition | آیکون ایمیل داخلی | آیکون مشخص ایمیل. |
| `prop_hasRules` | `boolean` | `true` | فعال‌بودن بخش validation. |
| `prop_listRules` | `ValidatorRule[]` | `[]` | قواعد اعتبارسنجی؛ سازندهٔ عمومی lazy در package موجود نیست. |

## مثال‌های ثبت‌شده

### Default (`input_email_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const [createEmail, icon] = await Promise.all([Framework.UI.Category.UI.Fetch.Inputs.V1.InputEmail.load(), Framework.Icons.UserEmail1.load()]);
const email = createEmail({prop_name: "email", prop_labelTitle: "Email", prop_title: "Email", prop_placeholder: "name@example.com", prop_icon: icon});
document.querySelector<HTMLElement>("#app")!.append(email.getElement());
```

### Validation (`input_email_validation`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createEmail = await Framework.UI.Category.UI.Fetch.Inputs.V1.InputEmail.load();
const email = createEmail({prop_name: "email", prop_labelTitle: "Email", prop_title: "Email address", prop_placeholder: "name@example.com", prop_hasRules: true, prop_msgRules: {"Please enter a valid email address": "Please enter a valid email address"}});
document.querySelector<HTMLElement>("#app")!.append(email.getElement());
```

مثال داخلی علاوه بر این تنظیمات از `NotEmpty` استفاده می‌کند. facade فعلی سازنده‌های ValidatorRule را منتشر نمی‌کند؛ snippet بدون قاعدهٔ مصرف‌کننده، فقط کنترل و پیام‌های validation را آماده می‌کند.

## منابع

- [Lazy framework](../../../../README.md#lazy-loading) · [Lazy icons](../../../../README.md#lazy-loading) · [Component discovery](../../../../../mcp/component-discovery.md)
