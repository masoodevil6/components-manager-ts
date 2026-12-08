# گام‌شمار پیشرفت (`componentProgressStepper`)

`componentProgressStepper` مراحل دارای درخواست را به‌ترتیب اجرا می‌کند و وضعیت هر مرحله را به‌شکل در انتظار، در حال اجرا، ناموفق یا موفق نشان می‌دهد. این کامپوننت با [`componentStepper`](./stepper.md) متفاوت است؛ آن کامپوننت برای پیمایش دستی و نمایش عمودی مراحل است.

## دسته‌بندی و دسترسی lazy

`Fetch Components → Steppers`

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const createProgressStepper = await Framework.UI.Category.UI.Fetch.ProgressStepper.load();
const progress = createProgressStepper({
  prop_progressStepperParams: {accountId: "42", token: null},
  prop_progressStepperSteps: [
    {
      name: "account",
      title: "Load account",
      url: "/api/account",
      condition: (response) => Boolean((response as {status?: boolean})?.status),
    },
    {
      name: "permissions",
      title: "Load permissions",
      url: "/api/permissions",
      repeat: 3,
      delay: 500,
      condition: (response) => Boolean((response as {status?: boolean})?.status),
    },
  ],
}, {
  STEP_SUCCESS: (event, dataArgs) => console.log("step completed", dataArgs.STEP.name),
  COMPLETE: (event, dataArgs) => console.log(dataArgs.STATUS, dataArgs.FAILED_STEPS, dataArgs.PARAMS),
});

