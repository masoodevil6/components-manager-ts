# چشم‌انداز پروژهٔ نمونه با API مستقیم Consumer

این سند یک پروژهٔ کوچکِ فرضی را با API فعلی `component-manager/consumer` ترسیم می‌کند. پروژه و کدها برای مقایسهٔ معماری هستند؛ در این سند برنامه‌ای ساخته یا اجرا نمی‌شود.

## مقایسهٔ موازی با لایهٔ ComponentManager در Diagram

این بخش، دو vision را با ترتیب و مسئولیت‌های یکسان مقایسه می‌کند. نمونهٔ این سند از API عمومی پکیج استفاده می‌کند؛ نمونهٔ [لایهٔ Diagram](./diagram-component-manager.md) از builder و controllerهای داخلی همان پروژه استفاده می‌کند.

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

## پروژهٔ نمونه

یک پنل سادهٔ مدیریت سایت‌ها داریم که:

- فارسی و انگلیسی را پشتیبانی می‌کند؛
- دو مسیر خانه و «سلام دنیا» دارد؛
- header و sidebar مشترک دارد؛
- محتوای هر مسیر را یک controller برمی‌گرداند؛
- `ComponentWidget` پاسخ controller را در صفحه نمایش می‌دهد.

در این الگو، مصرف‌کننده مستقیماً registryهای Consumer را به هم وصل می‌کند. برای نشان‌دادن اختیار این لایه، حتی prefix زبان در URL و تغییر locale نیز در همین entrypoint انجام می‌شود.

## نمونهٔ entrypoint

