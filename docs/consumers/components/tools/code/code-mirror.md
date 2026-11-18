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
