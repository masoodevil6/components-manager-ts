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

## HELPER METHODS

این جدول متدهای اختصاصی‌ای را نشان می‌دهد که مصرف‌کننده مستقیماً روی نمونه فراخوانی می‌کند. متدهای عمومی مشترک مانند `get`, `set`, `getElement`, `getReactiveElement` و `dispose` در اینجا تکرار نمی‌شوند؛ callbackها در بخش EVENTS مستند شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| — | بدون متد کمکی اختصاصی | این کامپوننت متد helper اختصاصی برای فراخوانی مستقیم ندارد. | — | — |

## EVENTS

callbackها با امضای `(event, dataArgs, componentArgs)` اجرا می‌شوند. `dataArgs` دادهٔ رخداد و `componentArgs` مقادیر propهایی است که در تنظیم callback تعریف شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| `CLEAR` | پاک‌سازی | پس از پاک‌شدن خروجی کنسول فراخوانی می‌شود. | `dataArgs.COUNT`<br>`componentArgs.ENTRIES` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `ENTRY` | ثبت ورودی کنسول | هنگام افزوده‌شدن رکورد جدید فراخوانی می‌شود. | `dataArgs.ENTRY`<br>`dataArgs.LEVEL`<br>`componentArgs.ENTRIES` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `FILTER_CHANGE` | تغییر فیلتر | هنگام تغییر فیلتر سطح پیام فراخوانی می‌شود. | `dataArgs.LEVEL` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |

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
| `prop_componentBorderAppend` | افزودن | boolean | اگر فعال باشد، کامپوننت به عنصر هدف اضافه می‌شود، در غیر این صورت جایگزین می‌کند |
| `prop_componentBorderClassList` | کلاس‌ها | string[] | لیست کلاس‌های CSS اعمال شده روی کامپوننت |
| `prop_componentBorderElementStyles` | استایل‌ها | Record<string, any> | استایل‌های CSS اعمال شده روی کامپوننت |
| `prop_componentBorderShow` | نمایش | boolean | وضعیت نمایش یا مخفی بودن کامپوننت |
| `prop_componentBorderStructureClass` | کلاس‌های ساختار | string[] \| null | لیست کلاس‌های CSS اعمال شده روی لایه ساختار |
| `prop_componentBorderStructureStyles` | استایل‌های ساختار | Record<string, string> \| null | استایل‌های CSS اعمال شده روی لایه ساختار |
| `prop_componentBorderContentSize` | اندازه محتوا | DefaultOf<typeof BorderProps.prop_contentSize> | اندازه استاندارد محتوا |
| `prop_componentBorderContentColor` | رنگ محتوا | DefaultOf<typeof BorderProps.prop_contentColor> | رنگ متن محتوا |
| `prop_componentBorderContentColorHover` | رنگ محتوا (hover) | DefaultOf<typeof BorderProps.prop_contentColor_hover> | رنگ متن محتوا در حالت hover |
| `prop_componentBorderContentBackgroundColor` | رنگ پس‌زمینه محتوا | DefaultOf<typeof BorderProps.prop_contentBackgroundColor> | رنگ پس‌زمینه محتوای داخل حاشیه |
| `prop_componentBorderContentBackgroundColorHover` | رنگ پس‌زمینه محتوا (hover) | DefaultOf<typeof BorderProps.prop_contentBackgroundColor_hover> | رنگ پس‌زمینه محتوا در حالت hover |
| `prop_componentBorderColor` | رنگ حاشیه | DefaultOf<typeof BorderProps.prop_borderColor> | رنگ حاشیه اصلی |
| `prop_componentBorderColorHover` | رنگ حاشیه (hover) | DefaultOf<typeof BorderProps.prop_borderColor_hover> | رنگ حاشیه در حالت hover |
| `prop_componentBorderClass` | کلاس حاشیه | string[] | کلاس‌های CSS اضافی حاشیه |
| `prop_componentBorderStyles` | استایل حاشیه | DefaultOf<typeof BorderProps.prop_borderStyles> | استایل‌های CSS اضافی حاشیه |
| `prop_componentBorderType` | نوع حاشیه | DefaultOf<typeof BorderProps.prop_borderType> | نوع خط حاشیه: solid یا dashed |
| `prop_componentBorderOpacity` | شفافیت حاشیه | DefaultOf<typeof BorderProps.prop_borderOpacity> | درصد شفافیت حاشیه (0-100) |
| `prop_componentBorderArrowType` | نوع فلش | DefaultOf<typeof BorderProps.prop_borderArrowType> | جهت فلش حاشیه: top، right، bottom یا left |
| `prop_componentBorderArrowWidth` | عرض فلش | DefaultOf<typeof BorderProps.prop_borderArrowWidth> | عرض فلش حاشیه به پیکسل |
| `prop_componentBorderArrowPosition` | موقعیت فلش | DefaultOf<typeof BorderProps.prop_borderArrowPosition> | موقعیت فلش روی حاشیه |
| `prop_componentBorderMinWidth` | حداقل عرض | DefaultOf<typeof BorderProps.prop_minWidth> | حداقل عرض حاشیه |
| `prop_componentBorderWidth` | عرض | DefaultOf<typeof BorderProps.prop_width> | عرض حاشیه |
| `prop_componentBorderTopLeftRadiusHas` | گوشه بالا-چپ | DefaultOf<typeof BorderProps.prop_borderTopLeftRadiusHas> | فعال بودن radius گوشه بالا-چپ |
| `prop_componentBorderTopRightRadiusHas` | گوشه بالا-راست | DefaultOf<typeof BorderProps.prop_borderTopRightRadiusHas> | فعال بودن radius گوشه بالا-راست |
| `prop_componentBorderBottomLeftRadiusHas` | گوشه پایین-چپ | DefaultOf<typeof BorderProps.prop_borderBottomLeftRadiusHas> | فعال بودن radius گوشه پایین-چپ |
| `prop_componentBorderBottomRightRadiusHas` | گوشه پایین-راست | DefaultOf<typeof BorderProps.prop_borderBottomRightRadiusHas> | فعال بودن radius گوشه پایین-راست |
| `prop_componentBorderTopHas` | حاشیه بالا | DefaultOf<typeof BorderProps.prop_borderTopHas> | فعال بودن حاشیه بالا |
| `prop_componentBorderRightHas` | حاشیه راست | DefaultOf<typeof BorderProps.prop_borderRightHas> | فعال بودن حاشیه راست |
| `prop_componentBorderBottomHas` | حاشیه پایین | DefaultOf<typeof BorderProps.prop_borderBottomHas> | فعال بودن حاشیه پایین |
| `prop_componentBorderLeftHas` | حاشیه چپ | DefaultOf<typeof BorderProps.prop_borderLeftHas> | فعال بودن حاشیه چپ |

## لینک‌های مرتبط

این بخش مسیرهای قابل استفاده برای مطالعهٔ مستندات و دریافت metadata یا source نسخهٔ منتشرشده را نگه می‌دارد.

### مستندات مصرف‌کننده

- [راهنمای lazy framework](../../../README.md#lazy-loading) — بارگذاری component و metadata مسیر.
- [فهرست کامپوننت‌ها](../../README.md) — پیدا کردن راهنماهای مرتبط.
- [راهنمای component discovery برای MCP](../../../../mcp/component-discovery.md) — قرارداد manifest و discovery.

### منابع MCP

- سند همین component: `component-manager://consumer-docs/consumer.components.tools.code.console`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentConsole/props` |
| `methods` | `component-manager://source/components/componentConsole/methods` |
| `types` | `component-manager://source/components/componentConsole/types` |
| `schemas` | `component-manager://source/components/componentConsole/schemas` |
| `main` | `component-manager://source/components/componentConsole/main` |
| `definition` | `component-manager://source/components/componentConsole/definition` |
