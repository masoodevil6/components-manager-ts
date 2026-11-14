# نصب و استفاده از بسته

بستهٔ مصرف‌کننده `component-manager` با نسخهٔ اولیهٔ `0.0.1` در قالب ESM ساخته می‌شود. ورودی اصلی، API کامل `Framework` و `ComponentManager` را می‌دهد. برای کاهش کد اولیه می‌توان یک کامپوننت را از ورودی متمرکز آن import کرد.

## نصب از registry

نام بسته در این پروژه unscoped است. آدرس registry مربوط به NPM در Gitea را برای هر فرمان مشخص کنید تا registry سراسری NPM تغییر نکند:

```sh
npm install component-manager --registry=<gitea-npm-registry-url>
```

توکن دسترسی Gitea را در تنظیم محلی کاربر یا secretهای CI نگه دارید و وارد مخزن نکنید. در صورت استفاده از registryهای متفاوت برای وابستگی‌ها و این بسته، می‌توان آدرس registry را در فرمان‌های install و publish جداگانه داد.

## استفاده از API کامل

```ts
import {Framework} from "component-manager";
import "component-manager/styles.css";

const button = Framework.UI.Category.UI.Simples.Button({
  prop_btnTitle: "Save"
});

document.body.appendChild(button.getElement());
```

## استفاده از یک ورودی متمرکز

```ts
import {Button} from "component-manager/button";
import "component-manager/styles.css";

const button = Button({prop_btnTitle: "Save"});
document.body.appendChild(button.getElement());
```

فهرست ورودی‌های متمرکز در [راهنمای focused imports](./focused-component-imports.md) آمده است. مسیر `component-manager/components/<slug>` برای کامپوننت‌های ثبت‌شده نیز در بسته پشتیبانی می‌شود.

`styles.css` ورودی عمومی CSS بسته است. آن را یک‌بار در ورودی برنامه import کنید؛ مسیر فایل داخل `dist/package` جزو API مصرف‌کننده نیست.

## آماده‌سازی و بررسی بسته

از ریشهٔ مخزن:

```sh
npm run build
npm run verify:packed-consumer
npm pack --dry-run
```

`verify:packed-consumer` tarball می‌سازد، محتوایش را در یک پروژهٔ موقت نصب می‌کند و import ورودی کامل، ورودی Button و CSS عمومی را با Vite build می‌کند. این بررسی از aliasهای پروژهٔ کارایی استفاده نمی‌کند.

پوشهٔ `inside-project/consumer` مجموعهٔ سناریوهای مقایسهٔ root/focused/lazy و اندازه‌گیری bundle است. آن را برای بررسی حجم نگه دارید؛ برای سنجش بسته‌ای که واقعاً به مصرف‌کننده می‌رسد، از smoke test بالا استفاده کنید.

## انتشار در Gitea

پیش از انتشار، registry URL واقعی Gitea را برای محیط مقصد مشخص کنید و توکن NPM را در تنظیمات محلی یا CI نگه دارید. انتشار نسخهٔ `0.0.1` با دستور زیر انجام می‌شود:

```sh
npm publish --registry=<gitea-npm-registry-url>
```

این دستور انتشار خارجی انجام می‌دهد؛ صرف آماده‌سازی و اجرای smoke test بسته را منتشر نمی‌کند.
