# Input JSON (`componentInputJson`)

ویرایشگر JSON برای واردکردن و ویرایش متن JSON ارائه می‌کند. مقدار در `prop_value` به‌صورت رشتهٔ JSON نگهداری می‌شود؛ مقدار نامعتبر را می‌توان برای نمایش حالت خطا به آن داد.

## خلاصهٔ مصرف‌کننده

| Component ID | Slug | مسیر lazy |
|---|---|---|
| `component_input_json` | `input-json` | `Framework.UI.Category.UI.Fetch.Inputs.V1.InputJson` |

مسیر دسته‌بندی: **Fetch Components → Inputs → V1** (`fetch → inputs → v1`). نسخهٔ تعریف `v1.0.0` است و ورودی مصرف‌کننده `component-manager/lazy/framework` می‌باشد.

```json
{"componentId":"component_input_json","name":"componentInputJson","version":"v1.0.0","slug":"input-json","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Fetch.Inputs.V1.InputJson","loadMethod":"load","methods":["INPUT_CHANGE","INPUT_FOCUS","INPUT_BLUR"]}
```

## دسته‌بندی

**Fetch Components → Inputs → V1**
شناسه‌ها: `fetch → inputs → v1`.

## استفاده و رویدادها

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountJsonEditor() {
  const createEditor = await Framework.UI.Category.UI.Fetch.Inputs.V1.InputJson.load();
  const editor = createEditor({
    prop_name: "settings",
    prop_labelTitle: "Settings",
    prop_value: JSON.stringify({theme: "dark", notifications: true}, null, 2),
    prop_editorHeight: "320px"
  }, {
    INPUT_CHANGE: (_event, _dataArgs, args) => console.log("JSON text:", args?.VALUE)
  });
  document.querySelector<HTMLElement>("#app")!.append(editor.getElement());
}

void mountJsonEditor();
```

`INPUT_CHANGE`, `INPUT_FOCUS` و `INPUT_BLUR` از طریق callbackها در factory دوم قابل تنظیم‌اند. مقدار قابل مشاهده در `componentArgs.VALUE` است.

## Propهای مهم

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_name` | `string \| null` | `null` | نام فیلد. |
| `prop_value` | `string` | `"{}"` | متن JSON. |
| `prop_isDisable` | `boolean` | `false` | غیرفعال‌کردن ویرایش. |
| `prop_hasHeader` | `boolean` | `true` | نمایش header و کنترل‌های آن. |
| `prop_headerTitle` | `string \| null` | `null` | عنوان header. |
| `prop_editorHeight` | `string` | `"320px"` | ارتفاع ویرایشگر. |
| `prop_isDarkTheme` | `boolean` | `false` | انتخاب theme تاریک. |
| `prop_hasRules` | `boolean` | `false` | فعال‌سازی بخش validation. |
| `prop_listRules` | `ValidatorRule[]` | `[]` | قوانین validation؛ سازندهٔ lazy عمومی برای validatorها در package نیست. |

رنگ‌های editor، شماره‌خط‌ها و خط فعال با `prop_numbersBackgroundColor`, `prop_numbersColor`, `prop_numberActiveBackgroundColor`, `prop_lineActiveBackgroundColor`, `prop_themeLightBackgroundColor` و `prop_themeDarkBackgroundColor` تنظیم می‌شوند.

## مثال‌های ثبت‌شده

### Default (`input_json_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createEditor = await Framework.UI.Category.UI.Fetch.Inputs.V1.InputJson.load();
const editor = createEditor({prop_name: "settings", prop_labelTitle: "Settings", prop_value: JSON.stringify({theme: "dark", notifications: true}, null, 2)});
document.querySelector<HTMLElement>("#app")!.append(editor.getElement());
```

### Nested JSON (`input_json_nested`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createEditor = await Framework.UI.Category.UI.Fetch.Inputs.V1.InputJson.load();
const editor = createEditor({prop_name: "profile", prop_labelTitle: "Profile", prop_headerTitle: "Nested JSON", prop_editorHeight: "380px", prop_value: JSON.stringify({user: {name: "Ada Lovelace", active: true}, roles: ["admin", "editor"], preferences: {language: "en", shortcuts: null}}, null, 2)});
document.querySelector<HTMLElement>("#app")!.append(editor.getElement());
```

### Invalid JSON (`input_json_invalid_json`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createEditor = await Framework.UI.Category.UI.Fetch.Inputs.V1.InputJson.load();
const editor = createEditor({prop_name: "payload", prop_labelTitle: "Payload", prop_headerTitle: "Correct the JSON source", prop_value: '{\n  "status": "ready",\n  "count": }'});
document.querySelector<HTMLElement>("#app")!.append(editor.getElement());
```

## منابع

- [Lazy framework](../../../../README.md#lazy-loading) · [Component discovery](../../../../../mcp/component-discovery.md)
