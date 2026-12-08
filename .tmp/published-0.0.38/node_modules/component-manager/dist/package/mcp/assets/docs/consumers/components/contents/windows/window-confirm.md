# Window Confirm (`componentWindowConfirm`)

یک پنجرهٔ تأیید برای گرفتن تصمیم صریح کاربر می‌سازد. نتیجه از callbackهای `CONFIRM` و `CANCEL` به برنامه برمی‌گردد.

## خلاصهٔ مصرف‌کننده

`component_window_confirm` · slug: `window-confirm` · نسخهٔ `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Contents.WindowConfirm` · **Content Components → Windows** (`contents → windows`).

```json
{"componentId":"component_window_confirm","name":"componentWindowConfirm","version":"v1.0.0","slug":"window-confirm","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Contents.WindowConfirm","loadMethod":"load","methods":["CONFIRM","CANCEL"]}
```

## دسته‌بندی

**Content Components → Windows**
شناسه‌ها: `contents → windows`.

## استفادهٔ پایه

کامپوننت به‌صورت پیش‌فرض آیکون هشدار دارد. برای تغییر آیکون، ابتدا تعریف آیکون را از lazy icon API بارگذاری کرده و در `prop_icon` قرار دهید.

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const createConfirm = await Framework.UI.Category.UI.Contents.WindowConfirm.load();
const confirmButton = document.querySelector<HTMLButtonElement>("#delete-item")!;

confirmButton.addEventListener("click", () => {
  const dialog = createConfirm({
    prop_title: "Delete item",
    prop_message: "Are you sure you want to delete this item?",
    prop_acceptText: "Delete",
    prop_cancelText: "Keep item",
    prop_windowWidth: 400,
    prop_windowHeight: 200
  }, {
    CONFIRM: () => removeItem(),
    CANCEL: () => console.info("Deletion cancelled")
  });

  document.body.append(dialog.getElement());
  dialog.call_open();
});
```

## HELPER METHODS

این جدول متدهای اختصاصی‌ای را نشان می‌دهد که مصرف‌کننده مستقیماً روی نمونه فراخوانی می‌کند. متدهای عمومی مشترک مانند `get`, `set`, `getElement`, `getReactiveElement` و `dispose` در اینجا تکرار نمی‌شوند؛ callbackها در بخش EVENTS مستند شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| `call_open(event?: Event)` | بازکردن تأیید | پنجرهٔ تأیید ساخته‌شده را باز می‌کند. | `event?` | `void` |
| `call_close(event?: Event)` | بستن تأیید | پنجرهٔ تأیید ساخته‌شده را می‌بندد. | `event?` | `void` |

## EVENTS

callbackها با امضای `(event, dataArgs, componentArgs)` اجرا می‌شوند. `dataArgs` دادهٔ رخداد و `componentArgs` مقادیر propهایی است که در تنظیم callback تعریف شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| `CONFIRM` | تأیید عملیات | کالبکک هنگام تایید | — | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `CANCEL` | لغو | کالبکک هنگام لغو | — | `void`؛ مقدار برگشتی استفاده نمی‌شود. |

## رویدادها و Propها

`CONFIRM` پس از انتخاب دکمهٔ تأیید و `CANCEL` پس از انتخاب لغو اجرا می‌شود؛ هر دو callback بدون payload اختصاصی هستند. هر دو انتخاب پنجره را می‌بندند.

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_title`, `prop_message` | `string` | `""` | عنوان و پیام تأیید. |
| `prop_icon` | تعریف آیکون یا `null` | آیکون هشدار | آیکون کنار پیام. |
| `prop_acceptText`, `prop_cancelText` | `string` | `"Confirm"`, `"Cancel"` | متن دکمه‌ها. |
| `prop_showAccept`, `prop_showCancel` | `boolean` | `true` | نمایش هر دکمه. |
| `prop_closeOnOverlay` | `boolean` | `true` | اجازهٔ بستن با کلیک روی overlay. |
| `prop_windowWidth`, `prop_windowHeight` | `number` | `400`, `200` | ابعاد پنجره. |

## مثال‌های ثبت‌شده

### Default (`window_confirm_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const createConfirm = await Framework.UI.Category.UI.Contents.WindowConfirm.load();
const button = document.createElement("button");
button.type = "button";
button.textContent = "Open Confirm";
button.addEventListener("click", () => {
  const popup = createConfirm({
    prop_title: "Delete Item",
    prop_message: "Are you sure you want to delete this item?",
    prop_acceptText: "Delete",
    prop_cancelText: "Cancel",
    prop_windowWidth: 400,
    prop_windowHeight: 200
  }, {
    CONFIRM: (event) => console.log("[ConfirmExample] confirmed", event),
    CANCEL: (event) => console.log("[ConfirmExample] cancelled", event)
  });
  document.body.append(popup.getElement());
  popup.call_open();
});
document.querySelector<HTMLElement>("#app")!.append(button);
```

## منابع

- [Lazy framework](../../../README.md#lazy-loading) · [Lazy icons](../../../README.md#lazy-loading) · [Component discovery](../../../../mcp/component-discovery.md)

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

- سند همین component: `component-manager://consumer-docs/consumer.components.contents.windows.window-confirm`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentWindowConfirm/props` |
| `methods` | `component-manager://source/components/componentWindowConfirm/methods` |
| `schemas` | `component-manager://source/components/componentWindowConfirm/schemas` |
| `main` | `component-manager://source/components/componentWindowConfirm/main` |
| `definition` | `component-manager://source/components/componentWindowConfirm/definition` |
