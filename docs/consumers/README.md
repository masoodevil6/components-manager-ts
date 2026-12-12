# راهنمای مصرف‌کنندگان

| موضوع | راهنما | برای چه کاری؟ |
| --- | --- | --- |
| تمام APIهای قابل کشف | [مرجع کامل کامپوننت‌ها و آیکون‌ها](./api-reference.md) | تمام مسیرهای عمومی، propها و نوع و پیش‌فرض آن‌ها، callbackها، رویدادها و مثال‌های ثبت‌شده |
| تنظیمات برنامه | [خلاصهٔ کاربردی](#consumer-config) · [راهنمای کامل Config](./config/README.md) | تنظیم locale و جهت، اندازهٔ پایه، فونت و state اختصاصی برنامه |
| استایل و پوسته | [راهنمای شخصی‌سازی](./styles/README.md) | تغییر theme tokenها، استایل یک نمونهٔ کامپوننت و محدوده‌کردن پوسته به بخشی از صفحه |
| ابزارهای Util | [خلاصهٔ کاربردی](#consumer-util) · [راهنمای کامل](./util/README.md) | ثابت‌ها، محاسبه‌های اندازه و استایل، و استانداردهای style |
| ساخت عنصر واکنشی و Observable | [راهنمای کامل](./reactivity/README.md) | ساخت DOM با `ReactiveElement` و اتصال state واکنشی با `Observable` |
| عملکرد رندر | [نتایج و محدودهٔ بهینه‌سازی](./render-performance.md) | تغییرات متن، batch، جدول و منابع وضعیت تعامل؛ زمان‌های قبل/بعد و محدودیت سنجش |
| زبان و ترجمه‌ها | [خلاصهٔ کاربردی](#consumer-language) · [راهنمای کامل](./language/README.md) | تعریف کلید نمادین، ترجمه و locale |
| کنترلرها | [خلاصهٔ کاربردی](#consumer-controllers) · [راهنمای کامل](./controllers/README.md) | ثبت دسته‌بندی و کنترلر، ساخت پاسخ و workflow |
| خطاها | [راهنمای مدیریت خطا](./errors/README.md) | ثبت کاتالوگ خطا، پرتاب خطای شناسه‌دار، لاگ JSON و نمایش در ComponentWidget |
| صفحه‌ها و مسیرها | [خلاصهٔ کاربردی](#consumer-pages) · [راهنمای کامل](./pages/README.md) | اتصال controllerها به route و slotهای صفحه |
| رویدادها و Workflow | [راهنمای رویدادها](./event/README.md) | ساخت Step، اتصال گره‌ها و ارسال درخواست بین کامپوننت‌ها، کنترلرها و صفحه‌ها |
| نصب و انتشار | [install.md](./install.md) | نصب بسته از Gitea، تنظیم registry و token، انتشار و نسخه‌دهی |
| MCP برای ابزارهای هوش مصنوعی | [راهنمای MCP مصرف‌کننده](./mcp/README.md) | اتصال محلی stdio برای جست‌وجوی راهنماها و metadata بسته |
| بارگذاری کامپوننت و آیکون | [بخش بارگذاری lazy](#lazy-loading) | انتخاب loader مناسب و واردکردن کامپوننت یا آیکون در زمان نیاز |
| مستندات کامپوننت‌ها | [components/README.md](./components/README.md) | فهرست کامپوننت‌ها بر اساس دسته‌بندی و نمونهٔ استفاده |
| مستندات آیکون‌ها | [icons/README.md](./icons/README.md) | فهرست آیکون‌ها بر اساس دسته‌بندی و نمونهٔ استفاده |
| کشف metadata برای MCP | [component-discovery.md](../mcp/component-discovery.md) | قرارداد manifest برای ابزارهایی که کامپوننت‌ها را کشف می‌کنند |
| کشف راهنماها برای MCP | [consumer-discovery.md](../mcp/consumer-discovery.md) | فهرست resourceهای مستندات مصرف‌کننده و مسیرهای آن‌ها |

## شروع سریع

برای ساخت registryهای محدود به یک برنامه از ورودی `component-manager/consumer` استفاده کنید. این ورودی ترجمه‌ها، دسته‌بندی‌ها، کنترلرها، layoutها، صفحه‌ها و چرخهٔ عمر برنامه را مدیریت می‌کند؛ factoryهای UI را بارگذاری نمی‌کند. برای بارگذاری UI، از loaderهای `lazy` استفاده کنید.

```ts
import {Consumer, RequestMethod, type RequestState} from "component-manager/consumer";
import {Framework as LazyFramework} from "component-manager/lazy/framework";
import "component-manager/bootstrap.css";
import "component-manager/styles.css";

const app = Consumer.create({id: "acme.store"});
```

این facade registryهای مختص برنامه را می‌سازد؛ factoryهای UI جداگانه از loaderهای `lazy` بارگذاری می‌شوند. شناسه‌های محلی زیر `id` برنامه scope می‌شوند؛ شناسهٔ دو برنامهٔ هم‌زمان نباید یکسان یا تو‌در‌تو باشد (برای نمونه `shop` و `shop.admin`) تا پاک‌سازی هر برنامه فقط scope خودش را دربر بگیرد. در پایان عمر برنامه `app.dispose()` را صدا بزنید. `component-manager/bootstrap.css` کلاس‌های layout و utility مورد استفاده‌ی کامپوننت‌ها را فراهم می‌کند؛ اگر برنامه از قبل Bootstrap CSS را بارگذاری کرده است، این import لازم نیست.

برای تغییر رنگ‌ها و مقیاس‌های پیش‌فرض کتابخانه، CSS variables را در stylesheet خود override کنید؛ برای تغییر ظاهر یک نمونه از propهای همان کامپوننت استفاده کنید. ترتیب import و مثال‌ها در [راهنمای استایل مصرف‌کننده](./styles/README.md) آمده است.

برای ساخت مستقیم عنصرهای DOM واکنشی و stateهای `Observable` از ورودی اصلی `component-manager` استفاده کنید؛ این API در ورودی‌های `consumer` و `lazy` صادر نمی‌شود. راهنمای ساخت عنصر، bindingها و چرخهٔ عمر در [ReactiveElement و Observable](./reactivity/README.md) آمده است.

<a id="consumer-util"></a>

## استفاده از utilityهای فریم‌ورک

برای ثابت‌ها و محاسبه‌های عمومی مثل اندازه، border، margin و padding، از `component-manager/util` استفاده کنید. این ورودی به API کامل و eager رابط کاربری نیاز ندارد. مثال‌ها و فهرست namespaceها در [راهنمای Util مصرف‌کننده](./util/README.md) هستند.

<a id="consumer-config"></a>

## تنظیمات مشترک و Config

تنظیمات استاندارد را از `app.config.Settings` بخوانید؛ برای locale از `app.language.setLocale(...)` استفاده کنید تا زبان و جهت با هم تغییر کنند. stateهای اختصاصی برنامه را با `app.config.state(...)` بسازید. راهنمای کامل، مقدارهای آغازین و مثال‌ها در [راهنمای Config مصرف‌کننده](./config/README.md) آمده است.

<a id="consumer-language"></a>

## ثبت زبان و ترجمه

کلید ترجمه را یک‌بار با `defineKeys` تعریف کنید، متن هر زبان را در pack ثبت کنید و در کد از reference برگردانده‌شده استفاده کنید:

```ts
const labels = app.language.defineKeys("store", {
  pagesCategory: "categories.pages",
  homeTitle: "pages.home.title"
});

app.language.registerPack({
  id: "store.en",
  locale: app.language.Locale.EN_US,
  entries: [
    [labels.pagesCategory, "Store pages"],
    [labels.homeTitle, "Home"]
  ]
});
app.language.setLocale(app.language.Locale.EN_US);

const title = app.language.t(labels.homeTitle);
```

برای زبان دیگر یک pack با همان `TranslationKey`ها و locale متفاوت ثبت کنید. کلید رشته‌ای مثل `"pages.home.title"` فقط شناسهٔ تعریف است؛ به `t` و `titleKey` باید خود reference نمادین را بدهید. locale فعال در runtime مشترک است و بین چند `Consumer` مستقل نیست. جزئیات کاتالوگ و اعتبارسنجی در [راهنمای زبان](./language/README.md) آمده است.

<a id="consumer-controllers"></a>

## ثبت دسته‌بندی و کنترلر

هر controller به یک دستهٔ ثبت‌شده و `titleKey` ترجمه‌شده وصل می‌شود. factory آن `RequestState` برمی‌گرداند و محتوای قابل‌رندر را در `data.content` می‌گذارد:

```ts
const categories = app.controllers.registerCategories({
  namespace: "store",
  categories: [{id: "pages", titleKey: labels.pagesCategory}]
});
const pagesCategory = categories.get("pages")!;

const Button = await LazyFramework.UI.Category.UI.Simples.Button.load();
const homeController = app.controllers.register({
  id: "home",
  titleKey: labels.homeTitle,
  category: pagesCategory,
  factory: (): RequestState => ({
    state: null,
    status: true,
    messages: [],
    data: {content: Button({prop_btnTitle: app.language.t(labels.homeTitle)})},
    source: null,
    sourceAddress: null,
    reference: {
      source: "acme.store.home",
      method: RequestMethod.INTERNAL,
      respondedAt: new Date()
    }
  })
});
```

نام‌های workflow فرزندان را پایدار و محلی به controller بدهید؛ برای ارتباط میان فرزندان از ابزارهای workflow استفاده کنید و مسیر کامل nodeها را دستی نسازید. نمونهٔ کامل فرم چندکامپوننتی و workflow در [راهنمای کنترلرها](./controllers/README.md) است.

<a id="consumer-pages"></a>

## اتصال کنترلرها به صفحه و route

صفحه با `path` ثبت می‌شود و slotهایش به شناسهٔ controllerها اشاره می‌کنند. اگر layout مشخص نکنید، layout استاندارد صفحه استفاده می‌شود:

```ts
app.pages.register({
  id: "home-page",
  path: "/",
  titleKey: labels.homeTitle,
  slots: {content: "home", sidebar: null}
});

const Widget = await LazyFramework.UI.Category.UI.Fetch.Widget.load();
app.mount({
  root: document.querySelector<HTMLElement>("#app")!,
  controllerRenderer: (route) => Widget({
    ...(route.widgetProps ?? {}),
    prop_controller: route.controller
  }).getElement()
});
```

برای اشتراک header، footer یا slotهای دیگر، `app.pages.registerLayout` بسازید؛ هر صفحه می‌تواند slot ارث‌رسیده را override کند یا با `null` خالی بگذارد. `beforeEnter` برای رد مسیر یا redirect پیش از نمایش صفحه است. `app.navigate(path)` ناوبری درون‌برنامه‌ای انجام می‌دهد و `app.dispose()` منابع برنامه را آزاد می‌کند. جزئیات layout، slot و guard در [راهنمای صفحه‌ها](./pages/README.md) آمده است.

برای بررسی tarball واقعی پیش از انتشار، `npm run verify:packed-consumer` را اجرا کنید؛ مراحل انتشار در [راهنمای نصب و انتشار](./install.md) آمده است.

<a id="lazy-loading"></a>

## بارگذاری lazy کامپوننت‌ها و آیکون‌ها

در ورودی‌های lazy، کد کامپوننت یا تعریف آیکون هنگام درخواست بارگذاری می‌شود. برای برنامه‌های تازه، مسیر تایپ‌شدهٔ `component-manager/lazy/framework` معمولاً ساده‌ترین گزینه است؛ مسیرهای دیگر برای نیازهای محدودتر هم در دسترس‌اند.

### انتخاب ورودی

| نیاز | ورودی | شکل استفاده |
| --- | --- | --- |
| بارگذاری کامپوننت با شناسهٔ slug | `component-manager/lazy` | `loadComponent("table")` |
| بارگذاری تایپ‌شدهٔ کامپوننت و آیکون | `component-manager/lazy/framework` | `Framework.UI...` و `Framework.Icons...` |
| بارگذاری تایپ‌شدهٔ آیکون بدون درخت UI | `component-manager/lazy/icons` | `Framework.Icons...` |
| سازگاری با API کامل و هم‌زمان | `component-manager` | ورودی eager موجود |

`component-manager/lazy/framework` درخت UI و آیکون‌ها را در یک facade می‌دهد. اگر برنامه فقط آیکون می‌خواهد، `component-manager/lazy/icons` ورودی مستقل کوچک‌تری است. برای انتخاب آیکون فقط هنگام build، می‌توان از مسیر مستقیم `component-manager/icons/<slug>` استفاده کرد.

### بارگذاری کامپوننت با slug

وقتی شناسهٔ کامپوننت را به شکل رشتهٔ slug دارید، از `component-manager/lazy` استفاده کنید:

```ts
import {loadComponent} from "component-manager/lazy";
import "component-manager/styles.css";

const Table = await loadComponent("table");
const table = Table({prop_data: [{name: "Ready"}]});
document.querySelector("#app")!.append(table.getElement());
```

`loadComponent` یک factory تایپ‌شده برمی‌گرداند. slugهای معتبر از registry تولید می‌شوند؛ slug ناشناخته در JavaScript با خطا رد می‌شود. درخواست‌های هم‌زمان یا تکراری برای یک slug از یک بارگذاری مشترک استفاده می‌کنند و در صورت شکست، درخواست بعدی می‌تواند دوباره تلاش کند.

### درخت تایپ‌شدهٔ Framework

برای دسترسی تایپ‌شده از مسیر دسته‌بندی‌شده، از `component-manager/lazy/framework` استفاده کنید:

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const table = await Framework.UI.Category.UI.Contents.Table.load({
  prop_data: [{name: "Ready"}]
});
document.querySelector("#app")!.append(table.getElement());
```

هر برگ کامپوننت متد `load()` و metadata سبک `info` دارد. می‌توانید factory را یک‌بار بگیرید و چند instance بسازید، یا props را مستقیماً به `load()` بدهید:

```ts
const tableEntry = Framework.UI.Category.UI.Contents.Table;
console.log(tableEntry.info.slug, tableEntry.info.categoryPath);

const Table = await tableEntry.load();
const firstTable = Table({prop_data: [{name: "First"}]});
const secondTable = Table({prop_data: [{name: "Second"}]});

const thirdTable = await tableEntry.load({prop_data: [{name: "Third"}]});
```

درخت مسیرهای عمومی `Framework.UI.Category.UI` را نگه می‌دارد، از جمله aliasها و حضور یک کامپوننت در چند دسته. `info.categoryPath` مسیر برگ انتخاب‌شده را نشان می‌دهد. factory بارگذاری‌شده cache می‌شود، اما هر فراخوانی `load(...)` با props یک instance جدا می‌سازد.

#### بارگذاری اختیاری وابستگی‌های کامپوننت

بعضی کامپوننت‌ها قابلیت‌هایی دارند که خودشان کامپوننت‌های دیگری بارگذاری می‌کنند. اگر چنین قابلیتی لازم نیست، خاموش‌کردنش می‌تواند اندازهٔ بخش deferred را کاهش دهد. برای نمونه، می‌توان انتخاب‌گر ستون جدول را خاموش کرد:

```ts
const table = await Framework.UI.Category.UI.Contents.Table.load({
  prop_data: [{name: "Ready"}],
  prop_hasColSelector: false
});
```

در اندازه‌گیری production ثبت‌شده در ۱۶ نوامبر ۲۰۲۶، خاموش‌کردن انتخاب‌گر ستون، درخواست‌های deferred جدول را از ۱۷ منبع و ۴۶٬۰۱۹ بایت به ۱۱ منبع و ۳۱٬۹۷۹ بایت رساند. این نتیجه مربوط به همان نمونه و build است؛ برای اندازه‌گیری دوباره پس از تغییرات، `npm run check:consumer-bundle-budget` را اجرا کنید.

### بارگذاری آیکون‌ها

اگر هم UI و هم آیکون لازم‌اند، از facade ترکیبی استفاده کنید:

```ts
import {Framework} from "component-manager/lazy/framework";

const fileApplication = await Framework.Icons.FileApplication.load();
const typescript = await Framework.Icons.ProgrammingLanguage.TypeScript.load();
```

اگر برنامه فقط به آیکون نیاز دارد، ورودی مستقل را بگیرید:

```ts
import {Framework} from "component-manager/lazy/icons";

const fileApplication = await Framework.Icons.FileApplication.load();
```

هر برگ آیکون metadata سبک `info` دارد؛ از جمله `slug`، `exportPath` و `categoryPath`. تعریف آیکون پس از `.load()` برمی‌گردد و با propهای آیکون کامپوننت‌ها سازگار است. خروجی `LazyIconDefinition` عنوان، توضیح، اندازهٔ viewBox، تابع `render` و `ariaLabel` دارد. اگر تعریف آیکون `ariaLabel` نداشته باشد، نام خوانای آن جایگزین می‌شود.

نام‌های عمومی مستقیماً زیر `Framework.Icons` قرار دارند و نام‌های تو‌در‌تو مانند `ProgrammingLanguage.TypeScript` هم حفظ می‌شوند. aliasهای یک آیکون به تعریف cache‌شدهٔ یکسان می‌رسند؛ اگر بارگذاری شکست بخورد، cache پاک می‌شود تا درخواست بعدی دوباره تلاش کند.

### Manifestهای کشف

بسته دو manifest ماشین‌خوان منتشر می‌کند. `version` نسخهٔ قالب manifest و `apiVersion` نسخهٔ قرارداد loader را نشان می‌دهد:

- `component-manager/lazy/manifest.json` و `component-manager/lazy/manifest.schema.json` برای کامپوننت‌ها.
- `component-manager/icons/manifest.json` و `component-manager/icons/manifest.schema.json` برای آیکون‌ها.

برای بارگذاری عادی کامپوننت یا آیکون به manifest نیاز نیست. آن‌ها را زمانی بخوانید که برنامه خودش به جست‌وجو، فهرست‌کردن یا کشف پویای metadata نیاز دارد. قرارداد ابزارهای بیرونی در [مستند کشف MCP](../mcp/component-discovery.md) آمده است.

### TypeScript و سازگاری ورودی‌ها

ورودی lazy نوع factory و props را از declarations استنتاج می‌کند. factory را از همان entry point بارگذاری کنید که قرار است در همان بخش برنامه مصرف شود؛ declarations ورودی‌های package ممکن است نوع‌های خصوصی reactive جداگانه داشته باشند و تبدیل مستقیم factory میان subpathهای مختلف قرارداد پشتیبانی‌شده‌ای نیست.

### CSS و پرهیز از بارگذاری eager

CSS عمومی بسته را یک‌بار در ورودی برنامه import کنید:

```ts
import "component-manager/styles.css";
```

ورودی‌های lazy، `Framework` هم‌زمان را از ریشه import نمی‌کنند. اگر بخش دیگری از برنامه `import {Framework} from "component-manager"` داشته باشد، گراف eager آن وارد برنامه می‌شود و مزیت بارگذاری اولیهٔ lazy را کاهش می‌دهد. اگر برنامه باید کاملاً lazy بماند، از import ایستای ریشه در مسیرهایش استفاده نکنید. API ریشه برای سازگاری برنامه‌های موجود در دسترس است.
