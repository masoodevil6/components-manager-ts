# راهنمای مصرف‌کنندگان

این بخش راهنمای APIهایی است که برنامه‌های ساخته‌شده با فریم‌ورک مصرف می‌کنند. برای ثبت منابع مستقل هر برنامه از `Framework.Consumer.create({id})` شروع کنید؛ این facade زبان، دسته‌بندی، کنترلر، layout، صفحه و چرخهٔ عمر آن‌ها را کنار هم می‌گذارد.

## راهنماها

- [زبان و کاتالوگ ترجمه](./language.md): تعریف locale، ثبت کاتالوگ چندزبانه، دسته‌بندی ترجمه‌ها و استفاده از کلیدهای تولیدشده.
- [کنترلرها](./controllers.md): ثبت درخت دسته‌بندی، ساخت کنترلر مصرف‌کننده، رندر چند کامپوننت و اتصال آن به workflow.
- [صفحه‌ها و مسیرها](./pages.md): ساخت layoutهای slotمحور، اشتراک و override بخش‌های ثابت، مسیرها، guardها و اتصال آن‌ها به Router.

```ts
const app = Framework.Consumer.create({id: "acme.store"});

// Register app.language keys and packs, then controller categories/controllers.
// Register shared layouts and route-specific slots through app.pages.

app.mount({
  root: document.querySelector<HTMLElement>("#app")!,
  controllerRenderer: (route) => Framework.UI.Fetch.Widget({
    ...(route.widgetProps ?? {}),
    prop_controller: route.controller
  }).getElement()
});

// When this application is removed:
app.dispose();
```

## بسته و ورودی متمرکز کامپوننت‌ها

- [نصب و استفاده از بسته](./package.md): ورودی اصلی، import کامپوننت متمرکز، CSS عمومی و بررسی tarball نسخهٔ آمادهٔ انتشار.
- [انتشار و نصب از Gitea](./install.md): تنظیم NPM Registry، انتشار نسخهٔ بسته، نصب در پروژهٔ مصرف‌کننده و تفاوت آن با push سورس Git.
- [ساخت ورودی‌های مستقل و اندازه‌گیری گراف مصرف‌کننده](./focused-component-imports.md)
- [API دسته‌بندی lazy برای Framework](./lazy-framework.md): بارگذاری تایپ‌شده و on-demand از مسیرهایی مثل `Framework.UI.Category.UI.Contents.Table.load()`.
- [API بارگذاری lazy آیکون‌ها](./lazy-icons.md): درخواست تایپ‌شده‌ی آیکون از مسیرهایی مثل `Framework.Icons.Src.FileApplication.load()` و manifest ماشین‌خوان آن.
- [قرارداد metadata برای MCP آینده](../mcp/component-discovery.md): schema و manifest ماشین‌خوان کشف componentها؛ بدون اجرای MCP server.

شناسه‌های محلی facade را خودکار زیر `id` برنامه scope می‌کند. `dispose()` منابع ثبت‌شدهٔ همان برنامه را پاک می‌کند و ثبت‌های برنامه‌های دیگر را دست‌نخورده می‌گذارد.

برای بررسی بستهٔ واقعی انتشار، `npm run verify:packed-consumer` را اجرا کنید. این بررسی tarball می‌سازد و آن را از مسیر exports عمومی در یک پروژهٔ موقت Vite مصرف می‌کند؛ سناریوهای پوشهٔ `inside-project/consumer` همچنان برای مقایسه و اندازه‌گیری bundle هستند.

