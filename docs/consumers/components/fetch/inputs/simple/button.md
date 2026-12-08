# Button (`componentButton`)

دکمهٔ پایه برای اجرای callback در برنامهٔ مصرف‌کننده. نمونه‌های این راهنما از lazy framework استفاده می‌کنند؛ یعنی برنامه فقط facade سبک را در شروع وارد می‌کند و کد Button هنگام فراخوانی `load()` بارگذاری می‌شود.

## خلاصهٔ مصرف‌کننده

JSON زیر خلاصهٔ این راهنما برای جست‌وجو است، نه schema خود manifest. قرارداد رسمی manifest و schema آن در [راهنمای component discovery برای MCP](../../../../../mcp/component-discovery.md) مستند شده است.

| فیلد | مقدار |
|---|---|
| Component ID | `component_button` |
| نام | `componentButton` |
| نسخهٔ تعریف | `v1.0.0` |
| Slug | `button` |
| ورودی lazy | `component-manager/lazy/framework` |
| مسیر فعلی در facade | `Framework.UI.Category.UI.Simples.Button` |
| روش بارگذاری | `load()` |

```json
{
  "componentId": "component_button",
  "name": "componentButton",
  "version": "v1.0.0",
  "slug": "button",
  "consumerEntryPoint": "component-manager/lazy/framework",
  "consumerAccessPath": "Framework.UI.Category.UI.Simples.Button",
  "loadMethod": "load",
  "methods": ["CLICK", "HOVER", "BLUR"]
}
```

## دسته‌بندی

در category registry فعلی، `componentButton` در این مسیر قرار دارد:

**کامپوننت‌های دریافت داده → ورودی‌ها → ساده**  
`fetch → inputs → simple`

مسیر دسترسی فعلی آن در lazy facade برابر `Framework.UI.Category.UI.Simples.Button` است. این مسیر facade با دسته‌بندی registry یکی نیست؛ برای استفاده از API lazy همین مسیر facade را به‌کار ببرید.

## استفادهٔ پایه با lazy loading

CSS را یک بار در ورودی برنامه وارد کنید. سپس leaf مربوط به Button را از lazy facade انتخاب کنید و با `load(config)` نمونه بسازید:

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const saveButton = await Framework.UI.Category.UI.Simples.Button.load({
  prop_btnTitle: "Save"
});
document.querySelector<HTMLElement>("#app")!.append(saveButton.getElement());
```

`load(config)` کد کامپوننت را به‌صورت on-demand بارگذاری می‌کند و پس از آن نمونه را برمی‌گرداند. `getElement()` عنصر قابل‌افزودن به DOM را می‌دهد. `prop_btnTitle` متن قابل‌مشاهده و attribute عنوان دکمه را تنظیم می‌کند. فراخوانی‌های بعدی برای همان component از cache ماژول استفاده می‌کنند.

اگر چند Button می‌سازید، یک‌بار factory را بارگذاری کنید و آن را چند بار فراخوانی کنید:

```ts
const createButton = await Framework.UI.Category.UI.Simples.Button.load();

const saveButton = createButton({prop_btnTitle: "Save"});
const cancelButton = createButton({prop_btnTitle: "Cancel", prop_btnVariant: "secondary"});

