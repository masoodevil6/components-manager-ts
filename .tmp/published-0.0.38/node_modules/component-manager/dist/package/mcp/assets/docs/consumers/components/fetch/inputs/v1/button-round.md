# Round Button (`componentButtonRound`)

دکمه‌ای عمودی با آیکون درون دایره و عنوان زیر آن است. از API lazy بارگذاری می‌شود و با callback `CLICK` به تعامل کاربر پاسخ می‌دهد.

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| Component ID | `component_button_round` |
| نام | `componentButtonRound` |
| نسخهٔ تعریف | `v1.0.0` |
| Slug | `button-round` |
| ورودی lazy | `component-manager/lazy/framework` |
| مسیر فعلی در facade | `Framework.UI.Category.UI.Fetch.Inputs.V1.ButtonRound` |
| روش بارگذاری | `load()` |

```json
{
  "componentId": "component_button_round",
  "name": "componentButtonRound",
  "version": "v1.0.0",
  "slug": "button-round",
  "consumerEntryPoint": "component-manager/lazy/framework",
  "consumerAccessPath": "Framework.UI.Category.UI.Fetch.Inputs.V1.ButtonRound",
  "loadMethod": "load",
  "methods": ["CLICK"]
}
```

## دسته‌بندی

**Fetch Components → Inputs → V1**  
شناسه‌ها: `fetch → inputs → v1`.

## استفادهٔ پایه با lazy loading

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountRoundButton() {
  const [createButtonRound, fileSettingIcon] = await Promise.all([
    Framework.UI.Category.UI.Fetch.Inputs.V1.ButtonRound.load(),
    Framework.Icons.FileSetting.load()
  ]);

  const button = createButtonRound({
    prop_btnTitle: "Set up",
    prop_btnIcon: fileSettingIcon
  }, {
    CLICK: (_event, _dataArgs, componentArgs) => {
      console.log("Clicked:", componentArgs?.TITLE);
    }
  });

  document.querySelector<HTMLElement>("#app")!.append(button.getElement());
}

