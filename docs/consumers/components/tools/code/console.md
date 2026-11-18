# Console (`componentConsole`)

نمایشگر ورودی‌های کنسول است. از داده‌های `log`, `info`, `warn`, `error` و `debug` پشتیبانی می‌کند و امکان فیلتر سطح، پاک‌کردن فهرست و دنبال‌کردن آخرین ورودی‌ها را دارد.

## خلاصهٔ مصرف‌کننده

`component_console` · slug: `console` · نسخهٔ `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Tools.Code.Console` · **Tools Components → Code** (`tools → code`).

```json
{"componentId":"component_console","name":"componentConsole","version":"v1.0.0","slug":"console","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Tools.Code.Console","loadMethod":"load","methods":["CLEAR","ENTRY","FILTER_CHANGE"]}
```

## دسته‌بندی

**Tools Components → Code**
شناسه‌ها: `tools → code`.

## استفادهٔ پایه

هر entry این شکل را دارد: `{id, level, timestamp, values}`. هر value حداقل `type` و `preview` دارد؛ برای آبجکت می‌توان `entries` تو‌در‌تو هم فرستاد.

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const createConsole = await Framework.UI.Category.UI.Tools.Code.Console.load();
const output = createConsole({
  prop_entries: [{
    id: "startup",
    level: "info",
    timestamp: Date.now(),
    values: [{type: "string", preview: "Application started", value: "Application started"}]
  }]
}, {
  CLEAR: (_event, args) => console.log("Cleared entries:", args.COUNT),
  ENTRY: (_event, args) => console.log("Entry:", args.LEVEL, args.ENTRY),
  FILTER_CHANGE: (_event, args) => console.log("Level filter:", args.LEVEL)
});
document.querySelector<HTMLElement>("#app")!.append(output.getElement());
```

## Props

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_entries` | `ConsoleEntry[]` | `[]` | ورودی‌هایی که نمایش داده می‌شوند. |
| `prop_maxEntries` | `number` | `500` | بیشترین تعداد ورودی نگهداری‌شده. |
| `prop_autoScroll` | `boolean` | `true` | حرکت خودکار به آخر فهرست. |
| `prop_showLevelFilter` | `boolean` | `true` | نمایش فیلتر سطح پیام. |
| `prop_showClearButton` | `boolean` | `true` | نمایش دکمهٔ پاک‌کردن. |
| `prop_placeholder` | `string` | ترجمهٔ پیش‌فرض Empty | متن وقتی ورودی وجود ندارد. |
| `prop_componentBorder...` | تنظیم‌های قاب | مقادیر پیش‌فرض `componentBorder` | ظاهر قاب و محتوا را کنترل می‌کنند؛ از `prop_componentBorderSelector`, `Append`, `ClassList`, `ElementStyles`, `Show`, `StructureClass`, `StructureStyles`, `ContentSize`, `ContentColor`, `ContentColorHover`, `ContentBackgroundColor`, `ContentBackgroundColorHover`, `Color`, `ColorHover`, `Class`, `Styles`, `Type`, `Opacity`, `ArrowType`, `ArrowWidth`, `ArrowPosition`, `MinWidth`, `Width`, `TopHas`, `RightHas`, `BottomHas`, `LeftHas` و چهار `*RadiusHas` استفاده کنید. معنای تنظیم‌های قاب در [مستند Border](../../contents/border/border.md) آمده است. |

## Callbackها

| Callback | داده |
|---|---|
| `CLEAR` | `{COUNT: number}` تعداد ورودی‌های پاک‌شده. |
| `ENTRY` | `{ENTRY: ConsoleEntry, LEVEL: ConsoleLevel}` ورودی جدید و سطح آن. |
| `FILTER_CHANGE` | `{LEVEL: "all" \| "log" \| "info" \| "warn" \| "error" \| "debug"}`. |

## مثال‌های ثبت‌شده

### Default (`console_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const createConsole = await Framework.UI.Category.UI.Tools.Code.Console.load();
const output = createConsole({prop_entries: [
  {id: "log-1", level: "log", timestamp: Date.now() - 2000, values: [{type: "string", preview: "Console is ready", value: "Console is ready"}]},
  {id: "info-1", level: "info", timestamp: Date.now() - 1000, values: [{type: "string", preview: "Try the filters and clear button", value: "Try the filters and clear button"}]}
]});
document.querySelector<HTMLElement>("#app")!.append(output.getElement());
```

### Levels (`console_levels`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const createConsole = await Framework.UI.Category.UI.Tools.Code.Console.load();
const levels = ["log", "info", "warn", "error", "debug"] as const;
const output = createConsole({prop_entries: levels.map((level, index) => ({
  id: `level-${level}`,
  level,
  timestamp: Date.now() - (levels.length - index) * 1000,
  values: [{type: "string", preview: `${level} message`, value: `${level} message`}]
}))});
document.querySelector<HTMLElement>("#app")!.append(output.getElement());
```

### Objects (`console_objects`)

مقدارهای آبجکت/خطا در مثال داخلی با serializer داخلی تبدیل می‌شوند. این serializer در facade lazy مصرف‌کننده صادر نشده؛ نمونهٔ زیر همان ساختار serializable عمومی را می‌سازد.

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const createConsole = await Framework.UI.Category.UI.Tools.Code.Console.load();
const output = createConsole({prop_entries: [
  {id: "object-1", level: "log", timestamp: Date.now() - 1000, values: [{
    type: "object", preview: "Object {user, tags}", entries: [
      {key: "user", value: {type: "object", preview: "Object {name, active}", entries: [
        {key: "name", value: {type: "string", preview: "Ada", value: "Ada"}},
        {key: "active", value: {type: "boolean", preview: "true", value: true}}
      ]}},
      {key: "tags", value: {type: "array", preview: "Array(2)", entries: [
        {key: "0", value: {type: "string", preview: "editor", value: "editor"}},
        {key: "1", value: {type: "string", preview: "console", value: "console"}}
      ]}}
    ]
  }]},
  {id: "error-1", level: "error", timestamp: Date.now(), values: [{type: "error", preview: "Error: Sample request failed", value: "Sample request failed", stack: "Error: Sample request failed"}]}
]});
document.querySelector<HTMLElement>("#app")!.append(output.getElement());
```

## منابع

- [راهنمای lazy framework](../../../README.md#lazy-loading) · [Component discovery برای MCP](../../../../mcp/component-discovery.md)
