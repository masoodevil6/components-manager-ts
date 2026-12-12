# زبان و ترجمه برای مصرف‌کنندگان

این راهنما نشان می‌دهد برنامهٔ مصرف‌کننده چطور locale انتخاب می‌کند، کلید ترجمه می‌سازد و متن‌های خودش را ثبت می‌کند. API از ورودی سبک `component-manager/consumer` در دسترس است؛ لازم نیست برای ثبت زبان، ورودی کامل UI را بارگذاری کنید.

## شروع

```ts
import {Consumer} from "component-manager/consumer";

const app = Consumer.create({id: "acme.store"});
const Lang = app.language;
```

`id` شناسهٔ پایدار برنامه است. facade زبان آن را به namespace کلیدها، کاتالوگ‌ها و packها اضافه می‌کند؛ بنابراین در API مصرف‌کننده معمولاً فقط شناسهٔ محلی را می‌نویسید.

## کدام روش ثبت ترجمه را انتخاب کنم؟

دو روش برای تعریف ترجمه دارید:

- `registerCatalog` وقتی ترجمه‌ها را به شکل یک درخت دسته‌بندی‌شده می‌خواهید. نتیجه، کلیدهای نمادین همان کاتالوگ را برمی‌گرداند.
- `defineKeys` به‌همراه `registerPack` یا `registerPacks` وقتی کلیدها را جداگانه تعریف می‌کنید و لازم است همان کلیدها را در controller، صفحه یا بخش دیگری از برنامه مصرف کنید.

هر دو روش در نهایت یک `TranslationKey` نمادین می‌سازند. مسیرهایی مثل `"checkout.card.invalidNumber"` فقط شناسهٔ زمان تعریف هستند؛ هنگام ترجمه، خود رشته را به `t` نمی‌دهید.

## Localeهای موجود و انتخاب زبان

فریم‌ورک localeهای فارسی و انگلیسی را از قبل دارد:

```ts
Lang.Locale.FA_IR
Lang.Locale.EN_US
```

زبان فعال را با reference استاندارد انتخاب کنید:

```ts
Lang.setLocale(Lang.Locale.FA_IR);
// یا
Lang.setLocale(Lang.Locale.EN_US);
```

`setLocale` جهت RTL/LTR را هم از تعریف locale تنظیم می‌کند. `Lang.listLocales()` فهرست localeهای ثبت‌شده در runtime را برمی‌گرداند.

**نکتهٔ دامنه:** در پیاده‌سازی فعلی localeها و زبان فعال در registry و وضعیت سراسری فریم‌ورک نگهداری می‌شوند. بنابراین اگر چند برنامهٔ مصرف‌کننده در یک runtime اجرا شوند، تغییر زبان از یک facade روی وضعیت زبان مشترک اثر می‌گذارد؛ انتخاب زبان برای هر `Consumer` مستقل نیست.

## افزودن Locale جدید

اگر زبان موردنیاز ثبت نشده است، آن را یک بار ثبت و reference برگشتی را نگه‌داری کنید:

```ts
const ES = Lang.registerLocale({
  code: "es-ES",
  name: "Español",
  directionRtl: false
});

Lang.setLocale(ES);
```

`code` و `name` باید رشتهٔ غیرخالی و `directionRtl` باید boolean باشد. ثبت دوبارهٔ همان کد با metadata یکسان همان locale ثبت‌شده را برمی‌گرداند؛ ثبت همان کد با نام یا جهت متفاوت خطا می‌دهد. localeها در registry مشترک runtime هستند و با `app.dispose()` حذف نمی‌شوند.

## ثبت ترجمه به شکل کاتالوگ دسته‌بندی‌شده

برای یک درخت موضوعی از `registerCatalog` استفاده کنید. دسته‌بندی و مسیر هر ترجمه دو مفهوم جدا هستند: `categories` ساختار قابل‌نمایش را می‌سازد و `entry.key` مسیر محلی همان ترجمه را مشخص می‌کند.