document.querySelector<HTMLElement>("#app")!.append(
  saveButton.getElement(),
  cancelButton.getElement()
);
```

فراخوانی بدون آرگومان، factory تایپ‌شده را برمی‌گرداند؛ خود component در همان بارگذاری اول دریافت می‌شود.

قطعه‌کدهای بعدی ادامه همین فایل نمونه هستند و از `Framework` و stylesheet واردشده در مثال پایه استفاده می‌کنند.

## HELPER METHODS

این جدول متدهای اختصاصی‌ای را نشان می‌دهد که مصرف‌کننده مستقیماً روی نمونه فراخوانی می‌کند. متدهای عمومی مشترک مانند `get`, `set`, `getElement`, `getReactiveElement` و `dispose` در اینجا تکرار نمی‌شوند؛ callbackها در بخش EVENTS مستند شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| — | بدون متد کمکی اختصاصی | این کامپوننت متد helper اختصاصی برای فراخوانی مستقیم ندارد. | — | — |

## EVENTS

callbackها با امضای `(event, dataArgs, componentArgs)` اجرا می‌شوند. `dataArgs` دادهٔ رخداد و `componentArgs` مقادیر propهایی است که در تنظیم callback تعریف شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| `CLICK` | کلیک | پس از کلیک کاربر روی عنصر تعاملی کامپوننت فراخوانی می‌شود. | `componentArgs.TITLE (عنوان)`<br>`componentArgs.VARIANT (گونهٔ ظاهری)`<br>`componentArgs.SEMANTIC (مفهوم دکمه)` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `HOVER` | ورود نشانگر | هنگام ورود نشانگر ماوس به عنصر فراخوانی می‌شود. | `componentArgs.TITLE (عنوان)`<br>`componentArgs.VARIANT (گونهٔ ظاهری)`<br>`componentArgs.SEMANTIC (مفهوم دکمه)` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `BLUR` | خروج از تمرکز | هنگامی که ورودی تمرکز را از دست می‌دهد فراخوانی می‌شود. | `componentArgs.TITLE (عنوان)`<br>`componentArgs.VARIANT (گونهٔ ظاهری)`<br>`componentArgs.SEMANTIC (مفهوم دکمه)` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |

## رویدادها

callbackها آرگومان دوم factory هستند. `componentArgs` شامل مقادیر معنایی فعلی دکمه است:

```ts
const saveButton = await Framework.UI.Category.UI.Simples.Button.load(
  {prop_btnTitle: "Save"},
  {
    CLICK: (event, _dataArgs, componentArgs) => {
      console.log("Save clicked", {
        title: componentArgs?.TITLE,
        variant: componentArgs?.VARIANT,
        semantic: componentArgs?.SEMANTIC
      });
    },
    HOVER: () => console.log("Pointer entered"),
    BLUR: () => console.log("Pointer left")
  }
);
```

| Method | زمان اجرا | اطلاعات `componentArgs` |
|---|---|---|
| `CLICK` | کلیک | `TITLE`, `VARIANT`, `SEMANTIC` |
| `HOVER` | ورود pointer | `TITLE`, `VARIANT`, `SEMANTIC` |
| `BLUR` | خروج pointer | `TITLE`, `VARIANT`, `SEMANTIC` |

کلیک در runtime فعلی `preventDefault()` می‌کند؛ پس برای submit بومی مرورگر به `prop_btnType: "submit"` تکیه نکنید. ارسال فرم را از طریق رفتار فرم framework انجام دهید.

## Propها

مقدار `null` یعنی style سفارشی برای آن prop تعیین نشده است.

### محتوا و رفتار

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_btnTitle` | `string` | `""` | متن دکمه و attribute عنوان. |
| `prop_btnType` | `"button" \| "submit"` | `"button"` | نوع HTML؛ نکتهٔ `preventDefault()` بخش رویدادها را ببینید. |
| `prop_btnDisabled` | `boolean` | `false` | غیرفعال‌کردن دکمه. |
| `prop_btnVariant` | `"primary" \| "secondary" \| "ghost" \| "icon"` | `"primary"` | کلاس نمایشی. |
| `prop_btnSemantic` | `"custom" \| "submit" \| "cancel" \| "back"` | `"submit"` | رنگ معنایی؛ این prop نوع HTML را تعیین نمی‌کند. مقدار enum به نام `PRIMARY` نیز به `"submit"` نگاشت می‌شود. |

### کلاس، اندازه و استایل

