# چشم‌انداز همان پروژه با ComponentManager در Diagram

این سند همان پنل نمونهٔ [نسخهٔ API مستقیم](./direct-consumer-api.md) را با لایهٔ `ComponentManager` موجود در پروژهٔ Diagram ترسیم می‌کند. کدها طرح معماری‌اند؛ پروژه‌ای ساخته یا اجرا نمی‌شود.

## مقایسهٔ موازی با API مستقیم Consumer

این بخش، دو vision را با ترتیب و مسئولیت‌های یکسان مقایسه می‌کند. نمونهٔ این سند از builder و controllerهای داخلی Diagram استفاده می‌کند؛ نمونهٔ [API مستقیم Consumer](./direct-consumer-api.md) مراحل را با API عمومی پکیج به هم وصل می‌کند.

| بخش | API مستقیم Consumer | لایهٔ ComponentManager در Diagram |
| --- | --- | --- |
| سازمان‌دهی فایل‌ها | فایل‌های زبان، کنترلر، صفحه و bootstrap را می‌توان جدا کرد؛ registryها در entrypoint به هم متصل می‌شوند. | فایل‌های `Dictionary`، `Categories`، `controllers`، `languages` و `routes` از ابتدا جدا هستند و builder آن‌ها را گرد هم می‌آورد. |
| Entry point | `Consumer.create()`، ثبت سرویس‌ها و `app.mount()` صریحاً در اختیار برنامه‌اند. | `StandardModuleBuilder(...).language(...).registerControllers(...).setPages(...).start()` این مراحل را پشت یک زنجیرهٔ ماژول‌محور جمع می‌کند. |
| زبان و مسیر locale | برنامه کلیدها و packها را ثبت می‌کند، prefixهای `fa` و `en` را تعریف می‌کند و خودش مسیر را به locale وصل می‌کند. | ماژول descriptor زبان را تحویل می‌دهد و builder طبق قرارداد خودش locale مسیر را می‌سازد؛ این رفتار متعلق به builder Diagram است. |
| دسته‌بندی و شناسه‌ها | `registerCategories()` و شناسه‌های string در همان registry عمومی ثبت می‌شوند؛ می‌توان constantهای شناسه را در فایل جدا نگه داشت. | دسته‌بندی و `ControllerId` در فایل‌های مستقل تعریف می‌شوند و dictionary شناسه‌ها را به class کنترلر وصل می‌کند. |
| کنترلر و پاسخ | هر `factory` یک `RequestState` می‌سازد؛ شکل پاسخ و محتوای DOM در کد مصرف‌کننده آشکار است. | class کنترلر از `ModulePageController` ارث می‌برد و `getTitleKey()`، category و `setContent()` را پیاده می‌کند؛ manager پاسخ را می‌سازد. |
| صفحه و route | `registerLayout()`، `registerMany()`، مسیرهای localeدار و callbackهای `beforeEnter` مستقیم تعریف می‌شوند. | `PageManager` درخت صفحه را می‌سازد و مسیر فرزند را زیر prefix ماژول قرار می‌دهد؛ resolve کردن controller را context انجام می‌دهد. |
| رندر UI | برنامه `ReactiveElement` یا DOM را در factory می‌سازد و در `app.mount()` renderer مربوط به `ComponentWidget` را مشخص می‌کند. | کنترلر محتوای `ReactiveElement` می‌دهد و PageController مرکزی در Diagram مرحلهٔ رندر Widget و slotها را مدیریت می‌کند. |
| خطا و عیب‌یابی | `routerOptions.onError` و API عمومی `app.errors` در نقطهٔ اتصال برنامه قابل مشاهده و تنظیم‌اند. | builder می‌تواند diagnostics و تشخیص صفحهٔ خالی را متمرکز کند؛ جزئیات و قرارداد این قابلیت فعلاً داخلی Diagram است. |
| lifecycle | `mount()` و `dispose()` صریح‌اند؛ مالکیت عمر برنامه در entrypoint دیده می‌شود. | `start()` چرخهٔ ثبت و mount را پنهان و متمرکز می‌کند؛ رفتار دقیق dispose به پیاده‌سازی builder وابسته است. |
| آزمون و نگهداری | توابع ثبت و factoryهای مستقل را می‌توان جداگانه آزمود؛ در پروژهٔ بزرگ باید entrypoint را به ماژول‌های کوچک‌تر تقسیم کرد. | مرزبندی فایل‌ها و classها آماده‌تر است؛ آزمون integration برای builder و قرارداد base controller اهمیت بیشتری دارد. |

