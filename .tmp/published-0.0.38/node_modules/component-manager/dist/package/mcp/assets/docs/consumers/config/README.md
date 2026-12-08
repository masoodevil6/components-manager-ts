# پیکربندی برنامه برای مصرف‌کننده

تنظیمات مصرف‌کننده از facade برنامه در `app.config` در دسترس است. این راهنما محل تنظیم و خواندن مقدارها، تفاوت تنظیمات مشترک با state اختصاصی برنامه، و رفتار زبان و جهت را توضیح می‌دهد.

## شروع سریع

```ts
import {Consumer} from "component-manager/consumer";

const app = Consumer.create({id: "acme.store"});
const Settings = app.config.Settings;

// زبان را از API زبان تنظیم کنید تا Language و DirectionRtl هماهنگ بمانند.
app.language.setLocale(app.language.Locale.FA_IR);

// اندازهٔ پیش‌فرض سیستم را برای نمونه به Large تغییر دهید.
Settings.SizeName.set(app.config.Sizes.L);

console.log(Settings.Language.get().code); // "Fa"
console.log(Settings.DirectionRtl.get());  // true
console.log(Settings.SizeName.get());      // "Large"
```

برای دسترسی به این API فقط `component-manager/consumer` را وارد کنید؛ لازم نیست ورودی اصلی و eager فریم‌ورک را بارگذاری کنید.

## تنظیمات استاندارد

تنظیمات استاندارد از `app.config.Settings` خوانده و تغییر داده می‌شوند:

| تنظیم | مقدار آغازین | روش تغییر | کاربرد |
| --- | --- | --- | --- |
| `DirectionRtl` | `false` | `set(boolean)` | جهت مورد استفادهٔ اجزای فریم‌ورک |
| `Language` | انگلیسی | فقط با `app.language.setLocale(locale)` | locale فعال؛ خواندنی از Config |
| `SizeName` | `app.config.Sizes.M` (`"Medium"`) | `set(app.config.Sizes.*)` | اندازهٔ پایه برای اجزایی که از اندازه‌های سیستم استفاده می‌کنند |
| `FontName` | `"IRANSans"` | `set(string)` | مقدار نام فونت قابل‌خواندن برای برنامه؛ به‌تنهایی CSS یا فونت را بارگذاری نمی‌کند |

فهرست مقادیر `app.config.Sizes` عبارت است از `DEFAULT`, `XS`, `S`, `M`, `L`, `XL` و `XXL`. برای نمونه:

```ts
Settings.SizeName.set(app.config.Sizes.XL);
const sizeName = Settings.SizeName.get();
```

تنظیمات استاندارد در runtime فریم‌ورک مشترک‌اند؛ تغییر آن‌ها از یک ورودی فریم‌ورک در همان صفحه برای ورودی‌های دیگر هم قابل مشاهده است. اگر چند برنامه به مقدارهای مستقل نیاز دارند، از `app.config.state` استفاده کنید.

### زبان و جهت

`Settings.Language` فقط خواندنی است. زبان را با `app.language.setLocale(...)` تغییر دهید؛ این مسیر مقدار زبان و جهت RTL/LTR را با هم به‌روز می‌کند. localeهای آماده در `app.language.Locale` هستند:

```ts
app.language.setLocale(app.language.Locale.EN_US);
app.language.setLocale(app.language.Locale.FA_IR);

const language = Settings.Language.get();
const isRtl = Settings.DirectionRtl.get();
```

locale فعال در runtime مشترک است و برای هر نمونهٔ `Consumer` جداگانه نگهداری نمی‌شود. می‌توانید جهت را موقتاً مستقیم تنظیم کنید:

```ts
Settings.DirectionRtl.set(true);
```

اما انتخاب locale بعدی، جهت را دوباره از تعریف همان locale می‌گیرد. برای افزودن locale یا ترجمه‌های برنامه، [راهنمای زبان](../language/README.md) را ببینید.

### نام فونت

`FontName` یک state پیکربندی است و فریم‌ورک آن را به‌طور خودکار به `font-family` صفحه یا CSS متصل نمی‌کند. برنامه باید فونت را بارگذاری و در صورت نیاز مقدار را روی DOM اعمال کند:

```ts
Settings.FontName.set("IRANSans");
document.documentElement.style.fontFamily = Settings.FontName.get();
```

این نمونه فرض می‌کند فونت `IRANSans` قبلاً در برنامه بارگذاری شده است.

## خواندن تغییرات

`get()` مقدار فعلی را می‌دهد. `subscribe()` فقط تغییرهای بعدی را گزارش می‌کند و هنگام ثبت اشتراک مقدار اولیه را ارسال نمی‌کند؛ اگر مقدار فعلی هم لازم است، ابتدا `get()` را بخوانید. تابع بازگشتی، اشتراک را لغو می‌کند:

```ts
const applyDirection = (isRtl: boolean) => {
  document.documentElement.dir = isRtl ? "rtl" : "ltr";
};

applyDirection(Settings.DirectionRtl.get());
const stopWatchingDirection = Settings.DirectionRtl.subscribe(applyDirection);

// در صورت نیاز پیش از پایان عمر برنامه:
stopWatchingDirection();
```

## State اختصاصی برنامه

برای مقدارهایی که تنظیم استاندارد فریم‌ورک نیستند، state نام‌فضادار بسازید. شناسهٔ برنامه به نام state افزوده می‌شود؛ برای نمونه `acme.store.config.compactMode`:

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

استفادهٔ دوباره از همان نام و شناسه در همان runtime، همان state را پیدا می‌کند. بنابراین نام را پایدار نگه دارید و برای دو مقدار مستقل، نام‌های متفاوت انتخاب کنید.

## پایان عمر برنامه

در پایان عمر برنامه `app.dispose()` را صدا بزنید. این کار اشتراک‌های ساخته‌شده از طریق `app.config` را آزاد می‌کند و دسترسی از facade غیرفعال‌شده پس از آن خطا می‌دهد. مقدارهای استاندارد و stateهای سفارشی در runtime مشترک باقی می‌مانند؛ `dispose()` آن‌ها را به مقدار آغازین برنمی‌گرداند. زبان‌ها و ترجمه‌های متعلق به namespace برنامه چرخهٔ عمر جداگانهٔ خود را دارند که در [راهنمای زبان](../language/README.md) توضیح داده شده است.