| Prop | نوع | پیش‌فرض | کاربرد و وضعیت runtime |
|---|---|---:|---|
| `prop_btnClass` | `string[]` | `[]` | کلاس‌های عنصر اصلی button. |
| `prop_btnStyles` | `Record<string, string>` | `{}` | styleهای inline عنصر اصلی؛ برای border سفارشی هم از این prop استفاده کنید. |
| `prop_btnWidth` | `string \| null` | `null` | عرض عنصر اصلی، مثل `"100%"` یا `"12rem"`. |
| `prop_btnHeight` | `string \| null` | `null` | در runtime فعلی برای اندازهٔ آیکون مصرف می‌شود؛ ارتفاع عنصر اصلی را تنظیم نمی‌کند. |
| `prop_btnBorderColor` | `string \| null` | `null` | در تعریف prop هست، اما به style عنصر اصلی متصل نشده؛ از `prop_btnStyles` استفاده کنید. |
| `prop_btnBorderWidth` | `string \| null` | `null` | در تعریف prop هست، اما به style عنصر اصلی متصل نشده؛ از `prop_btnStyles` استفاده کنید. |
| `prop_btnBorderRadius` | `string \| null` | `null` | شعاع عمومی گوشه‌ها؛ در حالت null از اندازهٔ جاری theme می‌آید. |
| `prop_btnBorderRadiusStartTop` | `string \| null` | `null` | override گوشهٔ ابتدای بالا بر اساس جهت نوشتار. |
| `prop_btnBorderRadiusStartBottom` | `string \| null` | `null` | override گوشهٔ ابتدای پایین بر اساس جهت نوشتار. |
| `prop_btnBorderRadiusEndTop` | `string \| null` | `null` | override گوشهٔ انتهای بالا بر اساس جهت نوشتار. |
| `prop_btnBorderRadiusEndBottom` | `string \| null` | `null` | override گوشهٔ انتهای پایین بر اساس جهت نوشتار. |

### رنگ متن و زمینه

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_btnBackgroundColor` | `string \| null` | `null` | زمینهٔ سفارشی در حالت semantic `"custom"`. |
| `prop_btnBackgroundColor_hover` | `string \| null` | `null` | زمینه هنگام hover در حالت custom. |
| `prop_btnTitleColor` | `string \| null` | `null` | رنگ متن سفارشی در حالت semantic `"custom"`. |
| `prop_btnTitleColor_hover` | `string \| null` | `null` | رنگ متن هنگام hover در حالت custom. |
| `prop_btnTitleClass` | `string[]` | `[]` | کلاس‌های بخش عنوان. |
| `prop_btnTitleStyles` | `Record<string, string>` | `{}` | styleهای inline بخش عنوان. |

### آیکون

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_btnIcon` | `IIconDefinition \| null` | `null` | تعریف آیکون framework؛ راهنمای [Lazy Icons](../../../../README.md#lazy-loading) روش بارگذاری را دارد. |
| `prop_btnIconClass` | `string[]` | `[]` | کلاس‌های بخش آیکون. |
| `prop_btnIconStyles` | `Record<string, string>` | `{}` | styleهای inline بخش آیکون. |

## به‌روزرسانی پس از ساخت

نمونهٔ ساخته‌شده از lazy factory نیز از `set` برای تغییر propهای reactive پشتیبانی می‌کند:

```ts
saveButton.set("prop_btnDisabled", true);
saveButton.set("prop_btnTitle", "Saved");
```

## TypeScript و مسیر دسته‌بندی

فراخوانی `load(config)` نوع config، callbackها و نمونهٔ برگشتی را از declarationهای lazy facade می‌گیرد؛ معمولاً نیازی به import کردن typeهای داخلی Button نیست. مقدارهای `prop_btnVariant`، `prop_btnSemantic` و `prop_btnType` در runtime رشته‌اند؛ از مقدارهای جدول propها استفاده کنید.

```ts
const backButton = await Framework.UI.Category.UI.Simples.Button.load({
  prop_btnTitle: "Back",
  prop_btnVariant: "secondary",
  prop_btnSemantic: "back"
});
```

مسیر دسته‌بندی می‌تواند با نسخه‌های بعدی تغییر کند یا در چند دسته ظاهر شود. برای دیدن metadata مسیر انتخاب‌شده از `info` استفاده کنید؛ شناسهٔ discovery پایدارتر، slug یعنی `button` است:

```ts
const buttonEntry = Framework.UI.Category.UI.Simples.Button;
console.log(buttonEntry.info); // slug, componentId, name, version, categoryPath
```

## مثال‌های ثبت‌شده برای Button

نمونه‌های زیر بر اساس مثال‌های `DEFAULT`، `CLICKABLE` و `VARIANTS` خود کامپوننت هستند و هرکدام جداگانه با API عمومی مصرف‌کننده و lazy loading اجرا می‌شوند. هر کد نمونه مستقل است.

### Default (`button_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountDefaultButton() {
  const createButton = await Framework.UI.Category.UI.Simples.Button.load();
  const button = createButton({
    prop_btnTitle: "Click Me",
    prop_btnVariant: "primary"
  });

  document.querySelector<HTMLElement>("#app")!.append(button.getElement());
}

