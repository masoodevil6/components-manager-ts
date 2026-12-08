# گام‌شمار (`componentStepper`)

`componentStepper` یک نمایشگر عمودی مراحل برای فرم‌های چندمرحله‌ای و فرایندهای گام‌به‌گام است. مرحلهٔ جاری، مراحل تکمیل‌شده، مراحل در انتظار و خطای اعتبارسنجی را با شماره، خط اتصال، عنوان و بدنهٔ اختیاری نشان می‌دهد.

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| Component ID | `component_stepper` |
| نام | `componentStepper` |
| نسخهٔ تعریف | `v1.0.0` |
| Slug | `stepper` |
| ورودی lazy | `component-manager/lazy/framework` |
| مسیر فعلی در facade | `Framework.UI.Category.UI.Fetch.Stepper` |
| روش بارگذاری | `load()` |

```json
{
  "componentId": "component_stepper",
  "name": "componentStepper",
  "version": "v1.0.0",
  "slug": "stepper",
  "consumerEntryPoint": "component-manager/lazy/framework",
  "consumerAccessPath": "Framework.UI.Category.UI.Fetch.Stepper",
  "loadMethod": "load",
  "methods": ["CHANGE", "CLICK"]
}
```

## دسته‌بندی

`Fetch Components → Steppers`

شناسه‌های دسته‌بندی به‌ترتیب: `fetch → steppers`.

## استفادهٔ پایه با lazy loading

CSS را یک بار در ورودی برنامه وارد کنید. `load()` کد کامپوننت را هنگام نیاز بارگذاری می‌کند و نمونه را برمی‌گرداند:

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const component = await Framework.UI.Category.UI.Fetch.Stepper.load({
  prop_stepperCurrent: 2,
  prop_stepperSteps: [
    {name: "account", title: "Account", description: "Create your account"},
    {name: "profile", title: "Profile", description: "Complete your profile"},
    {name: "review", title: "Review", description: "Confirm the information"}
  ]
});

document.querySelector<HTMLElement>("#app")!.append(component.getElement());
```

برای ساخت چند نمونه، factory را یک بار بارگذاری کنید و چند بار فراخوانی کنید:

```ts
const createStepper = await Framework.UI.Category.UI.Fetch.Stepper.load();
const first = createStepper({prop_stepperCurrent: 1, prop_stepperSteps: steps});
const second = createStepper({prop_stepperCurrent: 3, prop_stepperSteps: steps});

document.querySelector<HTMLElement>("#app")!.append(
  first.getElement(),
  second.getElement()
);
```

## HELPER METHODS

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| `goTo(index)` | رفتن به مرحله | شمارهٔ یک‌مبنای مرحله را تنظیم می‌کند و در صورت تغییر، `CHANGE` را اجرا می‌کند. | `index: number` | `number`؛ شمارهٔ نهایی مرحله |
| `next()` | مرحلهٔ بعد | یک مرحله جلو می‌رود و در صورت تغییر `CHANGE` را اجرا می‌کند. | — | `number`؛ شمارهٔ نهایی |
| `previous()` | مرحلهٔ قبل | یک مرحله عقب می‌رود و در صورت تغییر `CHANGE` را اجرا می‌کند. | — | `number`؛ شمارهٔ نهایی |
| `reset()` | بازنشانی | به مرحلهٔ اول برمی‌گردد. | — | `number`؛ همیشه `1` |
| `setParam(name, value)` | تنظیم پارامتر | یک مقدار در `prop_stepperParams` ثبت می‌کند تا توابع `condition` مراحل از آن استفاده کنند. | `name: string`, `value: unknown` | `Record<string, unknown>`؛ پارامترهای به‌روزشده |
| `getStepStatus(index)` | وضعیت مرحله | وضعیت محاسبه‌شدهٔ مرحله را برمی‌گرداند. | `index: number` (یک‌مبنا) | `pending \| active \| completed \| error \| null` |

```ts
const stepper = await Framework.UI.Category.UI.Fetch.Stepper.load({
  prop_stepperSteps: steps,
  prop_stepperCurrent: 1
});

