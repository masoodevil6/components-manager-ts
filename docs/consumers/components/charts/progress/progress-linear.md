# Progress Linear (`componentProgressLinear`)

پیشرفت یک کار را به‌شکل نوار افقی نمایش می‌دهد. با مقدار `null` حالت indeterminate ساخته می‌شود؛ وضعیت success یا error و رنگ track/fill هم قابل تنظیم است.

## خلاصهٔ مصرف‌کننده

`component_progress_linear` · slug: `progress-linear` · نسخهٔ `v1.0.0`  
مسیر اصلی: `Framework.UI.Category.UI.Charts.Progress.ProgressLinear` · **Charts → Progress** (`charts → progress`). مسیر `Framework.UI.Category.UI.Charts.ProgressLinear` نیز alias عمومی است.

```json
{"componentId":"component_progress_linear","name":"componentProgressLinear","version":"v1.0.0","slug":"progress-linear","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Charts.Progress.ProgressLinear","loadMethod":"load","methods":[]}
```

## دسته‌بندی

**Charts → Progress**
شناسه‌ها: `charts → progress`.

## استفادهٔ پایه

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const createProgress = await Framework.UI.Category.UI.Charts.Progress.ProgressLinear.load();
const progress = createProgress({
  prop_title: "Uploading",
  prop_value: 65,
  prop_min: 0,
  prop_max: 100,
  prop_statusText: "65% complete"
});
document.querySelector<HTMLElement>("#app")!.append(progress.getElement());
```

## Props

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_value` | `number \| null` | `null` | مقدار فعلی؛ `null` حالت indeterminate است. |
| `prop_min` / `prop_max` | `number` | `0` / `100` | بازهٔ مقدار پیشرفت. |
| `prop_title` | `string` | `""` | عنوان قابل‌مشاهده. |
| `prop_accessibleLabel` | `string` | `"Progress"` | نام دسترس‌پذیر progress. |
| `prop_statusText` | `string` | `""` | متن تکمیلی وضعیت. |
| `prop_status` | `"running" \| "success" \| "error"` | `"running"` | حالت فرایند. |
| `prop_showValue` | `boolean` | `true` | نمایش مقدار عددی. |
| `prop_trackColor` / `prop_fillColor` | `string \| null` | `null` | رنگ مسیر و قسمت تکمیل‌شده؛ `null` از رنگ پیش‌فرض وضعیت استفاده می‌کند. |
| `prop_progressClass` / `prop_progressStyles` | `string[]` / `Record<string, string>` | `[]` / `{}` | کلاس و style ریشهٔ progress. |

## مثال‌های ثبت‌شده

### Determinate (`progress_linear_determinate`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createProgress = await Framework.UI.Category.UI.Charts.Progress.ProgressLinear.load();
const progress = createProgress({prop_title: "Uploading", prop_value: 65});
document.querySelector<HTMLElement>("#app")!.append(progress.getElement());
```

### Indeterminate (`progress_linear_indeterminate`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createProgress = await Framework.UI.Category.UI.Charts.Progress.ProgressLinear.load();
const progress = createProgress({prop_title: "Loading", prop_statusText: "Please wait"});
document.querySelector<HTMLElement>("#app")!.append(progress.getElement());
```

### Error (`progress_linear_error`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createProgress = await Framework.UI.Category.UI.Charts.Progress.ProgressLinear.load();
const progress = createProgress({prop_title: "Upload failed", prop_status: "error", prop_value: 45});
document.querySelector<HTMLElement>("#app")!.append(progress.getElement());
```

### Reactive (`progress_linear_reactive`)

مثال داخلی از Observable استفاده می‌کند؛ مصرف‌کنندهٔ lazy می‌تواند مقدار را با `set` به‌روز کند.

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const [createProgress, createButton] = await Promise.all([
  Framework.UI.Category.UI.Charts.Progress.ProgressLinear.load(), Framework.UI.Category.UI.Simples.Button.load()
]);
const progress = createProgress({prop_title: "Processing", prop_value: 0});
let value = 0;
const button = createButton({prop_btnTitle: "Advance"}, {CLICK: () => { value = (value + 25) % 125; progress.set("prop_value", value); }});
const host = document.createElement("div"); host.append(progress.getElement(), button.getElement());
document.querySelector<HTMLElement>("#app")!.append(host);
```

### RTL (`progress_linear_rtl`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createProgress = await Framework.UI.Category.UI.Charts.Progress.ProgressLinear.load();
const progress = createProgress({prop_title: "پیشرفت", prop_value: 70, styles: {direction: "rtl"}});
document.querySelector<HTMLElement>("#app")!.append(progress.getElement());
```

## منابع

- [راهنمای lazy framework](../../../README.md#lazy-loading) · [Component discovery برای MCP](../../../../mcp/component-discovery.md)