void mountDefaultButton();
```

### Clickable (`button_clickable`)

این مثال آیکون را جداگانه و در زمان نیاز بارگذاری می‌کند و callback کلیک را به factory می‌دهد:

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountClickableButton() {
  const createButton = await Framework.UI.Category.UI.Simples.Button.load();
  const arrowUp = await Framework.Icons.ArrowUp.load();

  const button = createButton(
    {
      prop_btnTitle: "Submit",
      prop_btnVariant: "primary",
      prop_btnClass: ["w-100"],
      prop_btnIcon: arrowUp
    },
    {
      CLICK: (event, dataArgs, componentArgs) => {
        console.log("[ClickableExample] button clicked", event, dataArgs, componentArgs);
      }
    }
  );

  document.querySelector<HTMLElement>("#app")!.append(button.getElement());
}

void mountClickableButton();
```

### Variants (`button_variants`)

این مثال چهار دکمه را کنار هم می‌چیند، همانند نمونهٔ خود کامپوننت:

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountButtonVariants() {
  const createButton = await Framework.UI.Category.UI.Simples.Button.load();
  const buttons = document.createElement("div");
  Object.assign(buttons.style, {
    display: "flex",
    gap: "8px",
    flexWrap: "wrap"
  });

  buttons.append(
    createButton({
      prop_btnTitle: "PRIMARY",
      prop_btnVariant: "primary"
    }).getElement(),
    createButton({
      prop_btnTitle: "SECONDARY",
      prop_btnSemantic: "back"
    }).getElement(),
    createButton({
      prop_btnTitle: "GHOST",
      prop_btnSemantic: "cancel"
    }).getElement(),
    createButton({
      prop_btnTitle: "ICON",
      prop_btnSemantic: "custom"
    }).getElement()
  );

  document.querySelector<HTMLElement>("#app")!.append(buttons);
}

void mountButtonVariants();
```

در مثال ثبت‌شدهٔ `VARIANTS` فقط دکمهٔ اول `prop_btnVariant` را تغییر می‌دهد؛ سه دکمهٔ بعدی `prop_btnSemantic` را برای رنگ معنایی تنظیم می‌کنند. `prop_btnVariant` ظاهر نمایشی و `prop_btnSemantic` رنگ معنایی را کنترل می‌کند.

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

- [راهنمای lazy framework](../../../../README.md#lazy-loading) — بارگذاری component و metadata مسیر.
- [فهرست کامپوننت‌ها](../../../README.md) — پیدا کردن راهنماهای مرتبط.
- [راهنمای component discovery برای MCP](../../../../../mcp/component-discovery.md) — قرارداد manifest و discovery.

### منابع MCP

- سند همین component: `component-manager://consumer-docs/consumer.components.fetch.inputs.simple.button`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentButton/props` |
| `methods` | `component-manager://source/components/componentButton/methods` |
| `schemas` | `component-manager://source/components/componentButton/schemas` |
| `main` | `component-manager://source/components/componentButton/main` |
| `definition` | `component-manager://source/components/componentButton/definition` |
