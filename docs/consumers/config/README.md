# Config برای مصرف‌کننده

`Consumer` تنظیمات موردنیاز برنامه را از مسیر `app.config` در دسترس می‌گذارد. برای این API لازم نیست ورودی eager فریم‌ورک را وارد برنامه کنید.

```ts
import {Consumer} from "component-manager/consumer";

const app = Consumer.create({id: "storefront"});
```

## تنظیمات استاندارد

تنظیمات فعلی در `app.config.Settings` شامل جهت، زبان، اندازهٔ پایه و نام فونت است. این تنظیمات استاندارد برای کل صفحه و همهٔ entry pointهای فریم‌ورک مشترک‌اند؛ اگر هر برنامه مقدار مستقل می‌خواهد، از state اختصاصی استفاده کنید. برای مشاهدهٔ تغییرات می‌توانید از `subscribe` استفاده کنید؛ تابع بازگشتی اشتراک را هر زمان لازم بود فراخوانی کنید.

```ts
const stopWatchingSize = app.config.Settings.SizeName.subscribe((size) => {
  document.documentElement.dataset.size = size;
});

app.config.Settings.SizeName.set(app.config.Sizes.L);
app.config.Settings.FontName.set("IRANSans");
app.config.Settings.DirectionRtl.set(true);

stopWatchingSize();
```

`app.config.Sizes` فهرست اندازه‌های استاندارد فریم‌ورک را می‌دهد: `DEFAULT`, `XS`, `S`, `M`, `L`, `XL` و `XXL`. مقدار آغازین اندازه `M` است.

`Settings.Language` فقط خواندنی است. برای تغییر زبان از API زبان استفاده کنید؛ همین مسیر مقدار زبان و جهت متن را با هم به‌روز می‌کند:

```ts
app.language.setLocale(app.language.Locale.FA_IR);
console.log(app.config.Settings.Language.get().code); // "Fa"
console.log(app.config.Settings.DirectionRtl.get());   // true
```

اگر جهت را مستقیماً با `Settings.DirectionRtl.set(...)` تغییر دهید، تغییر locale بعدی جهت را دوباره مطابق تعریف همان زبان تنظیم می‌کند.

## تنظیمات اختصاصی برنامه

برای stateهای پیکربندی مخصوص برنامه، `app.config.state` یک نام‌فضای مستقل با پیشوند شناسهٔ برنامه می‌سازد. برنامه‌های مصرف‌کننده تنظیمات هم‌نام یکدیگر را بازنویسی نمی‌کنند.

```ts
const compactMode = app.config.state({
  name: "compactMode",
  default: false
});

compactMode.set(true);
console.log(compactMode.get()); // true

const stopWatchingCompactMode = compactMode.subscribe((enabled) => {
  console.log("Compact mode:", enabled);
});
```

stateهای اختصاصی با شناسهٔ برنامه نام‌گذاری می‌شوند؛ استفادهٔ دوباره از همان شناسه در همان صفحه همان state را پیدا می‌کند. برای تنظیم locale از state سفارشی یا نوشتن مستقیم روی `Settings.Language` استفاده نکنید؛ `app.language.setLocale` مسیر رسمی آن است.

## چرخهٔ عمر

`app.dispose()` اشتراک‌های ساخته‌شده از طریق `app.config` را آزاد می‌کند. هر API تنظیمات پس از dispose خطای «application has been disposed» می‌دهد. stateها در runtime مشترک صفحه باقی می‌مانند و با شناسهٔ برنامه قابل بازیابی‌اند.