تفاوت اصلی در کیفیت سازمان‌دهی نیست؛ در **مالکیت orchestration** است. API مستقیم هر مرحله را جلوی مصرف‌کننده می‌گذارد. لایهٔ Diagram همان مسئولیت‌ها را در abstractionهای پروژه‌ای جمع می‌کند. اگر کد builder در چند پروژه تکرار شود و قراردادش تثبیت شود، آن abstraction می‌تواند نگهداری را ساده کند؛ تا آن زمان، API مستقیم مرجع قابل‌اتکاتری برای مصرف‌کنندهٔ پکیج است.

## همان پروژه

پنل سایت‌ها همان دو صفحهٔ خانه و «سلام دنیا»، ترجمهٔ فارسی و انگلیسی، و sidebar مشترک را دارد. تفاوت اصلی این است که entrypoint دیگر مراحل ساخت برنامه را با APIهای خام کنار هم نمی‌چیند؛ یک builder، قرارداد module، controller و page را به هم متصل می‌کند.

ساختار فایل‌ها در این vision:

```text
SitesPanel/
├── Categories/sites-management.category.js
├── Dictionary/
│   ├── controllers/ControllerId.js
│   ├── controllers/index.js
│   └── index.js
├── controllers/
│   ├── Header.controller.js
│   ├── Home.controller.js
│   └── HelloWorld.controller.js
├── languages/
│   ├── index.js
│   └── keys.js
├── routes/index.js
└── sites.app.js
```

## 1. Entry point ماژول

```js
import "component-manager/styles.css";
import {StandardModuleBuilder} from "../../../../ComponentManager/Basic/Modules/ModuleManager";
import {CenterControllerId} from "../../../../ComponentManager/Dictionary/controllers";
import {registerSitesPanelLanguage} from "./languages";
import {sitesManagementCategory} from "./Categories/sites-management.category";
import {sitesPanelRoutes} from "./routes";
import {sitesPanelControllerDictionary} from "./Dictionary/controllers";
import {sitesPanelDictionary} from "./Dictionary";

new StandardModuleBuilder("vision.sites-panel")
  .language(registerSitesPanelLanguage)
  .setDictionary(sitesPanelDictionary)
  .setCategory(sitesManagementCategory)
  .registerControllers(sitesPanelControllerDictionary)
  .useCenterControllers([CenterControllerId.MODULE_SIDEBAR])
  .setPages(sitesPanelRoutes)
  .start();
```

این entrypoint اعلام می‌کند چه چیزهایی متعلق به ماژول‌اند؛ ساخت Consumer، context، registryها، router و lifecycle در `StandardModuleBuilder` انجام می‌شود.

## 2. زبان ماژول

```js
// languages/keys.js
export const sitesPanelKeys = {
  category: "navigation.sitesPanel",
  headerTitle: "shell.header",
  homeTitle: "pages.home.title",
  homeBody: "pages.home.body",
  helloTitle: "pages.hello.title",
  helloBody: "pages.hello.body"
};
```

```js
// languages/index.js
import {sitesPanelKeys} from "./keys";

export function registerSitesPanelLanguage(context) {
  const {language} = context;
  const labels = language.defineKeys("sites-panel", sitesPanelKeys);

  return {
    id: "sitesPanel",
    labels,
    packs: [
      {
        id: "sites-panel.fa",
        locale: language.Locale.FA_IR,
        entries: [
          [labels.category, "سایت‌ها"],
          [labels.headerTitle, "پنل سایت‌ها"],
          [labels.homeTitle, "خانه"],
          [labels.homeBody, "به پنل سایت‌ها خوش آمدید."],
          [labels.helloTitle, "سلام دنیا"],
          [labels.helloBody, "این صفحهٔ نمونهٔ پنل است."]
        ]
      },
      {
        id: "sites-panel.en",
        locale: language.Locale.EN_US,
        entries: [
          [labels.category, "Sites"],
          [labels.headerTitle, "Sites panel"],
          [labels.homeTitle, "Home"],
          [labels.homeBody, "Welcome to the sites panel."],
          [labels.helloTitle, "Hello world"],
          [labels.helloBody, "This is the sample panel page."]
        ]
      }
    ]
  };
}
```

