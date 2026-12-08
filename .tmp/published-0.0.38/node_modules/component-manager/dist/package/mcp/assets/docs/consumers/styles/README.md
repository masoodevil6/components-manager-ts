# شخصی‌سازی استایل کتابخانه

مصرف‌کننده می‌تواند ظاهر کتابخانه را در سه سطح تنظیم کند: تغییر tokenهای سراسری CSS، محدودکردن یک theme به بخشی از صفحه، یا تنظیم prop و style یک نمونهٔ کامپوننت. CSS پایهٔ کتابخانه را یک‌بار وارد کنید و فایل override خود را بعد از آن بارگذاری کنید:

```ts
import "component-manager/bootstrap.css"; // اگر برنامه Bootstrap CSS دیگری بارگذاری نکرده است
import "component-manager/styles.css";
import "./theme.css";
```

## محتوای CSS منتشرشده

CSS مصرف‌کننده از دو فایل مستقل تشکیل می‌شود:

| ورودی | محتوا | چه زمانی لازم است؟ |
| --- | --- | --- |
| `component-manager/styles.css` | tokenهای طراحی، فونت پیش‌فرض صفحه و سه قاعدهٔ اختصاصی کتابخانه که در ادامه فهرست شده‌اند. | برای استایل پایهٔ کامپوننت‌های کتابخانه. |
| `component-manager/bootstrap.css` | توزیع کامل Bootstrap `5.3.6`، شامل reboot، grid واکنش‌گرا، فرم‌ها، جدول‌ها، دکمه‌ها، layout و utility classها. | وقتی برنامه از قبل Bootstrap CSS ندارد؛ در غیر این صورت import نکنید تا قواعد Bootstrap دوبار وارد نشوند. |

فایل `styles.css` از `app.css` و `main.css` کتابخانه ساخته می‌شود. تمام tokenها و selectorهای اختصاصی این دو فایل در این راهنما آمده‌اند. `bootstrap.css` فایل جداگانه‌ای است و tokenهای `--bs-*` آن متعلق به Bootstrap هستند، نه tokenهای theme فریم‌ورک.

## Tokenهای طراحی

`component-manager/styles.css` این متغیرهای CSS را روی `:root` تعریف می‌کند. override کردن آن‌ها روی همهٔ کامپوننت‌هایی که از token متناظر استفاده می‌کنند اثر می‌گذارد:

```css
/* theme.css — پس از styles.css کتابخانه بارگذاری شود */
:root {
  --primaryColor1: #17324d;
  --primaryColor2: #315f86;
  --secondaryColor1: #e7a82b;

  --marginMedium: 8px;
  --paddingMedium: 10px;
  --borderRadiusMedium: 12px;

  --fontSelected: "My App Font", sans-serif;
}
```

### رنگ‌ها

نام متغیر رنگ از الگوی `--{family}Color{grade}` پیروی می‌کند. جدول زیر مقدار پیش‌فرض هر token را نشان می‌دهد:

| خانواده | درجه 1 | درجه 2 | درجه 3 | درجه 4 | درجه 5 |
| --- | --- | --- | --- | --- | --- |
| `primary` | `#15244b` | `#334783FF` | `#6c80b6` | `#99aad3` | `#c9d3e4` |
| `secondary` | `#ffab00` | `#ffc348` | `#ffd680` | `#ffebbe` | `#fffdf8` |
| `error` | `#691d21` | `#ab5258` | `#f6b1b7` | `#f8d7da` | `#ffedee` |
| `warning` | `#b4500c` | `#f47920` | `#eca574` | `#ffe4d0` | `#fff1e7` |
| `info` | `#077af1` | `#268efc` | `#66afff` | `#afd2f8` | `#dbecff` |
| `success` | `#06502d` | `#2e9f6b` | `#64c598` | `#ceefe0` | `#e9faf2` |
| `shadow` | `#41414180` | `#79787880` | `#9F9E9E80` | `#CCCCCC80` | `rgb(230 229 229 / 0.5)` |
| `dark` | `rgb(30,30,30)` | `rgb(157,157,157)` | `rgb(183, 183, 183)` | `rgb(218, 218, 218)` | `rgb(230 230 230 / 0.15)` |
| `shan` | `#ffffff` | `#f4f4f4` | `#f1f1f1` | `#e8e8e8` | `#f3f2f2` |

