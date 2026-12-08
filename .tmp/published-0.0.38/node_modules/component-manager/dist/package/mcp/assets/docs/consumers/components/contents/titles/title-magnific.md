# Magnific Title (`componentTitleMagnific`)

یک بنر تزئینی برای نمایش عنوان همراه آیکون است. شکل مورب و نوارهای تزئینی با SVG ساخته می‌شوند و جهت چیدمان به‌صورت پیش‌فرض از تنظیم جهت زبان پروژه پیروی می‌کند.

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| Component ID | `component_title_magnific` |
| نام | `componentTitleMagnific` |
| نسخهٔ تعریف | `v1.0.0` |
| Slug | `title-magnific` |
| ورودی lazy | `component-manager/lazy/framework` |
| مسیر فعلی در facade | `Framework.UI.Category.UI.Contents.Titles.TitleMagnific` |
| روش بارگذاری | `load()` |

```json
{
  "componentId": "component_title_magnific",
  "name": "componentTitleMagnific",
  "version": "v1.0.0",
  "slug": "title-magnific",
  "consumerEntryPoint": "component-manager/lazy/framework",
  "consumerAccessPath": "Framework.UI.Category.UI.Contents.Titles.TitleMagnific",
  "loadMethod": "load",
  "methods": []
}
```

## دسته‌بندی

**Content Components → Titles**  
شناسه‌ها: `contents → titles`.

## استفادهٔ پایه با lazy loading

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountTitle() {
  const [createTitle, siteIcon] = await Promise.all([
    Framework.UI.Category.UI.Contents.Titles.TitleMagnific.load(),
    Framework.Icons.Site.load()
  ]);

  const title = createTitle({
    prop_title: "Lorem Ipsum Dolor",
    prop_icon: siteIcon
  });

  document.querySelector<HTMLElement>("#app")!.append(title.getElement());
}

void mountTitle();
```

`prop_direction` به‌صورت پیش‌فرض `AUTO` است؛ در نتیجه، بخش لوگو در LTR سمت چپ و در RTL سمت راست قرار می‌گیرد. شکل SVG نیز همراه با جای لوگو آینه می‌شود، اما نوشته و خود آیکون وارونه نمی‌شوند.

## Propها

| Prop | نوع مصرف‌کننده | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_title` | `string` | `""` | عنوانی که در بخش روشن بنر با عنصر `<b>` نمایش داده می‌شود. |
| `prop_icon` | تعریف آیکون یا `null` | `null` | آیکون اختیاری داخل بخش لوگو؛ برای مصرف‌کننده آن را با API lazy آیکون دریافت کنید. |
| `prop_direction` | `"auto" \| "ltr" \| "rtl"` | `"auto"` | جهت چیدمان. `auto` از تنظیم سراسری جهت زبان پیروی می‌کند؛ دو مقدار دیگر جهت این نمونه را صریح می‌کنند. |
| `prop_paddingHeight` | اندازهٔ CSS یا اندازهٔ استاندارد پروژه | `20px` | فاصلهٔ عمودی بالا و پایینِ متن عنوان و آیکون از لبه‌های طرح SVG؛ ارتفاع بنر نیز بر اساس بزرگ‌ترِ ارتفاع متن و آیکون به‌علاوهٔ همین فاصله ساخته می‌شود. |
| `prop_svgAngle` | اندازه با واحد درجه | `15deg` | زاویهٔ شکست‌های مورب SVG را کنترل می‌کند؛ مقدار کمتر، برش‌ها را کم‌شیب‌تر می‌کند. |
| `prop_description` | `string` | `""` | متن اختیاری در پنل زیر عنوان؛ پنل فقط وقتی متن داشته باشد نمایش داده می‌شود. |
| `prop_descriptionWidth` | اندازهٔ CSS | `50%` | عرض پنل توضیحات؛ می‌توانید آن را با `Styles.Css_SizeUnit(50, Consts.Units.PERCENT)` تنظیم کنید. |
| `prop_descriptionBackgroundColor` | `string \| null` | `secondary` درجهٔ ۱ | رنگ پنل توضیحات. |
| `prop_descriptionColor` | `string \| null` | `shan` درجهٔ ۱ | رنگ متن پنل توضیحات. |
| `prop_logoBackgroundColor` | `string \| null` | `primary` درجهٔ ۲ | رنگ بخش لوگو و تزئینات SVG. |
| `prop_titleBackgroundColor` | `string \| null` | `shan` درجهٔ ۲ | رنگ پس‌زمینهٔ پنل عنوان. |
| `prop_titleColor` | `string \| null` | `primary` درجهٔ ۱ | رنگ متن عنوان. |
| `prop_iconColor` | `string \| null` | `shan` درجهٔ ۱ | رنگ آیکون لوگو. |
| `prop_iconClass` / `prop_iconStyles` | `string[]` / `Record<string, string>` | `[]` / `{}` | کلاس و استایل سفارشی آیکون. |
| `prop_titleClass` / `prop_titleStyles` | `string[]` / `Record<string, string>` | `[]` / `{}` | کلاس و استایل سفارشی عنوان. |
| `classList` / `styles` | `string[]` / `Record<string, string>` | `[]` / `{}` | کلاس و استایل سفارشی ریشهٔ کامپوننت. |

