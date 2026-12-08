# مستند ایجاد کامپوننت `componentStepper`

این مستند نقشهٔ ساخت کامپوننت `componentStepper` را بر اساس ساختار قدیمی `ComponentStepper` در `last/Older/components.js` و راهنمای `docs/develop/guides/component-create.md` ثبت می‌کند. کامپوننت در دستهٔ `Fetch Components → Steppers` قرار می‌گیرد.

## تحلیل ساختار قدیمی

نسخهٔ قدیمی یک گام‌شمار عمودی بود که هر مرحله را با شماره، عنوان، خط اتصال، بدنه و پیام نشان می‌داد. Props قدیمی عبارت بودند از:

| Prop قدیمی | نقش |
|---|---|
| `prop_size` | اندازهٔ دایره، ارتفاع و اندازهٔ قلم |
| `prop_steps` | آرایهٔ مراحل شامل `name`, `title`, `msg`, `error`, `condition`, `body` |
| `prop_params` | پارامترهایی که به `condition` هر مرحله داده می‌شد |
| `prop_body` | بدنهٔ جایگزین برای مراحل بر اساس `name` |
| `prop_unSelectedBackground` | رنگ مراحل انتخاب‌نشده |
| `prop_selectedBackground` | رنگ مراحل انتخاب‌شده |

رفتار قدیمی:

- مرحله‌ای که `condition(params)` آن `true` بود، فعال می‌شد؛ دایره و خط آن رنگ انتخاب‌شده می‌گرفت، شماره به تیک تبدیل می‌شد و بدنه‌اش نمایش داده می‌شد.
- اولین مرحلهٔ غیرفعالی که `error` داشت، پیام خطا نشان می‌داد.
- مرحلهٔ فعال می‌توانست `msg` را به‌صورت هشدار نمایش دهد.
- متدهای کمکی `fn_setParamValue` و `fn_deleteStepHistory` برای به‌روزرسانی پارامترها و تاریخچه وجود داشتند.

## معماری نسخهٔ جدید

ساختار فایل‌ها مطابق راهنمای ساخت کامپوننت:

```
src/framework/module_ui/module_components/lists/componentStepper/
├── Definition.ts
├── Props.ts
├── Schemas.ts
├── Methods.ts
├── Step.ts
├── ComponentStepperBase.ts
├── ComponentStepper.ts
├── runtime.ts
├── index.ts
└── examples/
    └── index.ts
```

لایه‌ها:

- `Definition.ts` فقط شناسنامه است: `component_stepper`، `componentStepper`، `v1.0.0`.
- `Props.ts` قرارداد عمومی و نوع `StepperStep` را تعریف می‌کند.
- `Schemas.ts` بخش‌های قابل شناسایی DOM را تعریف می‌کند.
- `Methods.ts` رویدادهای `CHANGE` و `CLICK` را تعریف می‌کند.
- `Step.ts` گردش‌کار داخلی کلیک و تغییر مرحله را می‌سازد.
- `ComponentStepperBase.ts` اتصال Props، Schemas، Methods و Step را انجام می‌دهد.
- `ComponentStepper.ts` وضعیت مراحل، رنگ‌ها، بدنه، پیام و تعامل را رندر می‌کند.

## قرارداد Props

| Prop | نوع | پیش‌فرض | رفتار |
|---|---|---|---|
| `prop_stepperSteps` | `StepperStep[]` | `[]` | فهرست مراحل |
| `prop_stepperCurrent` | `number` | `1` | شمارهٔ یک‌مبنای مرحلهٔ جاری |
| `prop_stepperParams` | `Record<string, unknown>` | `{}` | پارامترهای توابع `condition` |
| `prop_stepperSize` | `Sizes` | `M` | اندازهٔ دایره، فاصله و قلم |
| `prop_stepperClickable` | `boolean` | `false` | کلیک روی سربرگ مرحله |
| `prop_stepperShowBody` | `boolean` | `true` | نمایش بدنهٔ مراحل جاری و تکمیل‌شده |
| `prop_stepperSelectedBackground` | `string` | `primary/1` | رنگ مراحل جاری و تکمیل‌شده |
| `prop_stepperUnselectedBackground` | `string` | `shan/2` | رنگ مراحل در انتظار |
| `prop_stepperSelectedColor` | `string` | `shan/1` | رنگ متن دایرهٔ فعال |
| `prop_stepperUnselectedColor` | `string` | `primary/1` | رنگ متن مراحل در انتظار |
| `prop_stepperErrorBackground` | `string` | `error/1` | رنگ مرحلهٔ خطادار |
| `prop_stepperClass` | `string[]` | `[]` | کلاس ریشه |
| `prop_stepperStyles` | `Record<string, string>` | `{}` | استایل ریشه |

