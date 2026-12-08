# مدیریت خطا برای مصرف‌کنندگان

هر `ConsumerApplication` یک API خطای مستقل در `app.errors` دارد. با آن کاتالوگ خطاهای برنامه را ثبت کنید، خطای ثبت‌شده را با شناسه بسازید و سیاست لاگ و نمایش آن را تعیین کنید.

```ts
import {Consumer} from "component-manager/consumer";

const app = Consumer.create({id: "diagramRelations"});
```

## ۱. تعریف کلیدهای ترجمه

عنوان و متن خطا از `TranslationKey`های ثبت‌شده در همان برنامه استفاده می‌کنند. کلیدها را تعریف و ترجمه‌ها را پیش از ثبت خطا اضافه کنید:

```ts
const errorText = app.language.defineKeys("sitesPanelErrors", {
  family: "errors.sitesPanel.title",
  sidebarTitle: "errors.moduleSidebar.title",
  sidebarMessage: "errors.moduleSidebar.message",
  sidebarHelp: "errors.moduleSidebar.help"
});

// هر دو locale را پیش از ثبت pack فعال کنید تا در registry زبان موجود باشند.
app.language.setLocale(app.language.Locale.FA_IR);
app.language.setLocale(app.language.Locale.EN_US);

app.language.registerPack({
  id: "sites-panel-errors.fa",
  locale: app.language.Locale.FA_IR,
  entries: [
    [errorText.family, "پنل سایت‌ها"],
    [errorText.sidebarTitle, "کنترلر سایدبار ثبت نشده است"],
    [errorText.sidebarMessage, "کنترلر سایدبار ماژول فعال نیست."],
    [errorText.sidebarHelp, "پیش از mount صفحه، کنترلر را ثبت کنید."]
  ]
});

app.language.registerPack({
  id: "sites-panel-errors.en",
  locale: app.language.Locale.EN_US,
  entries: [
    [errorText.family, "Sites panel"],
    [errorText.sidebarTitle, "Sidebar controller is not registered"],
    [errorText.sidebarMessage, "The module sidebar controller is not active."],
    [errorText.sidebarHelp, "Register the controller before mounting the page."]
  ]
});
```

## ۲. ثبت خانواده و خطاها

`namespace` نام پایدار بخش مصرف‌کننده است. هر خانواده یک `prefix` سه‌رقمی دارد؛ کد هر خطا شش رقم است و باید با prefix خانواده شروع شود.

```ts
app.errors.register({
  namespace: "sitesPanel",
  families: [
    {
      id: "sitesPanel",
      prefix: "300",
      titleKey: errorText.family
    }
  ],
  entries: [
    {
      id: "MODULE_SIDEBAR_NOT_REGISTERED",
      code: "300101",
      family: "sitesPanel",
      severity: "error",
      titleKey: errorText.sidebarTitle,
      messageKey: errorText.sidebarMessage,
      descriptionKey: errorText.sidebarHelp,
      referenceMd: "docs/consumers/errors/README.md"
    }
  ]
});
```

`families` و `entries` باید هر دو دست‌کم یک مورد داشته باشند. شناسه‌ها و کدها باید در برنامه یکتا باشند. ثبت کامل ابتدا اعتبارسنجی می‌شود و فقط اگر همهٔ موارد معتبر باشند به کاتالوگ افزوده می‌شود. پیشوند خانواده هر عدد سه‌رقمی از `000` تا `999` می‌تواند باشد؛ در API مصرف‌کننده فعلاً هیچ بازهٔ عددی رزرو نشده است.

`referenceMd` اختیاری است و مسیر یا نشانی فایل Markdown مربوط به عیب‌یابی همان خطا را نگه می‌دارد. در گزارش JSON کنار `error.code` ثبت می‌شود و در پیام صفحه نیز به‌صورت مسیر متنی می‌آید؛ فریم‌ورک فایل را خودکار بارگیری یا به لینک قابل‌کلیک تبدیل نمی‌کند. فایل را در مستندات پروژهٔ مصرف‌کننده نگه دارید و مقدار را با `.md` پایان دهید.