void mountRoundButton();
```

دایرهٔ آیکون از `ComponentBorder` ساخته می‌شود و `ComponentIcon` را دربر می‌گیرد. عنوان زیر آن نمایش داده می‌شود. اندازه با تنظیم اندازهٔ پروژه هماهنگ است و شعاع دایره ۱۰۰٪ باقی می‌ماند.

حاشیهٔ دایره در حالت عادی از `primary` درجهٔ ۳ استفاده می‌کند و هنگام hover به `primary` درجهٔ ۱ تغییر می‌کند. رنگ پس‌زمینهٔ دایره همچنان با propهای پس‌زمینه قابل تنظیم است.

عنوان به‌صورت پیش‌فرض `primary` درجهٔ ۳ است و با hover روی دکمه به `primary` درجهٔ ۱ تغییر می‌کند؛ با خروج اشاره‌گر رنگ عادی برمی‌گردد.

## HELPER METHODS

این جدول متدهای اختصاصی‌ای را نشان می‌دهد که مصرف‌کننده مستقیماً روی نمونه فراخوانی می‌کند. متدهای عمومی مشترک مانند `get`, `set`, `getElement`, `getReactiveElement` و `dispose` در اینجا تکرار نمی‌شوند؛ callbackها در بخش EVENTS مستند شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| — | بدون متد کمکی اختصاصی | این کامپوننت متد helper اختصاصی برای فراخوانی مستقیم ندارد. | — | — |

## EVENTS

callbackها با امضای `(event, dataArgs, componentArgs)` اجرا می‌شوند. `dataArgs` دادهٔ رخداد و `componentArgs` مقادیر propهایی است که در تنظیم callback تعریف شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| `CLICK` | کلیک | پس از کلیک کاربر روی عنصر تعاملی کامپوننت فراخوانی می‌شود. | `componentArgs.TITLE (عنوان)`<br>`componentArgs.DISABLED` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |

## رویدادها

| Method | زمان اجرا | مقدار در `componentArgs` |
|---|---|---|
| `CLICK` | کلیک معتبر روی دکمه یا بخش دایره‌ای آیکون | `TITLE` عنوان جاری و `DISABLED` وضعیت غیرفعال را می‌دهد. |

وقتی `prop_btnDisabled` برابر `true` باشد callback اجرا نمی‌شود.

## Propهای پرکاربرد

| Prop | نوع | پیش‌فرض | رفتار |
|---|---|---:|---|
| `prop_btnTitle` | `string` | `""` | عنوان پررنگ زیر دایره. |
| `prop_btnAriaLabel` | `string \| null` | `null` | نام دسترس‌پذیر جایگزین برای حالت عنوان خالی. |
| `prop_btnIcon` | تعریف آیکون یا `null` | `null` | آیکونی که در مرکز دایره قرار می‌گیرد؛ از `Framework.Icons...load()` استفاده کنید. |
| `prop_btnDisabled` | `boolean` | `false` | کلیک ماوس و صفحه‌کلید را غیرفعال می‌کند. |
| `prop_buttonPadding` | مقدار اندازهٔ CSS | `10px` | فاصلهٔ داخلی ظرف دایره‌ای آیکون؛ با utility اندازهٔ مصرف‌کننده یا مقدار واحددار دیگری تنظیمش کنید. |
| `prop_btnIconBackgroundColor` | `string \| null` | رنگ primary در theme | پس‌زمینهٔ دایره. |
| `prop_btnIconBackgroundColor_hover` | `string \| null` | رنگ primary در theme | پس‌زمینهٔ دایره هنگام هاور؛ `null` رنگ عادی را حفظ می‌کند. |
| `prop_btnIconBorderColor` | `string \| null` | `primary` درجهٔ ۳ | رنگ عادی حاشیهٔ دایره. |
| `prop_btnIconBorderColor_hover` | `string \| null` | `primary` درجهٔ ۱ | رنگ حاشیهٔ دایره هنگام هاور؛ `null` رنگ عادی را حفظ می‌کند. |
| `prop_btnIconColor` | `string \| null` | رنگ روشن theme | رنگ اصلی آیکون. |
| `prop_btnTitleColor` | `string \| null` | `primary` درجهٔ ۳ | رنگ عادی عنوان. |
| `prop_btnTitleColor_hover` | `string \| null` | `primary` درجهٔ ۱ | رنگ عنوان هنگام هاور؛ `null` رنگ عادی عنوان را حفظ می‌کند. |
| `prop_btnClass` / `prop_btnStyles` | `string[]` / `Record<string, string>` | `[]` / `{}` | کلاس و استایل ریشهٔ دکمه. |
| `prop_btnIconContainerClass` / `prop_btnIconContainerStyles` | `string[]` / `Record<string, string>` | `[]` / `{}` | کلاس و استایل سفارشی `ComponentBorder` دایره‌ای؛ شعاع ۱۰۰٪ و ابعاد مساوی حفظ می‌شوند. |
| `prop_btnIconClass` / `prop_btnIconStyles` | `string[]` / `Record<string, string>` | `[]` / `{}` | کلاس و استایل آیکون. |
| `prop_btnTitleClass` / `prop_btnTitleStyles` | `string[]` / `Record<string, string>` | `[]` / `{}` | کلاس و استایل عنوان. |

برای تنظیم دستی padding از utility مصرف‌کننده استفاده کنید:

```ts
import {Consts, Styles} from "component-manager/util";

button.set("prop_buttonPadding", Styles.Css_SizeUnit(30, Consts.Units.PEXEL));
```

## به‌روزرسانی پس از ساخت

```ts
button.set("prop_btnTitle", "Open settings");
button.set("prop_btnDisabled", true);
```

## مثال‌های ثبت‌شده

### Default (`button_round_default`)

این نمونه آیکون تنظیمات را با عنوان `Set up` نشان می‌دهد و عنوان را در callback کلیک دریافت می‌کند.

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountDefaultRoundButton() {
  const [createButtonRound, icon] = await Promise.all([
    Framework.UI.Category.UI.Fetch.Inputs.V1.ButtonRound.load(),
    Framework.Icons.FileSetting.load()
  ]);
  const button = createButtonRound({
    prop_btnTitle: "Set up",
    prop_btnIcon: icon
  }, {
    CLICK: (_event, _dataArgs, componentArgs) => console.log("Set up:", componentArgs?.TITLE)
  });
  document.querySelector<HTMLElement>("#app")!.append(button.getElement());
}

void mountDefaultRoundButton();
```

### Disabled (`button_round_disabled`)

