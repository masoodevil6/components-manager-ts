# Input Password (`componentInputPassword`)

ورودی رمز عبور با کنترل نمایش/پنهان‌کردن متن و callbackهای تغییر، focus و blur ارائه می‌کند.

## خلاصهٔ مصرف‌کننده

| Component ID | Slug | مسیر lazy |
|---|---|---|
| `component_input_password` | `input-password` | `Framework.UI.Category.UI.Fetch.Inputs.V1.InputPassword` |

**Fetch Components → Inputs → V1** (`fetch → inputs → v1`)، نسخهٔ `v1.0.0`.

```json
{"componentId":"component_input_password","name":"componentInputPassword","version":"v1.0.0","slug":"input-password","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Fetch.Inputs.V1.InputPassword","loadMethod":"load","methods":["INPUT_CHANGE","INPUT_FOCUS","INPUT_BLUR","TOGGLE_VISIBILITY"]}
```

## دسته‌بندی

**Fetch Components → Inputs → V1**
شناسه‌ها: `fetch → inputs → v1`.

## استفاده

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountPassword() {
  const [createPassword, icon] = await Promise.all([
    Framework.UI.Category.UI.Fetch.Inputs.V1.InputPassword.load(),
    Framework.Icons.UserPassword.load()
  ]);
  const password = createPassword({prop_name: "password", prop_labelTitle: "Password", prop_placeholder: "Enter password", prop_icon: icon}, {
    INPUT_CHANGE: (_event, _dataArgs, args) => console.log("Password changed; length:", String(args?.VALUE ?? "").length),
    TOGGLE_VISIBILITY: () => console.log("Visibility toggled")
  });
  document.querySelector<HTMLElement>("#app")!.append(password.getElement());
}

void mountPassword();
```

## Propهای مهم

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_name` | `string \| null` | `null` | نام فیلد. |
| `prop_value` | `string \| null` | `null` | مقدار رمز. |
| `prop_isDisable` | `boolean` | `false` | غیرفعال‌کردن ورودی. |
| `prop_title` | `string \| null` | `null` | متن توضیحی. |
| `prop_placeholder` | `string \| null` | `null` | placeholder. |
| `prop_icon` | icon definition یا `null` | `null` | آیکون ورودی. |
| `prop_hasRules` | `boolean` | `true` | نمایش/اجرای بخش validation را فعال می‌کند. |
| `prop_listRules` | `ValidatorRule[]` | `[]` | قوانین اعتبارسنجی. سازنده‌های validator در lazy consumer API ارائه نشده‌اند. |

## مثال‌های ثبت‌شده

### Default (`input_password_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const [createPassword, icon] = await Promise.all([Framework.UI.Category.UI.Fetch.Inputs.V1.InputPassword.load(), Framework.Icons.UserPassword.load()]);
const password = createPassword({prop_name: "password", prop_labelTitle: "Password", prop_placeholder: "Enter password", prop_icon: icon});
document.querySelector<HTMLElement>("#app")!.append(password.getElement());
```

### With validation (`input_password_with_validation`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createPassword = await Framework.UI.Category.UI.Fetch.Inputs.V1.InputPassword.load();
const password = createPassword({prop_name: "password", prop_labelTitle: "Password", prop_title: "Password", prop_hasRules: true});
document.querySelector<HTMLElement>("#app")!.append(password.getElement());
```

مثال داخلی برای این حالت `NotEmpty` هم می‌سازد. snippet قابل‌اجرا در consumer فقط جایگاه تنظیم validation را فعال می‌کند؛ برای اعمال قاعدهٔ واقعی باید ValidatorRule سازگار را از برنامهٔ خود تأمین کنید.

## منابع

- [Lazy framework](../../../../README.md#lazy-loading) · [Lazy icons](../../../../README.md#lazy-loading) · [Component discovery](../../../../../mcp/component-discovery.md)