Builder locale اولیه را از مسیر می‌خواند و با نگاشت پیش‌فرض `fa` و `en` route می‌سازد. در این نمونه، ماژول فقط descriptor زبان خودش را ارائه می‌کند؛ ثبت localeها و packها با LanguageManager مرکزی است.

## 3. دسته‌بندی و dictionary شناسه‌ها

```js
// Categories/sites-management.category.js
export const sitesManagementCategory = {
  id: "sitesPanelPages",
  labelPath: "modules.sitesPanel.category",
  children: []
};
```

```js
// Dictionary/controllers/ControllerId.js
export const SitesControllerId = Object.freeze({
  HEADER: "sites-header",
  HOME: "sites-home",
  HELLO_WORLD: "sites-hello-world"
});
```

```js
// Dictionary/controllers/index.js
import {HomeController} from "../../controllers/Home.controller";
import {HelloWorldController} from "../../controllers/HelloWorld.controller";
import {HeaderController} from "../../controllers/Header.controller";
import {SitesControllerId} from "./ControllerId";

export const sitesPanelControllerDictionary = Object.freeze({
  [SitesControllerId.HEADER]: HeaderController,
  [SitesControllerId.HOME]: HomeController,
  [SitesControllerId.HELLO_WORLD]: HelloWorldController
});

export {SitesControllerId};
```

```js
// Dictionary/index.js
import {SitesControllerId} from "./controllers/ControllerId";

export const sitesPanelDictionary = Object.freeze({
  controllerId: SitesControllerId,
  paramId: {}
});
```

دسته‌بندی ماژول به درخت مرکزی اضافه می‌شود. controllerها در dictionary شناسهٔ ثابت دارند و routeها همین شناسه‌ها را به reference تبدیل می‌کنند؛ لازم نیست entrypoint به جزئیات registration هر controller بپردازد.

## 4. Controller classها

```js
// controllers/Header.controller.js
import {ModulePageController} from "../../../../../ComponentManager/Controllers/ModulePage.controller";
import {sitesManagementCategory} from "../Categories/sites-management.category";
import {SitesControllerId} from "../Dictionary/controllers/ControllerId";

export class HeaderController extends ModulePageController {
  constructor() {
    super(SitesControllerId.HEADER);
  }

  getTitleKey() {
    return (context) => context.labels.modules.sitesPanel.headerTitle;
  }

  getCategoryDefinition() {
    return sitesManagementCategory;
  }

  setContent(context) {
    const {reactiveElement, language, labels} = context;
    return reactiveElement.section({
      children: [reactiveElement.b({children: [language.t(labels.modules.sitesPanel.headerTitle)]})]
    });
  }
}
```

```js
// controllers/Home.controller.js
import {ModulePageController} from "../../../../../ComponentManager/Controllers/ModulePage.controller";
import {sitesManagementCategory} from "../Categories/sites-management.category";
import {SitesControllerId} from "../Dictionary/controllers/ControllerId";

export class HomeController extends ModulePageController {
  constructor() {
    super(SitesControllerId.HOME);
  }

  getTitleKey() {
    return (context) => context.labels.modules.sitesPanel.homeTitle;
  }

  getCategoryDefinition() {
    return sitesManagementCategory;
  }

  setContent(context) {
    const {reactiveElement, language, labels} = context;
    return reactiveElement.section({
      children: [
        reactiveElement.b({children: [language.t(labels.modules.sitesPanel.homeTitle)]}),
        reactiveElement.p({children: [language.t(labels.modules.sitesPanel.homeBody)]})
      ]
    });
  }
}
```

