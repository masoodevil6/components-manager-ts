# Title Bar (`componentTitleBar`)

نوار عنوان در دستهٔ **Content Components → Titles** با هندسهٔ متناسب با ارتفاع. زمینه شامل دو متوازی‌الاضلاع جدا برای آیکون و عنوان و چهار نوار مورب در انتهاست؛ فضای بین شکل‌ها شفاف است. عنوان متن HTML و آیکون یک SVG تو‌در‌تو است. در `rtl` آیکون سمت راست و نوارهای تزئینی سمت چپ هستند و در `ltr` جای آن‌ها قرینه می‌شود؛ متن و آیکون آینه نمی‌شوند.

## هندسهٔ طرح

اندازهٔ برش‌ها و نوارهای تزئینی از ارتفاع نوار محاسبه می‌شود؛ پنل آیکون متناسب با آیکون و حاشیهٔ آن است و پنل عنوان فضای باقی‌مانده را می‌گیرد. زاویهٔ برش‌ها با تغییر عرض ثابت می‌ماند. چهار نوار از سمت عنوان به انتهای طرح به ترتیب شفافیت `1`، `0.8`، `0.6` و `0.4` دارند. در عرض‌های ۶۰۰ پیکسل و کمتر فقط نوار اول نمایش داده می‌شود تا فضای بیشتری برای عنوان باقی بماند. فقط زمینه برای RTL قرینه می‌شود.

## استفاده

```ts
import {TitleBar} from "component-manager/lazy";
import {Definition as HomeIcon} from "component-manager/icons/panelHome";

const title = await TitleBar({
    prop_title: "عنوان",
    prop_icon: HomeIcon,
    prop_dir: "rtl",
    prop_backgroundColor: "#01088f",
    prop_color: "#ffffff",
});
document.body.append(title.getElement());

const englishTitle = await TitleBar({
    prop_title: "Title",
    prop_icon: HomeIcon,
    prop_dir: "ltr",
});
document.body.append(englishTitle.getElement());
```

مسیر lazy در دسته‌بندی نیز در دسترس است:

```ts
import {Framework} from "component-manager/lazy/framework";

const createTitleBar = await Framework.UI.Category.UI.Contents.Titles.TitleBar.load();
const bar = createTitleBar({prop_title: "عنوان", prop_dir: "rtl"});
document.body.append(bar.getElement());
```

## ورودی‌ها

تمام propها مقدار مستقیم یا observable می‌پذیرند. اندازه‌ها رشتهٔ CSS همراه واحد مانند `px`، `rem` یا عبارت‌هایی مانند `clamp(...)` هستند.

| ورودی | نوع | پیش‌فرض | کاربرد |
|---|---|---|---|
| `prop_title` | `string` | `""` | متن عنوان؛ به صورت متن ساده رندر می‌شود. |
| `prop_icon` | `IconDefinition \| null` | `null` | تعریف آیکون؛ با `null` آیکون پنهان می‌شود و هندسهٔ دو پنل حفظ می‌شود. |
| `prop_dir` | `"rtl" \| "ltr" \| null` | `null` | جهت محلی؛ `null` جهت را از والد به ارث می‌برد. |
| `prop_backgroundColor` | `string` | `Css_Color(ColorMain.PRIMARY, ColorGrad.GRADE_1)` | رنگ پنل‌ها و نوارهای مورب؛ پیش‌فرض رنگ primary درجهٔ ۱ تم است. |
| `prop_color` | `string` | `Css_Color(ColorMain.SHAN, ColorGrad.GRADE_1)` | رنگ عنوان؛ پیش‌فرض رنگ shan درجهٔ ۱ تم است. |
| `prop_iconColor` | `string` | `"currentColor"` | رنگ آیکون؛ پیش‌فرض از رنگ عنوان پیروی می‌کند. |
| `prop_height` | `string` | `"60px"` | ارتفاع نوار؛ حداقل به اندازهٔ آیکون به‌علاوهٔ ۲۴ پیکسل است. |
| `prop_iconSize` | `string` | `"36px"` | عرض و ارتفاع آیکون. |
| `prop_fontSize` | `string` | `"24px"` | اندازهٔ عنوان با فونت `Tahoma, sans-serif`. |
| `prop_gap` | `string` | `"16px"` | فاصلهٔ متن از لبهٔ داخلی پنل عنوان. |
| `prop_paddingInline` | `string` | `"20px"` | حاشیهٔ افقی آیکون داخل پنل، علاوه بر فضای برش مورب. |