برای نمونه، grade 1 از رنگ اصلی با `var(--primaryColor1)` خوانده می‌شود. همین token را در فایل theme خودتان دوباره تعریف کنید تا مصرف‌کننده‌های آن رنگ مقدار جدید را بگیرند.

### اندازه‌ها

پسوند همهٔ خانواده‌های اندازه یکی از `XSmall`, `Small`, `Medium`, `Large`, `XLarge`, `XXLarge` است. برای نمونه `--marginMedium` یا `--iconSizeLarge`:

| خانوادهٔ token | XSmall | Small | Medium | Large | XLarge | XXLarge |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| `--borderRadius` | `3px` | `5px` | `7px` | `9px` | `11px` | `13px` |
| `--borderWidth` | `1px` | `1px` | `2px` | `3px` | `4px` | `5px` |
| `--margin` | `1px` | `2px` | `3px` | `4px` | `5px` | `6px` |
| `--padding` | `1px` | `2px` | `3px` | `4px` | `5px` | `6px` |
| `--height` | `16px` | `20px` | `24px` | `30px` | `34px` | `38px` |
| `--fontSize` | `8pt` | `9pt` | `10pt` | `12pt` | `14pt` | `16pt` |
| `--iconSize` | `16px` | `20px` | `24px` | `32px` | `46px` | `60px` |

### فونت‌ها

متغیرهای زیر در theme تعریف شده‌اند:

| Token | مقدار آغازین | کاربرد |
| --- | --- | --- |
| `--fontVazir` | `"Vazir"` | گزینهٔ اول فونت پیش‌فرض. |
| `--fontBYekan` | `"B Yekan"` | گزینهٔ جایگزین دوم. |
| `--fontIranianSans` | `"A Iranian Sans"` | گزینهٔ جایگزین سوم. |
| `--fontSelected` | `var(--fontVazir), var(--fontBYekan), var(--fontIranianSans)` | stack فونتی که روی `body` اعمال می‌شود. |

این tokenها فقط نام خانوادهٔ فونت را انتخاب می‌کنند. فایل `fonts.css` موجود در سورس، در ورودی CSS منتشرشده وارد نشده است؛ بنابراین مصرف‌کننده باید فونت‌های دلخواه را خودش بارگذاری کند و در صورت نیاز مقدارهای `--fontVazir`, `--fontBYekan` یا `--fontIranianSans` را با نام‌های بارگذاری‌شده جایگزین کند.

## Selectorهای اختصاصی کتابخانه

علاوه بر tokenها، `styles.css` این قواعد را دارد:

| Selector فعلی | رفتار |
| --- | --- |
| `body` | `font-family: var(--fontSelected)` را اعمال می‌کند. |
| `cursor-pointer` | روی عنصر HTML با نام `cursor-pointer`، `cursor: pointer` می‌گذارد. در CSS فعلی نقطهٔ ابتدای selector وجود ندارد؛ بنابراین این قاعده class با نام `cursor-pointer` را هدف نمی‌گیرد. اگر به class نیاز دارید، در CSS برنامه `.cursor-pointer { cursor: pointer; }` تعریف کنید. |
| `.d-flow-root` | `display: flow-root !important` اعمال می‌کند. |
| `.ms-scroller-hidden::-webkit-scrollbar` | scrollbar مرورگرهای مبتنی بر WebKit را مخفی می‌کند. |

## تغییر tokenهای سراسری

می‌توانید tokenهای جدول‌های بالا را در stylesheet خود override کنید:

| کاربرد | نمونهٔ token |
| --- | --- |
| فاصله و padding | `--marginMedium`, `--paddingLarge` |
| ارتفاع و اندازهٔ آیکون | `--heightMedium`, `--iconSizeLarge` |
| شعاع و ضخامت border | `--borderRadiusSmall`, `--borderWidthMedium` |
| اندازهٔ متن | `--fontSizeLarge` |
| فونت | `--fontSelected` |

مقادیر پیش‌فرض کامل در فایل CSS بسته تعریف شده‌اند. برای پایدارماندن با نسخه‌های بعدی، tokenهای موردنیاز برنامه را override کنید و به selectorها و کلاس‌های داخلی تصادفی کامپوننت‌ها وابسته نشوید.

