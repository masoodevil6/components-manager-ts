# Validate (`componentValidate`)

نتیجهٔ اجرای مجموعه‌ای از validatorها را کنار ورودی نمایش می‌دهد و callback نتیجهٔ اعتبارسنجی را ارسال می‌کند.

## خلاصهٔ مصرف‌کننده

`component_validate` · slug: `validate` · نسخه: `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Fetch.Inputs.V1.Validate` · **Fetch Components → Inputs → V1** (`fetch → inputs → v1`).

```json
{"componentId":"component_validate","name":"componentValidate","version":"v1.0.0","slug":"validate","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Fetch.Inputs.V1.Validate","loadMethod":"load","methods":["CHANGE"]}
```

## دسته‌بندی

**Fetch Components → Inputs → V1**
شناسه‌ها: `fetch → inputs → v1`.

## استفاده از facade lazy

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createValidate = await Framework.UI.Category.UI.Fetch.Inputs.V1.Validate.load();
const validate = createValidate({
  prop_value: "",
  prop_title: "Email validation",
  prop_listRules: [],
  prop_msgRules: {Required: "This field is required"}
}, {
  CHANGE: (_event, dataArgs) => console.log("Validation:", dataArgs?.IS_VALID, dataArgs?.MESSAGES, dataArgs?.VALUE)
});
document.querySelector<HTMLElement>("#app")!.append(validate.getElement());
```

## Callback و Propهای اصلی

`CHANGE` هنگام ارزیابی مقدار، `dataArgs.IS_VALID`, `dataArgs.MESSAGES` و `dataArgs.VALUE` را می‌دهد.

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_value` | `string` | `""` | مقداری که باید اعتبارسنجی شود. |
| `prop_listRules` | `ValidatorRule[]` | `[]` | زنجیرهٔ قانون‌ها. |
| `prop_msgRules` | `Record<string, string> \| null` | `null` | بازنویسی متن خطا بر اساس عنوان قانون. |
| `prop_title` | `string` | `"---"` | عنوان validation. |
| `prop_reference` | `string` | `""` | مرجع ورودی برای حالت‌های اتصال. |
| `prop_referenceComponent` | `any` | `null` | کامپوننت مرجع، در صورت اتصال مستقیم. |
| `prop_isAbsolute` | `boolean` | `false` | حالت جای‌گذاری پیام. |
| `prop_size` | `UtilConst.Sizes` | `M` | اندازهٔ نمایش. |
| `prop_iconSuccess` / `prop_iconError` | icon definition یا `null` | `null` | آیکون وضعیت موفق/ناموفق. |

## مثال ثبت‌شده

### Default (`validate_default`)

نمونهٔ داخلی از Observable، input بومی، هفت validator و دو آیکون وضعیت تشکیل شده است. این dependencies در حال حاضر از lazy consumer facade قابل بارگذاری نیستند؛ بنابراین نمونه عیناً از سمت مصرف‌کننده قابل بازسازی نیست. بخش زیر خود component را با callback عمومی آن نشان می‌دهد:

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createValidate = await Framework.UI.Category.UI.Fetch.Inputs.V1.Validate.load();
const validate = createValidate({prop_value: "", prop_title: "All Validators", prop_listRules: []}, {
  CHANGE: (_event, dataArgs) => console.log(dataArgs?.IS_VALID, dataArgs?.MESSAGES, dataArgs?.VALUE)
});
document.querySelector<HTMLElement>("#app")!.append(validate.getElement());
```

برای اجرای قانون‌های واقعی به ValidatorRule instance نیاز است؛ package فعلی سازنده‌های validator را از entry عمومی lazy صادر نمی‌کند. این محدودیت به `Input`, `InputDescription`, `InputPassword`, `InputEmail`, `InputSize`, `InputPrice`, `InputRadioBox`, `InputColor`, `InputFile` و `InputAcl` نیز اثر می‌گذارد، چون propهای validation آن‌ها همین نوع را می‌پذیرند.

## منابع

- [Lazy framework](../../../../README.md#lazy-loading) · [Lazy icons](../../../../README.md#lazy-loading) · [Component discovery](../../../../../mcp/component-discovery.md)
