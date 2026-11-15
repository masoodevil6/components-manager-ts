# مصرف‌کنندهٔ آزمایشی

این برنامه سناریوهای پایه، Button، ElementCreator، ProgressLinear، JSON Tree، Table، InputListSelector و CustomForm را دارد. هر جفت سناریوی `Framework entry` و `focused entry` همان کامپوننت را با ظاهر، داده و کنش یکسان اجرا می‌کند. برای ساخت کتابخانه و گزارش اندازه‌ی JavaScript اولیه در ریشه به‌ترتیب `npm run build` و `npm run perf:consumer` را اجرا کنید. گزارش هر صفحه را در بیلد جدا می‌سنجد و برای ElementCreator قطعه‌ی تعویقی تنظیمات را هم گزارش می‌کند؛ HTML و CSS در اندازه‌ها شمرده نمی‌شوند.

```ts
import {Button} from "component-manager/button";
import "component-manager/styles.css";

const button = Button({prop_btnTitle: "Save"});
document.body.appendChild(button.getElement());
```

سناریوهای این پوشه برای مقایسهٔ اندازهٔ root/focused/lazy هستند. برای بررسی tarball انتشار و مسیرهای واقعی `exports`، `npm run verify:packed-consumer` را از ریشهٔ مخزن اجرا کنید.

از ریشهٔ مخزن `npm run dev` را اجرا کنید. اگر `consumer` در تنظیم `internalProjects` فایل `package.json` ریشه فعال باشد، سرور آن همراه پروژهٔ اصلی اجرا و هنگام توقف فرمان متوقف می‌شود. برای اجرای جداگانه نیز می‌توانید `npm run dev --prefix inside-project/consumer` را اجرا کنید.

در صفحهٔ Performance از سایدبار مسیر Internal projects → Consumer → سناریوی موردنظر را انتخاب کنید. انتخاب با رفرش حفظ می‌شود. اگر سرور مصرف‌کننده اجرا نباشد یا سناریو آماده نشود، اندازه‌گیری خطا نشان می‌دهد.

برای ساخت خروجی production از `npm run build --prefix inside-project/consumer` استفاده کنید. فایل‌های مشترک بین ورودی‌ها در خروجی build جدا هستند و باید هنگام محاسبهٔ حجم هر سناریو لحاظ شوند. سرور توسعه خروجی کتابخانه را خودکار بازسازی نمی‌کند.

برای سنجش بارگذاری واقعی در مرورگر، از ریشهٔ مخزن `npm run preview:consumer:production` را اجرا کنید؛ این فرمان خروجی JavaScript کتابخانه و برنامهٔ Consumer را می‌سازد و preview بدون cache را روی مسیر `/internal-projects/consumer-production/` راه می‌اندازد. سپس در Performance گزینهٔ `BUILD SOURCE → Production build` را انتخاب کنید. حالت Development server برای اشکال‌زدایی است: Vite ماژول‌های تبدیل‌شده و ابزارهای توسعه را می‌فرستد، بنابراین حجم انتقال آن را با بودجهٔ production مقایسه نکنید.