stepper.setParam("emailVerified", true);
stepper.next();
console.log(stepper.getStepStatus(2));
```

## EVENTS

callbackها با امضای `(event, dataArgs, componentArgs)` اجرا می‌شوند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| `CHANGE` | تغییر مرحله | هنگام تغییر مرحلهٔ جاری با `goTo`، `next`، `previous`، `reset` یا کلیک روی مرحلهٔ قابل کلیک اجرا می‌شود. | `dataArgs.STEP`، `dataArgs.INDEX`، `dataArgs.PREVIOUS`، `componentArgs.CURRENT` | `void` |
| `CLICK` | کلیک مرحله | هنگام کلیک روی عنوان یا دایرهٔ مرحلهٔ قابل انتخاب اجرا می‌شود. | `dataArgs.STEP`، `dataArgs.INDEX`، `componentArgs.CURRENT` | `void` |

```ts
const stepper = await Framework.UI.Category.UI.Fetch.Stepper.load(
  {
    prop_stepperSteps: steps,
    prop_stepperCurrent: 1,
    prop_stepperClickable: true
  },
  {
    CHANGE: (event, dataArgs, componentArgs) => {
      console.log(dataArgs.INDEX, dataArgs.PREVIOUS, componentArgs.CURRENT);
    },
    CLICK: (event, dataArgs) => {
      console.log("clicked", dataArgs.STEP?.name);
    }
  }
);
```

## Propها

### مراحل و وضعیت

| Prop | نوع مصرف‌کننده | پیش‌فرض | کاربرد و رفتار واقعی |
|---|---|---:|---|
| `prop_stepperSteps` | `StepperStep[]` | `[]` | فهرست مراحل؛ هر مرحله `name` و `title` دارد و می‌تواند `description`، `body`، `message`، `error`، `status` و `condition` داشته باشد. |
| `prop_stepperCurrent` | `number` | `1` | شمارهٔ یک‌مبنای مرحلهٔ جاری. مقدار خارج از بازه به بازهٔ معتبر محدود می‌شود. |
| `prop_stepperParams` | `Record<string, unknown>` | `{}` | پارامترهایی که به `condition(params)` هر مرحله داده می‌شود. |
| `prop_stepperClickable` | `boolean \| "completed"` | `"completed"` | در حالت پیش‌فرض، با کلیک روی عنوان یا دایرهٔ مراحل تکمیل‌شدهٔ قبل از مرحلهٔ جاری می‌توان به آن‌ها برگشت. با `true` همهٔ مراحل قابل انتخاب‌اند و با `false` کلیک غیرفعال است. |
| `prop_stepperShowBody` | `boolean` | `true` | بدنهٔ مراحل جاری، تکمیل‌شده و دارای خطا را نمایش می‌دهد؛ محتوای مرحلهٔ خطادار برای اصلاح داده در دسترس می‌ماند. |

### ظاهر

| Prop | نوع مصرف‌کننده | پیش‌فرض | کاربرد و رفتار واقعی |
|---|---|---:|---|
| `prop_stepperSize` | `Sizes` | `M` | اندازهٔ دایره، فاصله‌ها، ضخامت خط و اندازهٔ قلم. |
| `prop_stepperSelectedBackground` | `string` | `primary/1` | رنگ دایره و خط مراحل جاری و تکمیل‌شده. |
| `prop_stepperUnselectedBackground` | `string` | `shan/2` | رنگ دایره و خط مراحل در انتظار. |
| `prop_stepperSelectedColor` | `string` | `shan/1` | رنگ عدد و علامت تیک داخل دایرهٔ مراحل جاری و تکمیل‌شده. |
| `prop_stepperUnselectedColor` | `string` | `primary/1` | رنگ شماره و توضیح مراحل در انتظار. |
| `prop_stepperErrorBackground` | `string` | `error/1` | رنگ دایره و عنوان مرحلهٔ خطادار. |
| `prop_stepperClass` | `string[]` | `[]` | کلاس‌های اضافی روی ریشه. |
| `prop_stepperStyles` | `Record<string, string>` | `{}` | استایل‌های درون‌خطی روی ریشه. |

### Props مشترک ساختار

`selector`، `append`، `classList`، `styles`، `prop_show`، `prop_structureClass` و `prop_structureStyles` از لایهٔ ساختار به ارث می‌رسند.

## TypeScript و مسیر دسته‌بندی

نوع `StepperStep` از declaration همان entry عمومی قابل استفاده است:

```ts
import type {StepperStep} from "component-manager/lazy/framework";

