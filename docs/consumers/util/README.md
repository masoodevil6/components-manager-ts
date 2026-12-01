# Util برای مصرف‌کننده

ورودی `component-manager/util` ابزارهای عمومی فریم‌ورک را بدون واردکردن ورودی کامل UI در دسترس می‌گذارد:

```ts
import {Consts, OptionsStd, Styles} from "component-manager/util";
```

## ثابت‌ها و محاسبه‌های CSS

از `Consts` برای اندازه‌ها و واحدهای استاندارد و از `Styles` برای تبدیل آن‌ها به مقدار CSS استفاده کنید:

```ts
import {Consts, Styles} from "component-manager/util";

const standardBorderWidth = Styles.Css_BorderWidth(Consts.Sizes.M);
const customBorderWidth = Styles.Css_BorderWidth(2);
const customSpacing = Styles.Css_SizeUnit(12, Consts.Units.PEXEL);

console.log(standardBorderWidth); // var(--borderWidthMedium)
console.log(customBorderWidth);   // 2px
console.log(customSpacing);       // 12px
```

`Consts` شامل اندازه‌ها، واحدها، رنگ‌ها، z-index، کدهای HTTP و ثابت‌های دیگر است. `Styles` توابع عمومی مانند `Css_BorderWidth`, `Css_BorderRadius`, `Css_Margin`, `Css_Padding`, `Css_Height`, `Css_FontSize` و `Css_SizeUnit` را صادر می‌کند.

## استانداردهای style

`OptionsStd` برای خواندن و ساختاردهی مقدارهای استاندارد استایل، از جمله border، margin، padding، اندازهٔ عنصر و متن در دسترس است:

```ts
import {Consts, OptionsStd, Styles} from "component-manager/util";

const border = Styles.Css_BorderWidth(Consts.Sizes.M);
const standardStyleGroups = OptionsStd.Group;

console.log(border);
console.log(standardStyleGroups.Border.Key);
```

برای ساخت editorهایی که به کامپوننت‌های ورودی نیاز دارند، توابع `OptionsStd` امکان تزریق creatorهای کامپوننت را می‌دهند؛ در نتیجه مصرف‌کننده می‌تواند از UI خودش استفاده کند.

## درخواست HTTP با header دلخواه

`Tools.Fetch.Request` یک گزینهٔ `headers` از نوع استاندارد `HeadersInit` می‌پذیرد. می‌توانید آن را در سطح گزینه‌های درخواست بدهید یا داخل `request` قرار دهید. اگر هر دو تعیین شوند، مقدارهای سطح بالای `headers` برای کلیدهای تکراری اولویت دارند:

```ts
import {Tools} from "component-manager/util";

await Tools.Fetch.Request("/api/profile", {
  method: "POST",
  data: {profileId: 17},
  headers: {
    Authorization: `Bearer ${accessToken}`,
    Accept: "application/json"
  },
  contentType: "json"
});
```

این helper بدنه را با `FormData` می‌فرستد؛ `Content-Type` را دستی تنظیم نکنید، چون مرورگر باید boundary multipart را بسازد.

## سایر namespaceها

ورودی util همان namespaceهای اصلی ابزارها را صادر می‌کند: `brands`, `Consts`, `Convertor`, `Dates`, `Excels`, `Files`, `Tools`, `Validators`, `Styles`, `Shapes` و `OptionsStd`. فقط موارد موردنیاز را import کنید تا bundler بخش‌های استفاده‌نشده را حذف کند.

تنظیمات runtime مانند اندازهٔ فعال، فونت و جهت صفحه از `app.config.Settings` در `component-manager/consumer` کنترل می‌شوند؛ `Consts.Sizes` فهرست مقدارهای مجاز را می‌دهد، اما به‌تنهایی مقدار runtime را تغییر نمی‌دهد.