کلیدهای `titleKey`، `messageKey` و `descriptionKey` باید referenceهای ترجمهٔ ثبت‌شده در برنامه باشند. `descriptionKey` اختیاری است. برای هر locale یک pack ترجمه با همان `TranslationKey`ها ثبت کنید.

## ۳. ساخت و پرتاب خطا

خطا را با شناسهٔ ثبت‌شده بسازید و آن را از کنترلر پرتاب کنید. context برای پشتیبانی و تشخیص محل رخداد است؛ اطلاعات حساس مثل token و password را در آن قرار ندهید.

```ts
app.errors.showConsole = true;
app.errors.showPage = true;

const sidebarController = app.controllers.register({
  id: "module-sidebar",
  titleKey: errorText.sidebarTitle,
  category: sitesPanelCategory,
  factory: () => {
    if (!isSidebarAvailable()) {
      throw app.errors.create("MODULE_SIDEBAR_NOT_REGISTERED", {
        controllerId: "module-sidebar",
        moduleId: "sites"
      });
    }

    return createSidebarResponse();
  }
});
```

در مثال، `sitesPanelCategory` و `createSidebarResponse` از برنامه می‌آیند. وقتی چنین خطایی از کنترلر اجراشده توسط `ComponentWidget` عبور کند، ویجت خطای ثبت‌شده را تشخیص می‌دهد و مطابق تنظیم‌های `app.errors` آن را لاگ یا در صفحه نمایش می‌دهد. قالب پیام صفحه دو خط دارد: عنوان، سپس کد، توضیح و مسیر راهنما که با ` - ` جدا می‌شوند. اگر توضیح ثبت نشده باشد، متن `messageKey` جای توضیح را می‌گیرد؛ فیلدهای اختیاریِ خالی حذف می‌شوند.

```text
Controller is not registered
300101 - Register the controller before mounting the page. - docs/consumers/errors/README.md
```

### پرتاب خطای سفارشیِ ثبت‌نشده

برای خطایی که هنوز شناسه و کد کاتالوگ ندارد، از `createCustom` استفاده کنید. این خطا همچنان `FrameworkError` است و از همان مسیر لاگ و نمایش می‌گذرد؛ فقط در گزارش `registered: false` و `code: null` دارد. عنوان در خط اول و متن `message` در خط جزئیات نمایش داده می‌شود؛ در صورت وجود `referenceMd` مسیر هم به انتهای همان خط اضافه می‌شود. اگر خطا از یک exception دیگر آمده، آن را در `cause` بدهید تا جزئیاتش در لاگ حفظ شود.

```ts
try {
  await loadSidebar();
} catch (cause) {
  throw app.errors.createCustom({
    title: "بارگذاری سایدبار ناموفق بود",
    message: "سایدبار این ماژول در دسترس نیست.",
    referenceMd: "docs/errors/sidebar-load.md",
    context: {moduleId: "sites"},
    cause
  });
}
```

`referenceMd` و `context` اختیاری‌اند. متن `title` و `message` را مصرف‌کننده متناسب با زبان جاری آماده می‌کند. برای نمایش این خطا در `ComponentWidget`، `app.errors.showPage` باید `true` باشد. از `createCustom` برای خطاهای موردی استفاده کنید؛ اگر خطا تکرارشونده و دارای کد پایدار شد، آن را به `register` منتقل کنید.

## سیاست لاگ و نمایش

```ts
app.errors.showConsole = true; // پیش‌فرض: true
app.errors.showPage = false;   // پیش‌فرض: false
```