## محدودکردن theme به یک بخش صفحه

اگر چند بخش صفحه باید ظاهر متفاوت داشته باشند، tokenها را روی عنصر والد همان بخش تعریف کنید. مقدارهای custom property از والد به فرزندان می‌رسند:

```css
[data-app-theme="brand"] {
  --primaryColor1: #17324d;
  --primaryColor2: #315f86;
  --shanColor1: #f7fafc;
  --borderRadiusMedium: 12px;
}
```

```ts
const root = document.querySelector<HTMLElement>("#app")!;
root.dataset.appTheme = "brand";
```

این روش برای tokenهایی که کامپوننت‌ها مصرف می‌کنند مناسب است. اگر برنامه از `app.config.Settings.SizeName` استفاده می‌کند، آن تنظیم اندازهٔ استاندارد فعال را تعیین می‌کند؛ override کردن `--marginMedium` یا `--heightMedium` مقدار CSS آن token را عوض می‌کند. این دو کار مکمل‌اند: Config پسوند اندازهٔ فعال را انتخاب می‌کند و CSS مقدار token را تعریف می‌کند.

## تنظیم ظاهر یک نمونه

برای تغییر یک کامپوننت، ابتدا مستند همان کامپوننت را بررسی کنید و از propهای رنگ و style عمومی آن استفاده کنید. این کار از اثرگذاشتن روی نمونه‌های دیگر جلوگیری می‌کند. برای نمونه، `componentTitleMagnific` propهایی مثل `prop_titleColor`, `prop_logoBackgroundColor` و `prop_titleStyles` دارد:

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountTitle() {
  const [createTitle, siteIcon] = await Promise.all([
    Framework.UI.Category.UI.Contents.Titles.TitleMagnific.load(),
    Framework.Icons.Site.load()
  ]);

  const title = createTitle({
    prop_title: "گزارش فروش",
    prop_icon: siteIcon,
    prop_titleColor: "#17324d",
    prop_titleStyles: {fontWeight: "700"}
  });

  document.querySelector<HTMLElement>("#app")!.append(title.getElement());
}

void mountTitle();
```

هر کامپوننت propهای خودش را دارد؛ نام و اثر دقیق آن‌ها را از راهنمای همان کامپوننت، مثلاً [Title Magnific](../components/contents/titles/title-magnific.md) یا [Button](../components/fetch/inputs/simple/button.md)، بررسی کنید. اگر کامپوننت propهای رنگ یا style لازم را ندارد، tokenهای theme را تغییر دهید یا عنصر والد خودتان را با کلاس اختصاصی استایل دهید.

## استایل عنصرهای ساخته‌شده با ReactiveElement

برای عنصر DOM که خودتان با `ReactiveElement` می‌سازید، مقدار ثابت را در `styles` و مقدار واکنشی را در `stylesBind` قرار دهید. برای نمونهٔ واکنشی که به اندازهٔ فریم‌ورک وابسته است، [راهنمای ReactiveElement و Observable](../reactivity/README.md) الگوی `computed()` و `Observable.Scope` را توضیح می‌دهد.

استایل inline بر selector عادی CSS اولویت دارد. بنابراین برای استایل‌های inline تولیدشده توسط کامپوننت، propهای مستندشده یا CSS tokenها را به کار ببرید؛ selectorهای داخلی را فقط وقتی override کنید که کامپوننت نقطهٔ توسعهٔ عمومی برای آن ظاهر نداشته باشد و تغییر را با نسخه‌های کتابخانه دوباره بررسی کنید.

## راهنماهای مرتبط

- [تنظیمات برنامه](../config/README.md) برای `SizeName`, `FontName`, زبان و جهت.
- [Utilهای فریم‌ورک](../util/README.md) برای تبدیل رنگ، اندازه و style به مقدار CSS.
- [ReactiveElement و Observable](../reactivity/README.md) برای styleهای واکنشی و چرخهٔ عمر آن‌ها.
- [فهرست کامپوننت‌ها](../components/README.md) برای یافتن propهای قابل تنظیم هر کامپوننت.