ظاهر و چیدمان دکمه حفظ می‌شود اما کنترل قابل فعال‌سازی نیست.

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountDisabledRoundButton() {
  const [createButtonRound, icon] = await Promise.all([
    Framework.UI.Category.UI.Fetch.Inputs.V1.ButtonRound.load(),
    Framework.Icons.FileSetting.load()
  ]);
  const button = createButtonRound({
    prop_btnTitle: "Set up",
    prop_btnIcon: icon,
    prop_btnDisabled: true
  });
  document.querySelector<HTMLElement>("#app")!.append(button.getElement());
}

void mountDisabledRoundButton();
```

### Custom colors (`button_round_custom_colors`)

این نمونه رنگ دایره، آیکون و عنوان را با رنگ‌های theme تنظیم می‌کند.

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountCustomColorRoundButton() {
  const [createButtonRound, icon] = await Promise.all([
    Framework.UI.Category.UI.Fetch.Inputs.V1.ButtonRound.load(),
    Framework.Icons.Site.load()
  ]);
  const button = createButtonRound({
    prop_btnTitle: "Open site",
    prop_btnIcon: icon,
    prop_btnIconBackgroundColor: "var(--secondaryColor1)",
    prop_btnIconBackgroundColor_hover: "var(--secondaryColor3)",
    prop_btnIconBorderColor: "var(--secondaryColor2)",
    prop_btnIconBorderColor_hover: "var(--secondaryColor5)",
    prop_btnIconColor: "var(--shanColor1)",
    prop_btnTitleColor: "var(--secondaryColor5)",
    prop_btnTitleColor_hover: "var(--primaryColor1)"
  });
  document.querySelector<HTMLElement>("#app")!.append(button.getElement());
}

void mountCustomColorRoundButton();
```

### چیدن چند دکمه با `ComponentRecyclerView` (`button_round_recycler_view`)

برای ساخت نوار یا فهرست چند دکمه، هر `ComponentButtonRound` را به `prop_formComponents` بدهید. `ComponentRecyclerView` جهت افقی، فاصله و شکستن ردیف‌ها را مدیریت می‌کند؛ نام فرزندهای workflow نیز برای هر نمونه پایدار تعریف شده است.

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountRoundButtonCollection() {
  const [createButtonRound, createRecyclerView, setupIcon, searchIcon, siteIcon] = await Promise.all([
    Framework.UI.Category.UI.Fetch.Inputs.V1.ButtonRound.load(),
    Framework.UI.Category.UI.Contents.RecyclerView.load(),
    Framework.Icons.FileSetting.load(),
    Framework.Icons.FileSearch.load(),
    Framework.Icons.Site.load()
  ]);

  const buttons = [
    createButtonRound({
      prop_workflowChildName: "setupAction",
      prop_btnTitle: "Set up",
      prop_btnIcon: setupIcon
    }),
    createButtonRound({
      prop_workflowChildName: "searchAction",
      prop_btnTitle: "Search",
      prop_btnIcon: searchIcon
    }),
    createButtonRound({
      prop_workflowChildName: "siteAction",
      prop_btnTitle: "Open site",
      prop_btnIcon: siteIcon
    })
  ];

  const collection = createRecyclerView({
    prop_formDirection: "horizontal",
    prop_formClass: ["flex-wrap", "justify-content-center"],
    prop_formStyles: {
      width: "100%",
      gap: "var(--marginMedium)"
    },
    prop_formComponents: buttons
  });

  document.querySelector<HTMLElement>("#app")!.append(collection.getElement());
}

void mountRoundButtonCollection();
```

## TypeScript و مسیر دسته‌بندی

در `component-manager/lazy/framework` مسیر دسته‌بندی type مربوط به factory و متد `CLICK` را ارائه می‌کند. آیکون را از همان lazy facade بگیرید؛ استفاده از import داخلی package لازم نیست.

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

- سند همین component: `component-manager://consumer-docs/consumer.components.fetch.inputs.v1.button-round`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentButtonRound/props` |
| `methods` | `component-manager://source/components/componentButtonRound/methods` |
| `schemas` | `component-manager://source/components/componentButtonRound/schemas` |
| `main` | `component-manager://source/components/componentButtonRound/main` |
| `definition` | `component-manager://source/components/componentButtonRound/definition` |