```js
// controllers/HelloWorld.controller.js
import {ModulePageController} from "../../../../../ComponentManager/Controllers/ModulePage.controller";
import {sitesManagementCategory} from "../Categories/sites-management.category";
import {SitesControllerId} from "../Dictionary/controllers/ControllerId";

export class HelloWorldController extends ModulePageController {
  constructor() {
    super(SitesControllerId.HELLO_WORLD);
  }

  getTitleKey() {
    return (context) => context.labels.modules.sitesPanel.helloTitle;
  }

  getCategoryDefinition() {
    return sitesManagementCategory;
  }

  setContent(context) {
    const {reactiveElement, language, labels} = context;
    return reactiveElement.section({
      children: [
        reactiveElement.b({children: [language.t(labels.modules.sitesPanel.helloTitle)]}),
        reactiveElement.p({children: [language.t(labels.modules.sitesPanel.helloBody)]})
      ]
    });
  }
}
```

هر controller به قرارداد پایهٔ مرکزی پاسخ می‌دهد: metadata، دسته‌بندی، و محتوای `ReactiveElement`. لازم نیست controller خودش `RequestState` بسازد یا Widget را صدا بزند؛ `ControllerManager` محتوای ساخته‌شده را در response استاندارد قرار می‌دهد.

## 5. تعریف routeها

```js
// routes/index.js
import {PageManager} from "../../../../../ComponentManager/Basic/Pages/PageManager";
import {CenterControllerId} from "../../../../../ComponentManager/Dictionary/controllers";
import {SitesControllerId} from "../Dictionary/controllers";

export const sitesPanelRoutes = [
  (context) => {
    const homePage = new PageManager("sites-panel-home")
      .path("sites-panel")
      .titleKey(() => context.labels.modules.sitesPanel.homeTitle)
      .slots({header: context.controller(SitesControllerId.HEADER)})
      .main(context.controller(SitesControllerId.HOME))
      .sidebar(context.controller(CenterControllerId.MODULE_SIDEBAR));

    homePage.addPage(
      new PageManager("sites-panel-hello")
        .path("hello-world")
        .titleKey(() => context.labels.modules.sitesPanel.helloTitle)
        .slots({header: context.controller(SitesControllerId.HEADER)})
        .main(context.controller(SitesControllerId.HELLO_WORLD))
        .sidebar(context.controller(CenterControllerId.MODULE_SIDEBAR))
    );

    return homePage.build(context);
  }
];
```

چون `.language(...)` فعال است، `sites-panel` مسیر ریشهٔ محلی‌شدهٔ ماژول است و مسیر فرزند نسبت به آن ساخته می‌شود. `PageManager` شناسهٔ controller را از registry resolve می‌کند؛ renderer صفحه و `ComponentWidget` را PageController مرکزی فراهم می‌کند.

## مسیر اجرای برنامه

```text
StandardModuleBuilder.start()
  ├── Consumer + ComponentContext
  ├── LanguageManager و locale مسیر
  ├── CategoryManager + ControllerRegistry
  ├── کلاس‌های ControllerBase → ControllerManager
  ├── PageManager tree → route registry
  └── PageController + router + diagnostics + dispose
```

## تفاوت این لایه با API مستقیم

در این نسخه، entrypoint کوتاه و ماژول‌محور است؛ زبان، دسته‌بندی، شناسه‌ها، controller classها و route tree در فایل‌های مشخص جدا شده‌اند. Context مشترک هم سرویس‌های consumer، زبان، navigation، framework و event runtime را به controller می‌رساند. builder چرخهٔ ثبت و mount را مدیریت می‌کند و در Diagram یک لایهٔ تشخیص صفحهٔ خالی و خطاهای رندر هم دارد.

این `StandardModuleBuilder` و پوشهٔ `ComponentManager` کد داخلی پروژهٔ Diagram هستند و در این شکل از API عمومی package وارد نمی‌شوند. برای استفاده در یک پروژهٔ مستقل، باید این الگوی orchestration را داخل برنامهٔ مصرف‌کننده پیاده کرد یا بعداً آن را به یک API عمومی و مستقل تبدیل کرد؛ صرف نصب `component-manager` این کلاس‌های Diagram را در اختیار مصرف‌کننده قرار نمی‌دهد.