عنوان و آیکون هر دو در محدودهٔ SVG با همین فاصلهٔ عمودی چیده می‌شوند تا به لبهٔ شکل نچسبند. برای طرح فشرده‌تر یا بازتر، `prop_paddingHeight` را تغییر دهید؛ این کار فاصلهٔ بالا و پایین و ارتفاع بنر را با هم تنظیم می‌کند.

## به‌روزرسانی پس از ساخت

```ts
title.set("prop_title", "Account settings");
title.set("prop_direction", "rtl");
```

## TypeScript و مسیر دسته‌بندی

ورودی lazy، نوع props سازنده را فراهم می‌کند و به import مسیرهای داخلی package نیازی نیست:

```ts
const titleEntry = Framework.UI.Category.UI.Contents.Titles.TitleMagnific;
console.log(titleEntry.info); // slug, componentId, name, version, categoryPath
```

## مثال‌های ثبت‌شده

### Default (`title_magnific_default`)

از جهت تنظیم‌شدهٔ پروژه پیروی می‌کند و آیکون سایت را در پنل لوگو می‌گذارد.

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountDefaultTitle() {
  const [createTitle, icon] = await Promise.all([
    Framework.UI.Category.UI.Contents.Titles.TitleMagnific.load(),
    Framework.Icons.Site.load()
  ]);
  const title = createTitle({
    prop_title: "Lorem Ipsum Dolor",
    prop_icon: icon
  });
  document.querySelector<HTMLElement>("#app")!.append(title.getElement());
}

void mountDefaultTitle();
```

### Explicit RTL (`title_magnific_explicit_rtl`)

جهت این نمونه را RTL می‌کند، حتی اگر جهت کلی برنامه LTR باشد.

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountRtlTitle() {
  const [createTitle, icon] = await Promise.all([
    Framework.UI.Category.UI.Contents.Titles.TitleMagnific.load(),
    Framework.Icons.Site.load()
  ]);
  const title = createTitle({
    prop_title: "عنوان نمونه",
    prop_icon: icon,
    prop_direction: "rtl"
  });
  document.querySelector<HTMLElement>("#app")!.append(title.getElement());
}

void mountRtlTitle();
```

### Custom colors (`title_magnific_custom_colors`)

در این نمونه درجهٔ رنگ پس‌زمینهٔ لوگو و عنوان و رنگ آیکون و متن عنوان صریح تنظیم می‌شوند.

```ts
import {Framework} from "component-manager/lazy/framework";
import {Consts, Styles} from "component-manager/util";
import "component-manager/styles.css";

async function mountCustomColorTitle() {
  const [createTitle, icon] = await Promise.all([
    Framework.UI.Category.UI.Contents.Titles.TitleMagnific.load(),
    Framework.Icons.Site.load()
  ]);
  const title = createTitle({
    prop_title: "Lorem Ipsum Dolor",
    prop_icon: icon,
    prop_logoBackgroundColor: Styles.Css_Color(Consts.ColorMain.PRIMARY, Consts.ColorGrad.GRADE_2),
    prop_titleBackgroundColor: Styles.Css_Color(Consts.ColorMain.SHAN, Consts.ColorGrad.GRADE_2),
    prop_iconColor: Styles.Css_Color(Consts.ColorMain.SHAN, Consts.ColorGrad.GRADE_1),
    prop_titleColor: Styles.Css_Color(Consts.ColorMain.PRIMARY, Consts.ColorGrad.GRADE_1)
  });
  document.querySelector<HTMLElement>("#app")!.append(title.getElement());
}

void mountCustomColorTitle();
```

### Custom SVG angle (`title_magnific_custom_angle`)

این نمونه زاویه را از پیش‌فرض ۱۵ درجه به ۱۰ درجه کاهش می‌دهد؛ در نتیجه شکست‌های مورب SVG کم‌شیب‌تر می‌شوند.