ورودی‌های پایه مانند `selector`، `append`، `classList`، `styles`، `prop_show`، `prop_structureClass` و `prop_structureStyles` نیز از [Component Structure](../../basic/structure.md) پشتیبانی می‌شوند.

## ارث‌بری جهت و تنظیم ظاهر

```ts
const parent = document.createElement("section");
parent.dir = "rtl";
document.body.append(parent);

const compact = await TitleBar({
    prop_title: "گزارش‌ها",
    prop_icon: HomeIcon,
    prop_backgroundColor: "#126c73",
    prop_iconColor: "#ffe08a",
    prop_height: "64px",
    prop_iconSize: "40px",
    prop_fontSize: "24px",
    prop_gap: "16px",
    prop_paddingInline: "24px",
});
parent.append(compact.getElement());

// تغییرها بدون ساخت دوبارهٔ کامپوننت اعمال می‌شوند.
compact.set("prop_title", "گزارش‌های جدید");
compact.set("prop_dir", "ltr");
compact.set("prop_dir", null); // بازگشت به جهت والد
compact.set("prop_icon", null); // پنهان‌کردن آیکون با حفظ هندسهٔ پنل‌ها
```

در حالت ارث‌بری، تغییر `dir` والد مستقیماً در چیدمان اثر می‌گذارد. تنظیم `prop_dir` فقط جهت همین نوار را تعیین می‌کند. ترتیب عناصر ثابت است و چیدمان با جهت CSS تنظیم می‌شود؛ آیکون به صورت خودکار آینه نمی‌شود.

## ساختار و چرخهٔ عمر

SVG اصلی با `role="heading"`، `aria-level="2"` و `aria-label` واکنشی عنوان در اختیار صفحه‌خوان قرار می‌گیرد. متن و آیکون تزئینی با `aria-hidden="true"` از خوانش تکراری جلوگیری می‌کنند. آیکون باید یک `IconDefinition` باشد؛ نمونهٔ SVG یا نام رشته‌ای آیکون پذیرفته نمی‌شود. عنوان تک‌خطی است و متن بلند داخل فضای پنل عنوان با سه‌نقطه نمایش داده می‌شود؛ متن کامل برای صفحه‌خوان حفظ می‌شود.

مثال‌های `RTL` و `LTR` از مسیرهای منحنی نشان `R` استخراج‌شده از لایهٔ `Shape 2` در PSD استفاده می‌کنند. این نشان فقط آیکون نمونه است؛ `prop_icon` در حالت پیش‌فرض همچنان `null` است.

این کامپوننت callback یا رویداد اختصاصی ندارد. برای حذف آن و آزادسازی اتصال‌های واکنشی از `title.dispose()` استفاده کنید.

## لینک‌های مرتبط

- [فهرست کامپوننت‌ها](../../README.md)
- [آیکون](../../basic/icon.md)
- [Magnific Title](./title-magnific.md)
- [راهنمای lazy framework](../../../README.md#lazy-loading)
- [راهنمای component discovery برای MCP](../../../../mcp/component-discovery.md)

منابع MCP:

- سند این کامپوننت: `component-manager://consumer-docs/consumer.components.contents.titles.title-bar`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentTitleBar/props` |
| `methods` | `component-manager://source/components/componentTitleBar/methods` |
| `schemas` | `component-manager://source/components/componentTitleBar/schemas` |
| `main` | `component-manager://source/components/componentTitleBar/main` |
| `definition` | `component-manager://source/components/componentTitleBar/definition` |