`showConsole` لاگ ساختاریافتهٔ خطا را در کنسول فعال می‌کند. `showPage` تعیین می‌کند خطای ثبت‌شده یا سفارشی که به‌صورت `FrameworkError` پرتاب شده و در `ComponentWidget` گرفته شده، در همان ویجت نمایش داده شود یا پنهان بماند. این گزینه روی پیام‌های موفق پاسخ‌های عادی اثر ندارد. پیام موفقیت ویجت به‌صورت پیش‌فرض خاموش است و با `prop_showSuccessMessages: true` جداگانه فعال می‌شود. این دو تنظیم در زمان اجرا قابل تغییرند.

این مسیر فعلاً خطاهای پرتاب‌شده از کنترلرهایی را مدیریت می‌کند که از `app.controllers.create(...)` اجرا می‌شوند و در مرز `ComponentWidget` گرفته می‌شوند. پاسخ عادی `RequestState` با `status: false` و `messages` یک خطای پرتاب‌شده نیست و طبق مسیر معمول پیام‌های همان پاسخ نمایش داده می‌شود. خطاهای خارج از این مرز هنوز به یک نمایشگر سراسری صفحه متصل نیستند.

## قالب لاگ JSON

هر خطای مدیریت‌شده یک رکورد با `schemaVersion: 1` دارد. `occurrenceId` شناسهٔ همان رخداد است و برای پیگیری گزارش استفاده می‌شود؛ `error.code` شناسهٔ پایدار کاتالوگ است.

```json
{
  "schemaVersion": 1,
  "type": "component-manager.error",
  "occurredAt": "2026-11-25T12:00:00.000Z",
  "occurrenceId": "err-<unique-id>",
  "error": {
    "registered": true,
    "namespace": "diagramRelations.sitesPanel",
    "family": "sitesPanel",
    "id": "MODULE_SIDEBAR_NOT_REGISTERED",
    "code": "300101",
    "referenceMd": "docs/consumers/errors/README.md",
    "severity": "error"
  },
  "message": {
    "locale": "fa-IR",
    "titleKey": "...",
    "messageKey": "...",
    "descriptionKey": "...",
    "title": "کنترلر سایدبار ثبت نشده است",
    "text": "کنترلر سایدبار ماژول فعال نیست.",
    "description": "پیش از mount صفحه، کنترلر را ثبت کنید."
  },
  "source": {
    "kind": "componentWidget",
    "phase": "controller",
    "controllerId": "diagramRelations.controllers.module-sidebar"
  },
  "context": {
    "moduleId": "sites"
  },
  "exception": {
    "name": "FrameworkError",
    "message": "کنترلر سایدبار ماژول فعال نیست.",
    "stack": "..."
  }
}
```

برای خطای ثبت‌نشده‌ای که به‌صورت خودکار از یک exception خام گرفته شده، عنوان و پیام عمومی در همین قالب نمایش داده می‌شوند. اگر با `createCustom` پرتاب شود، عنوان و پیام سفارشی در صفحه نمایش داده می‌شوند و مسیر `referenceMd` هم، در صورت وجود، به خط جزئیات اضافه می‌شود. جزئیات exception در لاگ می‌آیند. شناسه، خانواده و کد برای هر دو حالت ثبت‌نشده `null` هستند. مقادیر context با کلیدهایی مانند `token`، `password`، `secret` و `authorization` پالایش می‌شوند؛ متن exception هم برای الگوهای متداول secret پالایش و محدود می‌شود. این پالایش احتیاط کمکی است و جایگزین حذف اطلاعات حساس از context و پیام خطا نیست.

## نکته دربارهٔ پیشوندها و خطاهای داخلی

ثبت خطاهای مصرف‌کننده می‌تواند از هر پیشوند سه‌رقمی استفاده کند. این انتخاب فقط در رجیستری همان برنامه اعتبارسنجی می‌شود؛ رجیستری عمومی خطاهای داخلی فریم‌ورک و نمایشگر اختصاصی آیکون `InsideError` هنوز در این مسیر ارائه نشده‌اند.