نوع `StepperStep`:

```ts
interface StepperStep {
  name: string;
  title: string;
  description?: string | null;
  body?: unknown;
  message?: string | null;
  error?: string | null;
  status?: StepperStepStatus | null;
  condition?: ((params: Record<string, unknown>) => boolean) | null;
}
```

## وضعیت مراحل

وضعیت هر مرحله به این ترتیب تعیین می‌شود:

1. اگر `status` صریح روی مرحله تنظیم شده باشد، همان استفاده می‌شود.
2. اگر `condition` وجود داشته باشد، نتیجهٔ آن `completed` یا `pending` را تعیین می‌کند.
3. در غیر این صورت مرحلهٔ قبل از `prop_stepperCurrent` تکمیل‌شده، خودِ آن جاری و بعد از آن در انتظار است.
4. اولین مرحلهٔ در انتظار که `error` دارد، وضعیت `error` می‌گیرد.

## Schemas

بخش‌های DOM با نام‌های پایدار زیر رندر می‌شوند:

`part-stepper-root`، `part-stepper-list`، `part-stepper-item`، `part-stepper-rail`، `part-stepper-number`، `part-stepper-connector`، `part-stepper-content`، `part-stepper-header`، `part-stepper-title`، `part-stepper-description`، `part-stepper-body`، `part-stepper-message`.

هر آیتم مرحله دارای `data-step-name` و `data-step-status` است تا مصرف‌کننده بتواند مرحله را هدف بگیرد.

## Methods و Helperها

رویدادها:

| Method | Runtime name | Args |
|---|---|---|
| `CHANGE` | `fn_onChangeStepper` | `CURRENT`، `STEP`، `INDEX`، `PREVIOUS` |
| `CLICK` | `fn_onClickStepper` | `CURRENT`، `STEP`، `INDEX` |

متدهای کمکی نمونه:

| متد | رفتار |
|---|---|
| `goTo(index)` | رفتن به شمارهٔ یک‌مبنای مشخص |
| `next()` | مرحلهٔ بعدی |
| `previous()` | مرحلهٔ قبلی |
| `reset()` | بازگشت به مرحلهٔ اول |
| `setParam(name, value)` | به‌روزرسانی `prop_stepperParams` |
| `getStepStatus(index)` | وضعیت محاسبه‌شدهٔ مرحله |

## ثبت در Category

دستهٔ جدید:

```
src/framework/module_ui/module_categories/lists/ui/fetch/steppers/
├── Definition.ts
└── index.ts
```

شناسهٔ دسته `steppers` است و به `children` دستهٔ `fetch` اضافه می‌شود. `RegistryLoader` نیز برای بارگذاری تنبل همین شاخه به‌روزرسانی می‌شود.

## مثال‌ها

`Examples` شامل این موارد است:

- `stepper_default`: سه مرحله با مرحلهٔ دوم فعال
- `stepper_clickable`: انتخاب مرحله با کلیک
- `stepper_with_body`: بدنهٔ سفارشی برای مراحل
- `stepper_with_error`: خطای اعتبارسنجی روی مرحلهٔ بعدی
- `stepper_reactive`: مرحلهٔ جاری مبتنی بر Observable
- `stepper_custom_colors`: رنگ‌های سفارشی

## بررسی نهایی

پس از پیاده‌سازی باید این موارد اجرا شوند:

- `node scripts/generate-lazy-components.mjs`
- `npm run build`
- `npm run check:lazy-manifest`
- `npm run check:mcp-consumer-docs`
- `npm run check:consumer-related-links`
- تست‌های مربوط به رجیستری و lazy facade
