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

## HELPER METHODS

این جدول متدهای اختصاصی‌ای را نشان می‌دهد که مصرف‌کننده مستقیماً روی نمونه فراخوانی می‌کند. متدهای عمومی مشترک مانند `get`, `set`, `getElement`, `getReactiveElement` و `dispose` در اینجا تکرار نمی‌شوند؛ callbackها در بخش EVENTS مستند شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| — | بدون متد کمکی اختصاصی | این کامپوننت متد helper اختصاصی برای فراخوانی مستقیم ندارد. | — | — |

## EVENTS

callbackها با امضای `(event, dataArgs, componentArgs)` اجرا می‌شوند. `dataArgs` دادهٔ رخداد و `componentArgs` مقادیر propهایی است که در تنظیم callback تعریف شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| `INPUT_CHANGE` | تغییر ورودی | هنگام تغییر مقدار ورودی فراخوانی می‌شود. | `dataArgs.JSON`<br>`dataArgs.IS_VALID`<br>`componentArgs.VALUE (مقدار فعلی)` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `INPUT_FOCUS` | تمرکز ورودی | هنگامی که ورودی تمرکز می‌گیرد فراخوانی می‌شود. | `componentArgs.VALUE (مقدار فعلی)` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `INPUT_BLUR` | خروج از ورودی | هنگامی که ورودی تمرکز را از دست می‌دهد فراخوانی می‌شود. | `componentArgs.VALUE (مقدار فعلی)` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |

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
| `prop_placeholder` | متن راهنما | string \| null | متن راهنمای ویرایشگر JSON |
| `prop_title` | عنوان اعتبارسنجی | string \| null | عنوانی که در پیام‌های اعتبارسنجی استفاده می‌شود |
| `prop_backgroundColorForm` | پس‌زمینهٔ فرم | string | رنگ پس‌زمینهٔ فرم ورودی JSON |
| `prop_formBorderRadius` | گردی فرم | UtilConst.Sizes | گردی گوشه‌های فرم بر اساس اندازهٔ سیستم |
| `prop_isAbsoluteRule` | اعتبارسنجی شناور | boolean | پیام اعتبارسنجی را به‌صورت شناور نمایش می‌دهد |
| `prop_msgRules` | پیام‌های اعتبارسنجی | Record<string, string> \| null | پیام‌های سفارشی اعتبارسنجی |

## لینک‌های مرتبط

این بخش مسیرهای قابل استفاده برای مطالعهٔ مستندات و دریافت metadata یا source نسخهٔ منتشرشده را نگه می‌دارد.

### مستندات مصرف‌کننده

- [راهنمای lazy framework](../../../../README.md#lazy-loading) — بارگذاری component و metadata مسیر.
- [فهرست کامپوننت‌ها](../../../README.md) — پیدا کردن راهنماهای مرتبط.
- [راهنمای component discovery برای MCP](../../../../../mcp/component-discovery.md) — قرارداد manifest و discovery.

### منابع MCP

- سند همین component: `component-manager://consumer-docs/consumer.components.fetch.inputs.v1.input-json`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentInputJson/props` |
| `methods` | `component-manager://source/components/componentInputJson/methods` |
| `schemas` | `component-manager://source/components/componentInputJson/schemas` |
| `main` | `component-manager://source/components/componentInputJson/main` |
| `definition` | `component-manager://source/components/componentInputJson/definition` |