```ts
const checkout = Lang.registerCatalog({
  id: "checkout",
  categories: [
    {
      id: "payments",
      title: [
        {locale: Lang.Locale.FA_IR, value: "پرداخت‌ها"},
        {locale: Lang.Locale.EN_US, value: "Payments"}
      ],
      children: [
        {
          id: "card",
          title: [
            {locale: Lang.Locale.FA_IR, value: "کارت بانکی"},
            {locale: Lang.Locale.EN_US, value: "Bank card"}
          ],
          entries: [
            {
              key: "errors.invalidNumber",
              translations: [
                {locale: Lang.Locale.FA_IR, value: "شمارهٔ کارت معتبر نیست"},
                {locale: Lang.Locale.EN_US, value: "The card number is invalid"}
              ]
            }
          ]
        }
      ]
    }
  ]
});

const invalidCardNumber = checkout.keys["errors.invalidNumber"];
console.log(Lang.t(invalidCardNumber));
```

با شناسهٔ برنامهٔ `acme.store`، شناسهٔ محلی کاتالوگ `checkout` زیر namespace برنامه ثبت می‌شود. `checkout.keys` یک `TranslationKey` برای هر مسیر محلی برمی‌گرداند؛ کلید برگشتی را نگه دارید و در کد با همان reference ترجمه را بخوانید.

برای انتخاب locale جدید، همان reference ثبت‌شده را در `translations` و عنوان دسته‌ها بدهید:

```ts
const greeting = Lang.registerCatalog({
  id: "greeting",
  categories: [
    {
      id: "general",
      title: [{locale: ES, value: "General"}],
      entries: [
        {
          key: "hello",
          translations: [{locale: ES, value: "Hola"}]
        }
      ]
    }
  ]
});

Lang.setLocale(ES);
console.log(Lang.t(greeting.keys.hello));
```

## ثبت کلیدها و ترجمه‌ها به صورت جداگانه

از `defineKeys` برای ساخت referenceهای قابل‌استفاده در controllerها و دیگر بخش‌های برنامه استفاده کنید. مقدارهای این object مسیرهای پایدار هستند؛ کلیدهای object نام‌های راحت برای دسترسی به referenceها هستند.

```ts
const text = Lang.defineKeys("profile", {
  title: "page.title",
  nameRequired: "validation.nameRequired"
});
```

در این مثال namespace نهایی زیر شناسهٔ `acme.store` قرار می‌گیرد. حالا متن‌ها را با packهای زبان ثبت کنید:

```ts
Lang.registerPacks([
  {
    id: "profile.en",
    locale: Lang.Locale.EN_US,
    entries: [
      [text.title, "Profile"],
      [text.nameRequired, "Name is required"]
    ]
  },
  {
    id: "profile.fa",
    locale: Lang.Locale.FA_IR,
    entries: [
      [text.title, "نمایه"],
      [text.nameRequired, "نام الزامی است"]
    ]
  }
]);
```

برای یک زبان می‌توانید `registerPack` را صدا بزنید؛ این متد همان قرارداد یک pack را دارد. شناسهٔ هر pack باید یکتا باشد. هر جفت در `entries` شامل `[TranslationKey, string]` است و فقط کلیدی پذیرفته می‌شود که با `defineKeys` برای همین برنامه تعریف شده باشد.

## خواندن ترجمه و جای‌نگهدارها

`Lang.t` reference کلید را می‌گیرد. اگر ترجمه در locale فعال پیدا نشود، مقدار locale پیش‌فرض فریم‌ورک به‌عنوان fallback بررسی می‌شود؛ اگر آن‌جا هم مقداری نباشد، رشتهٔ خالی برمی‌گردد.

```ts
const title = Lang.t(text.title);
```

`t()` یک snapshot رشته‌ای از ترجمهٔ فعلی می‌دهد و subscription یا computed تازه‌ای نمی‌سازد. برای متن ثابت یا خواندن یک‌باره از همین متد استفاده کنید. رشتهٔ برگشتی با تغییر locale خودکار به‌روز نمی‌شود؛ برای UI واکنشی از API `translate()` در runtime زبان فریم‌ورک و scope مناسب استفاده کنید.

