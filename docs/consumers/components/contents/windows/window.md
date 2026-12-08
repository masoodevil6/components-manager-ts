# Window (`componentWindow`)

یک پنجرهٔ شناور با header، body و footer اختیاری می‌سازد. نمایش اولیه با `prop_isVisible` کنترل می‌شود و مصرف‌کننده می‌تواند با `call_open()` و `call_close()` آن را باز و بسته کند.

## خلاصهٔ مصرف‌کننده

`component_window` · slug: `window` · نسخهٔ `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Contents.Window` · **Content Components → Windows** (`contents → windows`).

```json
{"componentId":"component_window","name":"componentWindow","version":"v1.0.0","slug":"window","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Contents.Window","loadMethod":"load","methods":["CLOSE","OPEN","RESIZE","MINIMIZE","CLICK_WINDOW","CLICK_OVERLAY","ACCEPT","CANCEL"]}
```

## دسته‌بندی

**Content Components → Windows**
شناسه‌ها: `contents → windows`.

## استفادهٔ پایه

`prop_content` متن body را می‌گیرد. اگر body یا header پیچیده لازم دارید، آن را با API عمومی همان جزء و به شکل `CoreReactive.App` بسازید؛ این نمونه عمداً فقط از رشته استفاده می‌کند.

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const createWindow = await Framework.UI.Category.UI.Contents.Window.load();
const openButton = document.querySelector<HTMLButtonElement>("#open-window")!;

openButton.addEventListener("click", () => {
  const popup = createWindow({
    prop_title: "Account details",
    prop_content: "The account settings are ready to review.",
    prop_windowWidth: 500,
    prop_windowHeight: 300,
    prop_isVisible: false
  }, {
    CLOSE: () => console.info("Window closed")
  });

  document.body.append(popup.getElement());
  popup.call_open();
});
```

## HELPER METHODS

این جدول متدهای اختصاصی‌ای را نشان می‌دهد که مصرف‌کننده مستقیماً روی نمونه فراخوانی می‌کند. متدهای عمومی مشترک مانند `get`, `set`, `getElement`, `getReactiveElement` و `dispose` در اینجا تکرار نمی‌شوند؛ callbackها در بخش EVENTS مستند شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| `call_open(event?: Event)` | بازکردن پنجره | پنجره را باز می‌کند و مسیر callback بازشدن را اجرا می‌کند. | `event?` | `void` |
| `call_close(event?: Event)` | بستن پنجره | پنجره را می‌بندد و مسیر callback بسته‌شدن را اجرا می‌کند. | `event?` | `void` |
| `call_resize(event?: Event)` | تغییر اندازه | حالت تغییر اندازهٔ پنجره را فعال یا غیرفعال می‌کند. | `event?` | `void` |
| `call_minimize(event?: Event)` | کمینه‌کردن پنجره | پنجره را کمینه یا بازیابی می‌کند. | `event?` | `void` |

## EVENTS

callbackها با امضای `(event, dataArgs, componentArgs)` اجرا می‌شوند. `dataArgs` دادهٔ رخداد و `componentArgs` مقادیر propهایی است که در تنظیم callback تعریف شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| `CLOSE` | بستن | کالبک بستن پنجره | — | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `OPEN` | بازکردن | کالبک باز کردن پنجره | — | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `RESIZE` | تغییر اندازه | کالبک تغییر اندازه پنجره | — | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `MINIMIZE` | کمینه‌کردن | کالبک کوچک کردن پنجره | — | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `CLICK_WINDOW` | کلیک پنجره | کالبک کلیک روی بدنه پنجره | — | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `CLICK_OVERLAY` | کلیک پوشش پنجره | کالبک کلیک روی لایه بلور | — | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `ACCEPT` | تأیید | کالبک تایید پنجره | — | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `CANCEL` | لغو | کالبک لغو پنجره | — | `void`؛ مقدار برگشتی استفاده نمی‌شود. |

## رویدادها و Propها

callbackها در آرگومان دوم factory قرار می‌گیرند. رویدادهای این کامپوننت payload اختصاصی ندارند.

| رویداد | زمان اجرا |
|---|---|
| `OPEN` / `CLOSE` | پنجره باز یا بسته می‌شود. |
| `RESIZE` / `MINIMIZE` | کاربر کنترل تغییر اندازه یا کوچک‌کردن را می‌زند. |
| `CLICK_WINDOW` / `CLICK_OVERLAY` | داخل پنجره یا روی لایهٔ پشت آن کلیک می‌شود. |
| `ACCEPT` / `CANCEL` | دکمهٔ مربوطه در footer انتخاب می‌شود. |

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_title`, `prop_content` | `string` | `""` | عنوان و متن body. |
| `prop_header`, `prop_body`, `prop_footer` | محتوای reactive یا `string \| null` | `null` | جایگزینی محتوای بخش‌ها؛ مقدار `prop_body` بر `prop_content` اولویت دارد. |
| `prop_isVisible`, `prop_isFullSize` | `boolean` | `false` | نمایش اولیه و اندازهٔ تمام‌صفحه. |
| `prop_windowWidth`, `prop_windowHeight` | `number` | `700`, `400` | ابعاد پنجره. |
| `prop_showBtnResize`, `prop_showBtnClose` | `boolean` | `true` | نمایش کنترل‌های تغییر اندازه و بستن. |
| `prop_acceptText`, `prop_cancelText` | `string` | `"Confirm"`, `"Cancel"` | متن دکمه‌ها. |
| `prop_showAccept`, `prop_showCancel` | `boolean` | `true` | نمایش دکمه‌های footer. |
| `prop_closeOnOverlay` | `boolean` | `true` | اجازهٔ بستن با کلیک روی overlay. |
| `prop_closeOnAccept` | `boolean` | `true` | بستن خودکار پس از `ACCEPT`؛ برای اعتبارسنجی async مقدار `false` بدهید و پس از موفقیت `call_close(event)` را اجرا کنید. |
| `prop_blurBackgroundColor`, `prop_windowBackgroundColor` | `string` | رنگ‌های theme | رنگ overlay و بدنهٔ پنجره. |
| `prop_headerBackgroundColor`, `prop_headerTitleColor` | `string` | رنگ‌های theme | رنگ header و عنوان. |
| `prop_windowRound` | `string` | اندازهٔ `M` سیستم | شعاع گوشه‌ها. |

## مثال‌های ثبت‌شده

### Default (`window_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const createWindow = await Framework.UI.Category.UI.Contents.Window.load();
const button = document.createElement("button");
button.type = "button";
button.textContent = "Open Window";
button.addEventListener("click", () => {
  const popup = createWindow({
    prop_title: "Test Window",
    prop_content: "This is a test window content.",
    prop_isVisible: true,
    prop_windowWidth: 500,
    prop_windowHeight: 300
  }, {
    CLOSE: (event) => console.log("[WindowExample] closed", event)
  });
  document.body.append(popup.getElement());
  popup.call_open();
});
document.querySelector<HTMLElement>("#app")!.append(button);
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

- سند همین component: `component-manager://consumer-docs/consumer.components.contents.windows.window`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentWindow/props` |
| `methods` | `component-manager://source/components/componentWindow/methods` |
| `schemas` | `component-manager://source/components/componentWindow/schemas` |
| `main` | `component-manager://source/components/componentWindow/main` |
| `definition` | `component-manager://source/components/componentWindow/definition` |
