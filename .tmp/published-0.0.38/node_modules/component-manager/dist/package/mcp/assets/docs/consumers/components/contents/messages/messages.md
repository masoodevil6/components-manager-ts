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

## HELPER METHODS

این جدول متدهای اختصاصی‌ای را نشان می‌دهد که مصرف‌کننده مستقیماً روی نمونه فراخوانی می‌کند. متدهای عمومی مشترک مانند `get`, `set`, `getElement`, `getReactiveElement` و `dispose` در اینجا تکرار نمی‌شوند؛ callbackها در بخش EVENTS مستند شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| — | بدون متد کمکی اختصاصی | این کامپوننت متد helper اختصاصی برای فراخوانی مستقیم ندارد. | — | — |

## EVENTS

callbackها با امضای `(event, dataArgs, componentArgs)` اجرا می‌شوند. `dataArgs` دادهٔ رخداد و `componentArgs` مقادیر propهایی است که در تنظیم callback تعریف شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| `CLOSE_MESSAGE` | بستن پیام | پس از بستن یک پیام فراخوانی می‌شود. | `dataArgs.MESSAGE_ID`<br>`dataArgs.MESSAGE_INDEX`<br>`dataArgs.MESSAGE_TEXT`<br>`dataArgs.MESSAGE_TYPE`<br>`componentArgs.TYPE (نوع)`<br>`componentArgs.MESSAGES` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |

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

- سند همین component: `component-manager://consumer-docs/consumer.components.contents.messages.messages`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentMessages/props` |
| `methods` | `component-manager://source/components/componentMessages/methods` |
| `schemas` | `component-manager://source/components/componentMessages/schemas` |
| `main` | `component-manager://source/components/componentMessages/main` |
| `definition` | `component-manager://source/components/componentMessages/definition` |
