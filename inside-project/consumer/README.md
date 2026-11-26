# مصرف‌کنندهٔ آزمایشی

این پروژه سناریوهای Consumer error handling، Button، ElementCreator، ProgressLinear، JSON Tree، Table، InputListSelector و CustomForm را از ورودی اصلی یا loaderهای lazy اجرا می‌کند. برای ساخت کتابخانه و گزارش اندازهٔ JavaScript اولیه، از ریشه به‌ترتیب `npm run build` و `npm run perf:consumer` را اجرا کنید. گزارش هر صفحه را در build جدا می‌سنجد و HTML و CSS را در اندازه‌ها نمی‌شمارد.

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const Button = await Framework.UI.Category.UI.Simples.Button.load();
const button = Button({prop_btnTitle: "Save"});
document.body.appendChild(button.getElement());
```

سناریوهای این پوشه برای مقایسهٔ ورودی root و loaderهای lazy هستند. برای بررسی tarball انتشار و مسیرهای واقعی `exports`، از ریشهٔ مخزن `npm run verify:packed-consumer` را اجرا کنید.

از ریشهٔ مخزن `npm run dev` را اجرا کنید. اگر `consumer` در تنظیم `internalProjects` فایل `package.json` ریشه فعال باشد، سرور آن همراه پروژهٔ اصلی اجرا و هنگام توقف فرمان متوقف می‌شود. برای اجرای جداگانه نیز می‌توانید `npm run dev --prefix inside-project/consumer` را اجرا کنید.

در صفحهٔ Performance از سایدبار مسیر Internal projects → Consumer → سناریوی موردنظر را انتخاب کنید. انتخاب با رفرش حفظ می‌شود. اگر سرور مصرف‌کننده اجرا نباشد یا سناریو آماده نشود، اندازه‌گیری خطا نشان می‌دهد.

برای ساخت خروجی production از `npm run build --prefix inside-project/consumer` استفاده کنید. برای سنجش در مرورگر، `npm run preview:consumer:production` را از ریشه اجرا کنید.
