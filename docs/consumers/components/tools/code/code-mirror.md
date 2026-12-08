# Code Mirror (`componentCodeMirror`)

ویرایشگر کد HTML، JavaScript و JSON است. تغییر کد با callback `CHANGE` گزارش می‌شود. دکمهٔ اجرا فقط با `prop_canRun` فعال می‌شود؛ اجرای پیش‌فرض در iframe محدودشده انجام می‌شود. اگر `prop_run` بدهید، callback خود برنامه اجرا می‌شود و باید کد ورودی را با احتیاط مدیریت کنید.

## خلاصهٔ مصرف‌کننده

`component_code_mirror` · slug: `code-mirror` · نسخهٔ `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Tools.Code.CodeMirror` · **Tools Components → Code** (`tools → code`).

```json
{"componentId":"component_code_mirror","name":"componentCodeMirror","version":"v1.0.0","slug":"code-mirror","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Tools.Code.CodeMirror","loadMethod":"load","methods":["CHANGE"]}
```

## دسته‌بندی

**Tools Components → Code**
شناسه‌ها: `tools → code`.

## استفادهٔ پایه

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const createCodeMirror = await Framework.UI.Category.UI.Tools.Code.CodeMirror.load();
const editor = createCodeMirror({
  prop_language: "html",
  prop_value: "<main>\n  <h1>Hello</h1>\n</main>",
  prop_editorHeight: "240px"
}, {
  CHANGE: (_event, args) => console.log(args.LANGUAGE, args.VALUE)
});
document.querySelector<HTMLElement>("#app")!.append(editor.getElement());
```

## HELPER METHODS

این جدول متدهای اختصاصی‌ای را نشان می‌دهد که مصرف‌کننده مستقیماً روی نمونه فراخوانی می‌کند. متدهای عمومی مشترک مانند `get`, `set`, `getElement`, `getReactiveElement` و `dispose` در اینجا تکرار نمی‌شوند؛ callbackها در بخش EVENTS مستند شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| `run()` | اجرای کد | کد فعلی ویرایشگر را اجرا می‌کند؛ قابلیت اجرا باید با `prop_canRun` فعال باشد. | — | `void` |

## EVENTS

callbackها با امضای `(event, dataArgs, componentArgs)` اجرا می‌شوند. `dataArgs` دادهٔ رخداد و `componentArgs` مقادیر propهایی است که در تنظیم callback تعریف شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| `CHANGE` | تغییر مقدار | هنگام تغییر متن منبع فراخوانی می‌شود. | `dataArgs.VALUE (مقدار فعلی)`<br>`dataArgs.LANGUAGE`<br>`componentArgs.VALUE (مقدار فعلی)`<br>`componentArgs.LANGUAGE` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |

## Props

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_value` | `string` | `""` | متن کد ویرایشگر. |
| `prop_language` | `"html" \| "javascript" \| "json"` | `"html"` | زبان syntax highlighting. |
| `prop_title` | `string \| null` | `null` | عنوان header ویرایشگر. |
| `prop_isReadOnly` | `boolean` | `false` | جلوگیری از ویرایش. |
| `prop_placeholder` | `string \| null` | `null` | متن placeholder. |
| `prop_lineWrapping` | `boolean` | `true` | شکستن خط‌های بلند. |
| `prop_editorHeight` | `string \| null` | `null` | ارتفاع editor با مقدار CSS مانند `"240px"`. |
| `prop_canRun` | `boolean` | `false` | نمایش امکان اجرا. برای JSON امکان run نادیده گرفته می‌شود. |
| `prop_run` | callback | `null` | `null` | اجرای سفارشی برنامه با `(source, language, context)`؛ خروجی می‌تواند رشته، Node یا خالی باشد. `context.console` متدهای `log`, `info`, `warn`, `error`, `debug` دارد. |
| `prop_numbersBackgroundColor` / `prop_numbersColor` | `string` | primary درجهٔ ۲ / shan درجهٔ ۱ | رنگ نوار شماره و متن شمارهٔ خط. |
| `prop_numberActiveBackgroundColor` | `string` | primary درجهٔ ۴ | پس‌زمینهٔ شمارهٔ خط فعال. |
| `prop_lineActiveBackgroundColor` | `string` | secondary درجهٔ ۴ | پس‌زمینهٔ خط فعال. |
| `prop_themeLightBackgroundColor` / `prop_themeDarkBackgroundColor` | `string` | shan درجهٔ ۱ / dark درجهٔ ۴ | رنگ زمینهٔ تم روشن و تیره. |

## Callback

`CHANGE` بعد از تغییر کد اجرا می‌شود و دادهٔ `{VALUE: string, LANGUAGE: "html" | "javascript" | "json"}` می‌دهد.

## مثال‌های ثبت‌شده

### Default (`code_mirror_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const createCodeMirror = await Framework.UI.Category.UI.Tools.Code.CodeMirror.load();
const editor = createCodeMirror({
  prop_language: "html",
  prop_value: "<main>\n  <h1>Hello, CodeMirror</h1>\n  <p>Edit this HTML source.</p>\n</main>",
  prop_editorHeight: "240px"
}, {
  CHANGE: (_event, args) => console.log("HTML changed:", args.VALUE)
});
document.querySelector<HTMLElement>("#app")!.append(editor.getElement());
```

### JavaScript (`code_mirror_javascript`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const createCodeMirror = await Framework.UI.Category.UI.Tools.Code.CodeMirror.load();
const editor = createCodeMirror({
  prop_title: "JavaScript Editor",
  prop_language: "javascript",
  prop_canRun: true,
  prop_lineWrapping: true,
  prop_placeholder: "Write JavaScript...",
  prop_value: "const greet = (name) => `Hello, ${name}!`;\n\nconsole.log(greet(\"CodeMirror\"));",
  prop_editorHeight: "240px"
});
document.querySelector<HTMLElement>("#app")!.append(editor.getElement());
```

### Read only (`code_mirror_read_only`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const createCodeMirror = await Framework.UI.Category.UI.Tools.Code.CodeMirror.load();
const editor = createCodeMirror({
  prop_language: "html",
  prop_isReadOnly: true,
  prop_value: "<article>\n  <h2>Read-only preview</h2>\n  <p>This source can be selected, but not edited.</p>\n</article>",
  prop_editorHeight: "220px"
});
document.querySelector<HTMLElement>("#app")!.append(editor.getElement());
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

## لینک‌های مرتبط

این بخش مسیرهای قابل استفاده برای مطالعهٔ مستندات و دریافت metadata یا source نسخهٔ منتشرشده را نگه می‌دارد.

### مستندات مصرف‌کننده

- [راهنمای lazy framework](../../../README.md#lazy-loading) — بارگذاری component و metadata مسیر.
- [فهرست کامپوننت‌ها](../../README.md) — پیدا کردن راهنماهای مرتبط.
- [راهنمای component discovery برای MCP](../../../../mcp/component-discovery.md) — قرارداد manifest و discovery.

### منابع MCP

- سند همین component: `component-manager://consumer-docs/consumer.components.tools.code.code-mirror`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentCodeMirror/props` |
| `methods` | `component-manager://source/components/componentCodeMirror/methods` |
| `schemas` | `component-manager://source/components/componentCodeMirror/schemas` |
| `main` | `component-manager://source/components/componentCodeMirror/main` |
| `definition` | `component-manager://source/components/componentCodeMirror/definition` |