const steps: StepperStep[] = [
  {name: "account", title: "Account"},
  {name: "review", title: "Review"}
];
```

`slug` پایدار discovery است. مسیر دسته‌بندی در facade برای دسترسی فعلی به کار می‌رود و ممکن است alias داشته باشد.

## مثال‌های ثبت‌شده برای گام‌شمار

### پیش‌فرض (`stepper_default`)

سه مرحله با مرحلهٔ دوم فعال.

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountDefault() {
  const component = await Framework.UI.Category.UI.Fetch.Stepper.load({
    prop_stepperCurrent: 2,
    prop_stepperSteps: [
      {name: "account", title: "Account", description: "Create your account"},
      {name: "profile", title: "Profile", description: "Complete your profile"},
      {name: "review", title: "Review", description: "Confirm the information"}
    ]
  });
  document.querySelector<HTMLElement>("#app")!.append(component.getElement());
}

void mountDefault();
```

### قابل کلیک (`stepper_clickable`)

کلیک روی سربرگ هر مرحله آن را جاری می‌کند.

```ts
const component = await Framework.UI.Category.UI.Fetch.Stepper.load({
  prop_stepperCurrent: 1,
  prop_stepperClickable: true,
  prop_stepperSteps: steps
}, {
  CLICK: (event, dataArgs) => console.log(dataArgs.INDEX)
});
```

### همراه با بدنه (`stepper_with_body`)

مراحل جاری و تکمیل‌شده محتوای سفارشی نشان می‌دهند.

```ts
const component = await Framework.UI.Category.UI.Fetch.Stepper.load({
  prop_stepperCurrent: 2,
  prop_stepperSteps: [
    {name: "account", title: "Account", body: "Email and password are ready."},
    {name: "profile", title: "Profile", body: "Add your display name and avatar."},
    {name: "review", title: "Review"}
  ]
});
```

### همراه با خطا (`stepper_with_error`)

اولین مرحلهٔ در انتظار که `error` دارد، پیام خطا نشان می‌دهد.

پیام پس از عنوان مرحله و پیش از بدنه، با `componentMessages` نمایش داده می‌شود؛ `error` از نوع `ERROR` و `message` مرحلهٔ فعال از نوع `WARNING` است.

```ts
const component = await Framework.UI.Category.UI.Fetch.Stepper.load({
  prop_stepperCurrent: 1,
  prop_stepperSteps: [
    {name: "account", title: "Account"},
    {name: "profile", title: "Profile", error: "Display name is required."},
    {name: "review", title: "Review"}
  ]
});
```

### واکنش‌گرا (`stepper_reactive`)

مرحلهٔ جاری با یک Observable کنترل می‌شود.

```ts
const current = new CoreObservable.App(1);
const component = await Framework.UI.Category.UI.Fetch.Stepper.load({
  prop_stepperCurrent: current,
  prop_stepperSteps: steps
});
current.set(2);
```

### رنگ‌های سفارشی (`stepper_custom_colors`)

```ts
const component = await Framework.UI.Category.UI.Fetch.Stepper.load({
  prop_stepperCurrent: 2,
  prop_stepperSteps: steps,
  prop_stepperSelectedBackground: "var(--successColor1)",
  prop_stepperUnselectedBackground: "var(--shanColor1)"
});
```

## محدودیت‌ها و نکته‌های runtime

- `prop_stepperSteps` در زمان رندر خوانده می‌شود؛ برای تغییر پویا از Observable یا `set` استفاده کنید.
- `condition` فقط برای تعیین وضعیت استفاده می‌شود و بدنه را به‌تنهایی فعال نمی‌کند؛ نمایش بدنه به وضعیت `active`، `completed` یا `error` وابسته است.
- بدنهٔ هر مرحله می‌تواند متن، `HTMLElement`، `CoreReactive.App` یا نمونهٔ کامپوننت باشد.

## لینک‌های مرتبط

این بخش مسیرهای قابل استفاده برای مطالعهٔ مستندات و دریافت metadata یا source نسخهٔ منتشرشده را نگه می‌دارد.

### مستندات مصرف‌کننده

- [راهنمای lazy framework](../../../README.md#lazy-loading) — بارگذاری component و metadata مسیر.
- [فهرست کامپوننت‌ها](../../README.md) — پیدا کردن راهنماهای مرتبط.
- [راهنمای component discovery برای MCP](../../../../mcp/component-discovery.md) — قرارداد manifest و discovery.

### منابع MCP

- سند همین component: `component-manager://consumer-docs/consumer.components.fetch.steppers.stepper`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentStepper/props` |
| `methods` | `component-manager://source/components/componentStepper/methods` |
| `schemas` | `component-manager://source/components/componentStepper/schemas` |
| `main` | `component-manager://source/components/componentStepper/main` |
| `definition` | `component-manager://source/components/componentStepper/definition` |