document.querySelector<HTMLElement>("#app")!.append(progress.getElement());
```

کامپوننت به‌صورت پیش‌فرض خودکار شروع می‌شود. برای ساخت نمونه بدون ارسال درخواست، `prop_progressStepperAutoStart: false` را تنظیم کنید و بعداً `progress.start()` را فراخوانی کنید.

## رفتار مراحل و درخواست‌ها

هر مرحله `name` اجباری دارد و می‌تواند `title`، `description`، `url`، `condition`، `repeat`، `delay`، `method`، `headers` و `contentType` داشته باشد. تابع `condition(response, params)` موفقیت مرحله را تعیین می‌کند. اگر شرط تعریف نشود، پاسخ به‌تنهایی موفقیت مرحله محسوب نمی‌شود.

- `repeat` حداکثر تعداد تلاش‌هاست و پیش‌فرض آن `1` است.
- `delay` فاصلهٔ زمانی بین تلاش‌های مجدد است و پیش‌فرض آن `۱۰۰۰` میلی‌ثانیه است؛ تلاش نخست فوری آغاز می‌شود.
- درخواست‌ها به‌ترتیب و با فیلدهای فرم ساخته‌شده از مقدارهای غیرتهی `prop_progressStepperParams` ارسال می‌شوند.
- پس از پاسخ موفق، فقط کلیدهایی به پارامترها منتقل می‌شوند که از قبل در `prop_progressStepperParams` وجود داشته باشند.
- اگر تلاش‌های یک مرحله تمام شوند، زنجیره متوقف می‌شود و callback `COMPLETE` نام مراحل ناموفق را دریافت می‌کند.

## Props

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---|---|
| `prop_progressStepperSteps` | `ProgressStepperStep[]` | `[]` | فهرست مرتب مراحل درخواست |
| `prop_progressStepperParams` | `Record<string, unknown>` | `{}` | دادهٔ اشتراکی درخواست‌ها که در پاسخ‌ها به‌روزرسانی می‌شود |
| `prop_progressStepperSize` | `Sizes` | `M` | اندازهٔ نشانگرها و عنوان‌ها |
| `prop_progressStepperDirection` | `"horizontal" \| "vertical"` | `"horizontal"` | جهت چیدمان مراحل و اتصال‌ها |
| `prop_progressStepperAutoStart` | `boolean` | `true` | شروع زنجیره پس از ساخته‌شدن نمونه |
| `prop_progressStepperColorInit` | `string` | `black` | رنگ وضعیت در انتظار |
| `prop_progressStepperColorProgress` | `string` | `black` | رنگ وضعیت در حال اجرا |
| `prop_progressStepperColorFailed` | `string` | `red` | رنگ وضعیت ناموفق |
| `prop_progressStepperColorSuccess` | `string` | `green` | رنگ وضعیت موفق |
| `prop_progressStepperClass` | `string[]` | `[]` | کلاس‌های اضافی ریشه |
| `prop_progressStepperStyles` | `Record<string, string>` | `{}` | استایل‌های اضافی ریشه |

برای پیش‌نمایش ایستا می‌توان `ProgressStepperStep.status` را روی یکی از مقدارهای `init`، `progress`، `failed` یا `success` گذاشت. مرحله‌ای که از ابتدا `success` باشد هنگام اجرای زنجیره رد می‌شود.

با `prop_progressStepperDirection: "vertical"` مراحل در یک ستون قرار می‌گیرند؛ در هر scope نشانگر و متن‌ها وسط‌چین‌اند و خط اتصال عمودی بین مراحل دیده می‌شود. مثال `progress_stepper_vertical` همین چیدمان را نشان می‌دهد.

## متدها و callbackها

متدهای نمونه:

| متد | کاربرد |
|---|---|
| `start()` | شروع زنجیره؛ Promise شامل نتیجه، مراحل ناموفق و پارامترهای نهایی برمی‌گرداند |
| `stop()` | پس از پاسخ درخواست جاری، از ادامهٔ زنجیره جلوگیری می‌کند |
| `reset()` | وضعیت‌های نمایشی و شمارندهٔ تلاش را بدون ارسال درخواست بازنشانی می‌کند |
| `setParam(name, value)` | پارامترهای درخواست را به‌روزرسانی می‌کند |
| `getStepStatus(indexOrName)` | وضعیت مرحله را با شمارهٔ یک‌مبنا یا نام آن می‌خواند |
| `dispose()` | scope کامپوننت را آزاد و پاسخ‌های بعدی را بی‌اثر می‌کند |

callbackها به‌عنوان آرگومان دوم factory تنظیم می‌شوند:

| Callback | زمان اجرا | داده |
|---|---|---|
| `START` | آغاز یک نوبت اجرا | `COUNT` |
| `STEP_START` | پیش از هر تلاش ارسال درخواست | `STEP`، `INDEX` یک‌مبنا و `ATTEMPT` |
| `STEP_SUCCESS` | برقرارشدن شرط پاسخ | `STEP`، `INDEX`، `ATTEMPT` و `RESPONSE` |
| `STEP_FAILURE` | شکست آخرین تلاش | `STEP`، `INDEX`، `ATTEMPTS`، `RESPONSE` و `ERROR` |
| `COMPLETE` | موفقیت زنجیره یا توقف آن پس از شکست | `STATUS`، `FAILED_STEPS` و `PARAMS` |

## لینک‌های مرتبط

این بخش مسیرهای قابل استفاده برای مطالعهٔ مستندات و دریافت metadata یا source نسخهٔ منتشرشده را نگه می‌دارد.

### مستندات مصرف‌کننده

- [راهنمای lazy framework](../../../README.md#lazy-loading) — بارگذاری component و metadata مسیر.
- [فهرست کامپوننت‌ها](../../README.md) — پیدا کردن راهنماهای مرتبط.
- [راهنمای component discovery برای MCP](../../../../mcp/component-discovery.md) — قرارداد manifest و discovery.

### منابع MCP

- سند همین component: `component-manager://consumer-docs/consumer.components.fetch.steppers.progress-stepper`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentProgressStepper/props` |
| `methods` | `component-manager://source/components/componentProgressStepper/methods` |
| `schemas` | `component-manager://source/components/componentProgressStepper/schemas` |
| `main` | `component-manager://source/components/componentProgressStepper/main` |
| `definition` | `component-manager://source/components/componentProgressStepper/definition` |