```ts
import {Framework} from "component-manager/lazy/framework";
import {Consts, Styles} from "component-manager/util";
import "component-manager/styles.css";

async function mountCustomAngleTitle() {
  const [createTitle, icon] = await Promise.all([
    Framework.UI.Category.UI.Contents.Titles.TitleMagnific.load(),
    Framework.Icons.Site.load()
  ]);
  const title = createTitle({
    prop_title: "Lorem Ipsum Dolor",
    prop_icon: icon,
    prop_svgAngle: Styles.Css_SizeUnit(10, Consts.Units.DEGREE)
  });
  document.querySelector<HTMLElement>("#app")!.append(title.getElement());
}

void mountCustomAngleTitle();
```

### Description panel (`title_magnific_description`)

این مثال پنل توضیحات را با عرض ۵۰٪ زیر بنر نشان می‌دهد. برش‌ها، سایه و جهت پنل از هندسهٔ SVG عنوان پیروی می‌کنند؛ مقدار توضیحات خالی باشد، پنل پنهان می‌ماند.

```ts
import {Framework} from "component-manager/lazy/framework";
import {Consts, Styles} from "component-manager/util";
import "component-manager/styles.css";

async function mountTitleWithDescription() {
  const [createTitle, icon] = await Promise.all([
    Framework.UI.Category.UI.Contents.Titles.TitleMagnific.load(),
    Framework.Icons.Site.load()
  ]);
  const title = createTitle({
    prop_title: "Lorem Ipsum Dolor",
    prop_icon: icon,
    prop_svgAngle: Styles.Css_SizeUnit(18, Consts.Units.DEGREE),
    prop_description: "A short description displayed in a matching angled panel.",
    prop_descriptionWidth: Styles.Css_SizeUnit(50, Consts.Units.PERCENT),
    prop_descriptionBackgroundColor: Styles.Css_Color(Consts.ColorMain.SECONDARY, Consts.ColorGrad.GRADE_1),
    prop_descriptionColor: Styles.Css_Color(Consts.ColorMain.SHAN, Consts.ColorGrad.GRADE_1)
  });
  document.querySelector<HTMLElement>("#app")!.append(title.getElement());
}

void mountTitleWithDescription();
```

## محدودیت‌ها و نکته‌های runtime

- آیکون اختیاری است و به‌صورت lazy بارگذاری می‌شود؛ تا وقتی `prop_icon` مقدار نگیرد، runtime مربوط به آیکون درخواست نمی‌شود.
- SVG تزئینی درون خود کامپوننت است و برای آن asset یا dependency دیگری لازم نیست.

## HELPER METHODS

این جدول متدهای اختصاصی‌ای را نشان می‌دهد که مصرف‌کننده مستقیماً روی نمونه فراخوانی می‌کند. متدهای عمومی مشترک مانند `get`, `set`, `getElement`, `getReactiveElement` و `dispose` در اینجا تکرار نمی‌شوند؛ callbackها در بخش EVENTS مستند شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| — | بدون متد کمکی اختصاصی | این کامپوننت متد helper اختصاصی برای فراخوانی مستقیم ندارد. | — | — |

## EVENTS

callbackها با امضای `(event, dataArgs, componentArgs)` اجرا می‌شوند. `dataArgs` دادهٔ رخداد و `componentArgs` مقادیر propهایی است که در تنظیم callback تعریف شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| — | بدون رویداد عمومی | این کامپوننت callback عمومی در API مصرف‌کننده ثبت نمی‌کند. | — | — |

## Propهای تکمیلی

این جدول propهای مصرف‌کننده‌ای را فهرست می‌کند که در توضیحات و مثال‌های قبلی این راهنما نیامده‌اند.

| Prop | عنوان | نوع | توضیح |
|---|---|---|---|
| `selector` | سلکتور | string \| null | سلکتور عنصر هدف برای جای‌گذاری کامپوننت |
| `append` | افزودن به عنصر هدف | boolean | اگر فعال باشد، کامپوننت به عنصر هدف اضافه می‌شود؛ در غیر این صورت محتوای عنصر هدف را جایگزین می‌کند. |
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

- سند همین component: `component-manager://consumer-docs/consumer.components.contents.titles.title-magnific`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentTitleMagnific/props` |
| `methods` | `component-manager://source/components/componentTitleMagnific/methods` |
| `schemas` | `component-manager://source/components/componentTitleMagnific/schemas` |
| `main` | `component-manager://source/components/componentTitleMagnific/main` |
| `definition` | `component-manager://source/components/componentTitleMagnific/definition` |