برای متن پارامتردار، placeholder را با `{{name}}` بنویسید و مقدار را در آرگومان دوم بدهید:

```ts
const welcome = Lang.defineKeys("profile", {
  welcome: "messages.welcome"
});

Lang.registerPack({
  id: "profile.welcome.en",
  locale: Lang.Locale.EN_US,
  entries: [[welcome.welcome, "Hello {{name}}"]]
});

const message = Lang.t(welcome.welcome, {name: "Sara"});
```

اگر مقدار placeholder ارسال نشود، جای آن در متن خالی می‌ماند.

## اعتبارسنجی و جایگزینی ترجمه

ثبت کاتالوگ و packها پیش از اعمال داده، ورودی را اعتبارسنجی می‌کند. خطا در یک بخش باعث ثبت ناقص همان کاتالوگ یا batch از packها نمی‌شود.

- شناسهٔ کاتالوگ، دسته، pack و namespace باید غیرخالی باشد؛ شناسهٔ دسته‌ها در سراسر همان درخت کاتالوگ یکتا باشد.
- عنوان هر دسته باید دست‌کم یک ترجمه داشته باشد. عمق درخت کاتالوگ حداکثر ۳۲ سطح است.
- `locale` در عنوان و ترجمه باید reference ثبت‌شده‌ای مانند `Lang.Locale.FA_IR` یا مقدار برگشتی `registerLocale` باشد؛ کد رشته‌ای به‌تنهایی پذیرفته نیست.
- هر مسیر ترجمه در یک کاتالوگ باید یکتا و بدون بخش خالی باشد؛ برای نمونه `"profile..title"` معتبر نیست.
- یک ترجمه نباید برای یک locale دوبار در همان entry یا pack تکرار شود.
- `registerPack(s)` فقط کلیدهای متعلق به namespace برنامه را می‌پذیرد. کلید ناشناخته یا ترجمهٔ تکراری خطا می‌دهد.
- شناسهٔ کاتالوگ و pack را در طول اجرای برنامه دوباره ثبت نکنید.

برای جایگزینی عمدی مقدار موجود، `override: true` را فقط روی entry کاتالوگ یا pack مربوط بگذارید. در pack، این گزینه برای همهٔ entryهای همان pack اعمال می‌شود:

```ts
Lang.registerPack({
  id: "profile.en.correction",
  locale: Lang.Locale.EN_US,
  override: true,
  entries: [[text.nameRequired, "Please enter a name"]]
});
```

در کاتالوگ، `override: true` را روی همان entry قرار دهید تا فقط ترجمه‌های آن entry بتوانند مقدار موجود را جایگزین کنند.

## چرخهٔ عمر برنامه

در پایان عمر برنامه `app.dispose()` را صدا بزنید. این کار کلیدها، کاتالوگ‌ها و ترجمه‌های ثبت‌شده زیر شناسهٔ برنامه را از registry پاک می‌کند. localeهای ثبت‌شده و locale فعال در runtime مشترک باقی می‌مانند.

## توصیه‌ها

- `id` برنامه، namespaceها، مسیرهای ترجمه و شناسه‌های دسته‌بندی را پایدار انتخاب کنید.
- رشته‌های مسیر فقط هنگام تعریف کلید هستند؛ برای ترجمه و `titleKey` کنترلرها از reference نمادینی استفاده کنید که `defineKeys` یا `registerCatalog` برگردانده است.
- locale استاندارد را از `Lang.Locale` بگیرید و برای هر locale در یک entry فقط یک ترجمه تعریف کنید.
- اگر ساختار موضوعی و نمایش درختی لازم دارید، کاتالوگ بسازید؛ برای کلیدهای پراکنده‌ای که بخش‌های مختلف برنامه به آن‌ها ارجاع می‌دهند، `defineKeys` و packها را به کار ببرید.

برای نمونهٔ استفاده از کلیدهای زبان در عنوان و دسته‌بندی کنترلرها، [راهنمای کنترلرها](../controllers/README.md) را ببینید.