```ts
import {Consumer, RequestMethod, type RequestState} from "component-manager/consumer";
import {Framework as LazyFramework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const app = Consumer.create({id: "vision.sites-panel"});

const text = app.language.defineKeys("sites-panel", {
  pagesCategory: "categories.pages",
  headerTitle: "shell.header",
  sidebarTitle: "shell.sidebar",
  homeTitle: "pages.home.title",
  homeBody: "pages.home.body",
  helloTitle: "pages.hello.title",
  helloBody: "pages.hello.body"
});

app.language.registerLocale(app.language.Locale.FA_IR);
app.language.registerLocale(app.language.Locale.EN_US);
app.language.registerPacks([
  {
    id: "vision.sites-panel.fa",
    locale: app.language.Locale.FA_IR,
    entries: [
      [text.pagesCategory, "صفحه‌ها"],
      [text.headerTitle, "پنل سایت‌ها"],
      [text.sidebarTitle, "منوی پنل"],
      [text.homeTitle, "خانه"],
      [text.homeBody, "به پنل سایت‌ها خوش آمدید."],
      [text.helloTitle, "سلام دنیا"],
      [text.helloBody, "این صفحهٔ نمونهٔ پنل است."]
    ]
  },
  {
    id: "vision.sites-panel.en",
    locale: app.language.Locale.EN_US,
    entries: [
      [text.pagesCategory, "Pages"],
      [text.headerTitle, "Sites panel"],
      [text.sidebarTitle, "Panel menu"],
      [text.homeTitle, "Home"],
      [text.homeBody, "Welcome to the sites panel."],
      [text.helloTitle, "Hello world"],
      [text.helloBody, "This is the sample panel page."]
    ]
  }
]);

const localeRoutes = [
  {prefix: "fa", locale: app.language.Locale.FA_IR},
  {prefix: "en", locale: app.language.Locale.EN_US}
];

function setLocaleFromPath(path: string) {
  const prefix = path.split("/").filter(Boolean)[0]?.toLowerCase();
  const routeLocale = localeRoutes.find((item) => item.prefix === prefix);
  app.language.setLocale(routeLocale?.locale ?? app.language.Locale.FA_IR);
}

setLocaleFromPath(window.location.pathname);

const category = app.controllers.registerCategories({
  namespace: "sites-panel",
  categories: [{id: "pages", titleKey: text.pagesCategory}]
}).get("pages");

if (!category) throw new Error("The pages controller category was not registered.");

function makePanel(title: string, body: string): HTMLElement {
  const section = document.createElement("section");
  const heading = document.createElement("h1");
  const paragraph = document.createElement("p");
  heading.textContent = title;
  paragraph.textContent = body;
  section.append(heading, paragraph);
  return section;
}

function makeResponse(content: HTMLElement): RequestState {
  return {
    state: null,
    status: true,
    messages: [],
    data: {content},
    source: null,
    sourceAddress: null,
    reference: {
      source: "vision.sites-panel",
      method: RequestMethod.INTERNAL,
      respondedAt: new Date()
    }
  };
}

function makeSidebar(): HTMLElement {
  const nav = document.createElement("nav");
  const currentPrefix = localeRoutes.some(({prefix}) =>
    prefix === window.location.pathname.split("/").filter(Boolean)[0]
  )
    ? window.location.pathname.split("/").filter(Boolean)[0]
    : "fa";

  for (const [titleKey, path] of [
    [text.homeTitle, `/${currentPrefix}/sites-panel`],
    [text.helloTitle, `/${currentPrefix}/sites-panel/hello-world`]
  ] as const) {
    const link = document.createElement("a");
    link.href = path;
    link.textContent = app.language.t(titleKey);
    link.addEventListener("click", (event) => {
      event.preventDefault();
      app.navigate(path);
    });
    nav.append(link);
  }

  return nav;
}

app.controllers.registerMany([
  {
    id: "shared-header",
    titleKey: text.headerTitle,
    category,
    factory: () => makeResponse(makePanel(app.language.t(text.headerTitle), ""))
  },
  {
    id: "shared-sidebar",
    titleKey: text.sidebarTitle,
    category,
    factory: () => makeResponse(makeSidebar())
  },
  {
    id: "home-content",
    titleKey: text.homeTitle,
    category,
    factory: () => makeResponse(makePanel(app.language.t(text.homeTitle), app.language.t(text.homeBody)))
  },
  {
    id: "hello-content",
    titleKey: text.helloTitle,
    category,
    factory: () => makeResponse(makePanel(app.language.t(text.helloTitle), app.language.t(text.helloBody)))
  }
]);

app.pages.registerLayout({
  id: "sites-shell",
  slots: {
    header: "shared-header",
    sidebar: "shared-sidebar"
  }
});

const pages = localeRoutes.flatMap(({prefix, locale}) => {
  const activateLocale = () => {
    app.language.setLocale(locale);
    return true;
  };

  return [
    {
      id: `home-${prefix}`,
      path: `/${prefix}/sites-panel`,
      titleKey: text.homeTitle,
      layout: "sites-shell",
      slots: {content: "home-content"},
      beforeEnter: activateLocale
    },
    {
      id: `hello-${prefix}`,
      path: `/${prefix}/sites-panel/hello-world`,
      titleKey: text.helloTitle,
      layout: "sites-shell",
      slots: {content: "hello-content"},
      beforeEnter: activateLocale
    }
  ];
});

app.pages.registerMany(pages);

const Widget = await LazyFramework.UI.Category.UI.Fetch.Widget.load();
const root = document.querySelector<HTMLElement>("#app");
if (!root) throw new Error("Mount element #app was not found.");

app.mount({
  root,
  controllerRenderer: (route) => Widget({
    ...(route.widgetProps ?? {}),
    prop_controller: route.controller
  }).getElement(),
  routerOptions: {
    notFound: (path) => makePanel("404", `Page not found: ${path}`),
    onError: (error, context) => console.error("Sites panel route failed", context.path, error)
  }
});

window.addEventListener("pagehide", () => app.dispose(), {once: true});
```

## مسئولیت‌هایی که entrypoint خودش مدیریت می‌کند

مصرف‌کننده مستقیماً ترتیب ثبت را کنترل می‌کند: زبان و packها، دسته‌بندی، controllerها، layout، routeها و سپس mount. همچنین پاسخ `RequestState`، ساخت shell صفحه، پیدا کردن locale از URL، renderer مربوط به Widget و رفتار خطای route در همین لایه نوشته شده‌اند.

این روش APIهای عمومی و انعطاف‌پذیری زیادی می‌دهد؛ در عوض، هر پروژه باید این اتصالات و قراردادها را خودش تعریف کند. با رشد پروژه، معمولاً این کدها به فایل‌های جدا برای language، controller registry، page registry و bootstrap تقسیم می‌شوند.

## مسیر اجرای برنامه

```text
Consumer.create
  ├── language keys + locale packs
  ├── controller categories
  ├── controller definitions
  ├── shared page layout + routes
  └── mount(router + ComponentWidget renderer)
```
