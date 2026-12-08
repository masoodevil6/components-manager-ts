# Timer Down (`componentTimerDown`)

شمارش معکوس تا زمان مشخص‌شده را نمایش می‌دهد و پس از پایان، امکان درخواست دوباره را فراهم می‌کند. مقدار پایان به متد `call_startCountdown` به شکل timestamp میلی‌ثانیه‌ای داده می‌شود.

## خلاصهٔ مصرف‌کننده

`component_timer_down` · slug: `timer-down` · نسخهٔ `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Contents.TimerDown` · **Content Components** (`contents`).

```json
{"componentId":"component_timer_down","name":"componentTimerDown","version":"v1.0.0","slug":"timer-down","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Contents.TimerDown","loadMethod":"load","methods":["CLICK_RETRY","FINISH_TIMER"]}
```

## دسته‌بندی

**Content Components**
شناسه‌ها: `contents`.

## استفادهٔ پایه

در این نمونه، شمارش ۶۰ ثانیه‌ای با بارگذاری کامپوننت شروع می‌شود و با انتخاب retry دوباره از ۶۰ ثانیه آغاز خواهد شد.

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const createTimer = await Framework.UI.Category.UI.Contents.TimerDown.load();
let timer: Awaited<ReturnType<typeof createTimer>>;
timer = createTimer({prop_description: "Request a new code when the timer finishes."}, {
  CLICK_RETRY: () => timer.call_startCountdown(Date.now() + 60_000),
  FINISH_TIMER: () => console.info("Countdown finished")
});
timer.call_startCountdown(Date.now() + 60_000);
document.querySelector<HTMLElement>("#app")!.append(timer.getElement());
```

## HELPER METHODS

این جدول متدهای اختصاصی‌ای را نشان می‌دهد که مصرف‌کننده مستقیماً روی نمونه فراخوانی می‌کند. متدهای عمومی مشترک مانند `get`, `set`, `getElement`, `getReactiveElement` و `dispose` در اینجا تکرار نمی‌شوند؛ callbackها در بخش EVENTS مستند شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| `call_startCountdown(timeUnixEnd: number)` | شروع شمارش معکوس | شمارش را تا timestamp پایان مشخص‌شده شروع می‌کند. مقدار باید timestamp معتبر بر حسب میلی‌ثانیه باشد. | `timeUnixEnd` | `void` |

## EVENTS

callbackها با امضای `(event, dataArgs, componentArgs)` اجرا می‌شوند. `dataArgs` دادهٔ رخداد و `componentArgs` مقادیر propهایی است که در تنظیم callback تعریف شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| `CLICK_RETRY` | تلاش دوباره | پس از انتخاب تلاش دوباره فراخوانی می‌شود. | — | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `FINISH_TIMER` | پایان زمان‌سنج | هنگام پایان شمارش معکوس فراخوانی می‌شود. | — | `void`؛ مقدار برگشتی استفاده نمی‌شود. |

## رویدادها و Propها

| رویداد | زمان اجرا |
|---|---|
| `CLICK_RETRY` | کاربر گزینهٔ درخواست دوباره را می‌زند. |
| `FINISH_TIMER` | شمارش معکوس به پایان می‌رسد. |

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_description` | `string \| null` | `null` | متن راهنما کنار تایمر. |
| `prop_show_options` | `boolean` | `true` | نمایش گزینهٔ درخواست دوباره. |
| `prop_backgroundColor_body`, `prop_backgroundColor_timer`, `prop_backgroundColor_timerEffect` | `string \| null` | رنگ‌های theme | پس‌زمینهٔ body، تایمر و جلوهٔ تایمر. |
| `prop_color_timer`, `prop_color_description` | `string \| null` | Shan و dark | رنگ متن تایمر و توضیحات. |
| `prop_tooltipIcon` | تعریف آیکون یا `null` | آیکون راهنما | آیکون tooltip. |
| `prop_lang_on_progress_duration`, `prop_lang_on_end_duration`, `prop_lang_btn_resend` | مقدار ترجمهٔ reactive | ترجمه‌های پیش‌فرض framework | متن‌های وضعیت و دکمه. |

## مثال‌های ثبت‌شده

### Default (`timer_down_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const createTimer = await Framework.UI.Category.UI.Contents.TimerDown.load();
let timer: Awaited<ReturnType<typeof createTimer>>;
timer = createTimer({prop_description: "Request a new code when the timer finishes."}, {
  CLICK_RETRY: () => timer.call_startCountdown(Date.now() + 60_000)
});
timer.call_startCountdown(Date.now() + 60_000);
document.querySelector<HTMLElement>("#app")!.append(timer.getElement());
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

- سند همین component: `component-manager://consumer-docs/consumer.components.contents.timer-down.timer-down`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentTimerDown/props` |
| `methods` | `component-manager://source/components/componentTimerDown/methods` |
| `schemas` | `component-manager://source/components/componentTimerDown/schemas` |
| `main` | `component-manager://source/components/componentTimerDown/main` |
| `definition` | `component-manager://source/components/componentTimerDown/definition` |
