# Messages (`componentMessages`)

فهرستی از پیام‌های موفقیت، هشدار، خطا یا سفارشی را نشان می‌دهد. کاربر می‌تواند هر پیام را جداگانه ببندد و برنامه شناسه، متن، ترتیب و نوع پیام بسته‌شده را دریافت می‌کند.

## خلاصهٔ مصرف‌کننده

`component_messages` · slug: `messages` · نسخهٔ `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Contents.Messages` · **Content Components → Messages** (`contents → messages`).

```json
{"componentId":"component_messages","name":"componentMessages","version":"v1.0.0","slug":"messages","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Contents.Messages","loadMethod":"load","methods":["CLOSE_MESSAGE"]}
```

## دسته‌بندی

**Content Components → Messages**
شناسه‌ها: `contents → messages`.

## استفادهٔ پایه

هر پیام می‌تواند رشته باشد، یا object با `id` پایدار و `text`. استفاده از `id` خودتان کمک می‌کند پس از تغییر آرایه، همان پیام را در دادهٔ برنامه پیدا کنید.

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const messages = await Framework.UI.Category.UI.Contents.Messages.load({
  prop_type: "success",
  prop_messages: [
    {id: "profile-saved", text: "Profile saved."},
    {id: "email-verified", text: "Email address verified."}
  ]
}, {
  CLOSE_MESSAGE: (_event, dataArgs) => {
    console.info("Closed message", dataArgs?.MESSAGE_ID, dataArgs?.MESSAGE_TEXT);
  }
});

document.querySelector<HTMLElement>("#app")!.append(messages.getElement());
```

## رویدادها و Propها

`CLOSE_MESSAGE` هنگام بستن یک پیام اجرا می‌شود. `dataArgs` شامل `MESSAGE_ID`, `MESSAGE_INDEX`, `MESSAGE_TEXT` و `MESSAGE_TYPE` است. پیام بسته‌شده هم‌زمان از `prop_messages` خود کامپوننت حذف می‌شود.

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_type` | `"custom" \| "success" \| "warning" \| "error"` | `"success"` | نوع و رنگ‌بندی پیام‌ها. |
| `prop_messages` | `(string \| {id: string; text: string})[]` | `[]` | متن‌ها؛ رشته‌ها هنگام رندر شناسهٔ داخلی می‌گیرند. |
| `prop_borderWidth` | اندازهٔ استاندارد یا مقدار اندازه | `M` | ضخامت border. |
| `prop_iconColor`, `prop_borderColor`, `prop_backgroundColor`, `prop_textColor` | `string \| null` | `null` | override رنگ آیکون، border، پس‌زمینه و متن؛ `null` از رنگ پیش‌فرض نوع پیام استفاده می‌کند. |

## مثال‌های ثبت‌شده

### Success (`messages_success`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const messages = await Framework.UI.Category.UI.Contents.Messages.load({
  prop_type: "success",
  prop_messages: ["Operation completed", "Data saved"]
}, {
  CLOSE_MESSAGE: (_event, dataArgs, componentArgs) => {
    console.log("[SuccessExample] message closed", dataArgs, componentArgs);
  }
});
document.querySelector<HTMLElement>("#app")!.append(messages.getElement());
```

### Error (`messages_error`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const messages = await Framework.UI.Category.UI.Contents.Messages.load({
  prop_type: "error",
  prop_messages: ["Connection failed", "Invalid credentials"]
}, {
  CLOSE_MESSAGE: (_event, dataArgs, componentArgs) => {
    console.log("[ErrorExample] message closed", dataArgs, componentArgs);
  }
});
document.querySelector<HTMLElement>("#app")!.append(messages.getElement());
```

### Warning (`messages_warning`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const messages = await Framework.UI.Category.UI.Contents.Messages.load({
  prop_type: "warning",
  prop_messages: ["Please review your input", "Low disk space"]
}, {
  CLOSE_MESSAGE: (_event, dataArgs, componentArgs) => {
    console.log("[WarningExample] message closed", dataArgs, componentArgs);
  }
});
document.querySelector<HTMLElement>("#app")!.append(messages.getElement());
```

## منابع

- [Lazy framework](../../../README.md#lazy-loading) · [Component discovery](../../../../mcp/component-discovery.md)
