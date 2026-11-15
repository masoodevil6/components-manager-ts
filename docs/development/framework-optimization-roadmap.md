# نقشه‌راه توسعه: بهینه‌سازی Framework، API بارگذاری تنبل و آمادگی MCP

**وضعیت:** معیارهای مرحله‌های ۱ تا ۷ و گیت بازتأیید نهایی پاس شده‌اند؛ شواهد تازه‌ی ممیزی ۷۵ کامپوننت، manifest و تست‌های مرتبط در Run 143 ثبت است. اصلاح preview در Runهای 144 و 145 تأیید شد. ممیزی تولیدی Run 146 هر ۵۵ سقف bundle را پاس کرد؛ Framework root برابر ۴۵۸٫۴ تا ۴۵۸٫۶ KiB gzip است و سقف ۵۱۲ KiB دارد. Run 147 سنجش Chrome را بین Vite development و Consumer production تفکیک کرد: Framework root در production میانه‌ی ۴۶۳ KiB و در development حدود ۱۸٬۱۱۳٫۹ KiB انتقال داشت. مرحله‌ی بازی در محدوده‌ی فعلی باقی نمانده است.  
**تاریخ ثبت:** ۱۵ نوامبر ۲۰۲۶  
**سند ثبت نتایج اجرا:** [`performance-optimization-run-log.md`](../../performance-optimization-run-log.md)

## هدف

این سند مبنای توسعه‌ی باقی‌مانده‌ی کتابخانه است. سه خروجی باید با هم کامل شوند:

1. بستن مرحله‌ی اولیه‌ی بهینه‌سازی با اندازه‌گیری تولیدی و معیار پایان مشخص.
2. افزودن API بارگذاری تنبل کامپوننت از مسیر دسته‌بندی Framework، بدون شکستن API هم‌زمان فعلی.
3. نوشتن مستندات مصرف‌کننده و قرارداد ماشین‌خوانی که بعداً بتوان از آن برای ساخت MCP استفاده کرد.

این سند تصمیم‌ها، مراحل و معیارهای پذیرش را نگه می‌دارد. فایل run log فقط تغییرات واقعاً انجام‌شده، اندازه‌گیری‌ها و نتیجه‌ی بررسی هر مرحله را ثبت می‌کند؛ برنامه را به run log اضافه نمی‌کنیم.

## وضعیت فعلی

- ورودی اصلی `component-manager` در `src/index.ts`، namespace کامل `Framework` را از `src/framework` export می‌کند. این مسیر برای سازگاری مصرف‌کنندگان فعلی می‌ماند و ورودی سبک API جدید نخواهد بود.
- `component-manager/lazy` ورودی سبک و سازگار `loadComponent(slug)` را نگه می‌دارد؛ facade دسته‌بندی در `component-manager/lazy/framework` منتشر می‌شود. generator از exportهای موجود، درخت typed با ۱۱۲ مسیر برای ۷۵ کامپوننت می‌سازد؛ `Framework.UI.Category.UI.Contents.Table.load()`، metadata سبک و cache/retry مشترک دارد.
- ورودی‌های متمرکز `component-manager/components/<slug>` از پایلوت هشت‌کامپوننتی در `config/focused-components.json` ساخته می‌شوند.
- ورودی‌های مستقل آیکون و خروجی declarationها در build فعلی بررسی می‌شوند.
- Run 135 در run log یک مقایسه‌ی تولیدی محلی برای root و Button متمرکز ثبت کرده است. آن اعداد یک نمونه برای هر مسیرند و معیار آماری نهایی محسوب نمی‌شوند.
- اجرای `npm run perf:consumer` در Run 136 گراف‌های build تولیدی consumer را برای همه‌ی سناریوها بازتولید کرده است. این baseline ایستا است و جایگزین اجرای مرورگر با چند تکرار نیست.
- manifest versioned در بسته‌ی lazy، schema آن، props schema توصیفی، methods/events، example IDs و مسیرهای category تولید می‌شوند؛ MCP server عمداً ساخته نمی‌شود.

## وضعیت پیشرفت

- **مرحله‌ی ۱، baseline build-graph:** انجام شد؛ نتایج تازه در Run 136 ثبت شده‌اند.
- **مرحله‌ی ۱، baseline و مرورگر production:** انجام شد؛ برای root، focused، lazy shell و نخستین Table، دو warm-up و پنج اجرای cold ثبت شده‌اند. resource count مطابق صفحه‌ی dashboard، بدون شمردن document، محاسبه شده است. بیشینه‌ی مشاهده‌شده: DOM Ready برابر ۳۳۸٫۹ ms، Page Load برابر ۴۲۱٫۲ ms، transfer برابر ۴۷۳٬۱۶۷ بایت و ۲۳ resource؛ هر چهار مقدار زیر سقف فعلی ماندند. جزئیات در Run 138 است.
- **مرحله‌ی ۲، facade و درخت دسته‌بندی typed:** انجام شد؛ ۳ تست loader، typecheck و smoke test از tarball پاس شدند. API دسته‌بندی entry مستقل دارد تا loader قدیمی بی‌جهت بزرگ نشود.
- **مرحله‌ی ۳، راهنمای lazy و manifest ماشین‌خوان MCP:** انجام شد؛ راهنمای مصرف‌کننده، schema و manifest نسخه‌دار تولید و از محتوای tarball اعتبارسنجی شدند. MCP server جزو این خروجی نیست.
- **مرحله‌ی ۴، بررسی تولیدی و بستن بهینه‌سازی اولیه:** انجام شد؛ build مصرف‌کننده، ۵۳ سقف باندل، audit جداگانه‌ی هر ۷۵ component و بررسی نهایی تغییرات پاس شدند.
- **مرحله‌ی ۵، API مستقل بارگذاری آیکون‌ها:** انجام شد؛ API دسته‌بندی typed، manifest/schema، تست tarball و بودجه‌ی مستقل bundle پیاده شد. facade برابر ۷٫۵ KiB gzip و بیشینه‌ی گراف facade+یک آیکون ۱۷٫۵ KiB gzip شد؛ ۱۲۸ subpath و ۱۳۹ leaf بررسی شدند. شواهد در Run 139 هستند.
- **مرحله‌ی ۶، گراف اولیه‌ی Framework هم‌زمان:** انجام شد؛ گراف consumer در build تازه ۲٬۵۴۶٫۸ تا ۲٬۵۴۷٫۳ KiB خام و ۴۵۸٫۱ تا ۴۵۸٫۳ KiB gzip است. ریشه‌ی warningهای mixed import به export استاتیک رجیستری آیکون و چند runtime مشترک در کنار loaderهای تعویقی رسید. کاهش امن دیگری که API هم‌زمان `Framework` را حفظ کند پیدا نشد؛ در عوض سقف ۹ سناریوی root از ۷۰۰ به ۵۱۲ KiB کاهش یافت و هر ۵۳ سقف bundle پاس شد. شواهد در Run 140 است.
- **مرحله‌ی ۷، consumer مرورگری API آیکون lazy:** انجام شد؛ صفحه‌ی production با بودجه‌ی اولیه‌ی ۲۴٫۳/۳۲ KiB gzip و گراف آیکون درخواستی ۶٫۹/۲۰ KiB gzip ساخته و در Chrome سنجیده شد. پنج اجرای cold پس از دو warm-up همه‌ی سقف‌ها را پاس کردند؛ پس از کلیک ۸٬۵۶۸ بایت در سه resource دریافت شد و FileApplication با چهار path رندر شد. جزئیات در Run 142 است.
- **گیت بازتأیید نهایی، Run 143:** ممیزی تازه‌ی هر ۷۵ ورودی component پاس شد؛ هیچ ورودی focused شامل example code یا full component registry در گراف اولیه نیست. بررسی manifest (۷۵ کامپوننت/۱۱۲ مسیر)، ۱۰ تست loader/icon/Button/reactive و `git diff --check` نیز پاس شدند. Build، consumer production، ۵۵ بودجه و اندازه‌گیری Chrome از Run 142 معتبرند و در این گیت تکرار نشدند. همه‌ی معیارهای نقشه‌راه فعلی بسته‌اند؛ کارهای بعدی به هدف و معیار پذیرش تازه نیاز دارند.
- **رفع ایراد preview پس از پذیرش، Run 144:** انتخاب سناریوی پروژه‌ی داخلی اکنون برای هر بارگذاری query یکتا می‌فرستد تا iframe سند قبلی را نگه ندارد. صفحات نماینده در Chrome به marker `ready` رسیدند و اجرای measurement برای CustomForm RUN کامل شد؛ ۲۷ مسیر HTML نیز از proxy با HTTP 200 پاسخ دادند. این اصلاح نگه‌داری است و مرحله‌ی جدیدی به نقشه‌راه اضافه نمی‌کند.
- **هم‌ترازی preview با Consumer، Run 145:** سناریوهای موجود از همان APIهای public پکیج در `inside-project/consumer` استفاده می‌کنند؛ host سرور اصلی Vite اکنون مثل Consumer به `127.0.0.1` مقید است تا URLهای Performance روی loopback IPv4 و proxy همان-origin کار کنند. سناریوی lazy Table در صفحهٔ اصلی به marker `ready` رسید و جدول را رندر کرد. این اصلاح نگه‌داری است و مرحله‌ی جدیدی به نقشه‌راه اضافه نمی‌کند.
- **بازسنجی عملکرد Consumer، Run 146:** همهٔ ۵۵ سقف gzip دوباره با buildهای مجزای production پاس شدند. گراف اولیهٔ Framework root حدود ۴۵۸٫۴–۴۵۸٫۶ KiB و ورودی‌های focused متداول ۸٫۱–۳۴٫۱ KiB هستند؛ استفاده از آیکون کامل Framework همچنان می‌تواند گراف focused را به ۴۸۰٫۳ KiB برساند. این بازسنجی استاتیک است و جای نمونه‌برداری مرورگر production را نمی‌گیرد.
- **تفکیک سنجش development و production، Run 147:** برای Consumer مسیر preview تولیدی با پاسخ‌های `no-store` اضافه شد و Performance اکنون منبع build را نشان می‌دهد. اجرای پنج‌بارهٔ Framework root در Chrome حدود ۴۶۳ KiB در production و ۱۸٬۱۱۳٫۹ KiB در development ثبت کرد؛ درخواست `runtime` تبدیل‌شدهٔ Vite به‌تنهایی ۱۷٬۹۲۲٫۸ KiB بود. عدد ۱۸ MiB مربوط به ابزار توسعه است و نباید با حجم انتقال production یا بودجهٔ انتشار سنجیده شود.

معیارهای پایان مرحله‌ی ۶ عبارت‌اند از: اندازه‌گیری دوباره‌ی گراف consumer root از build تولیدی؛ ردیابی warningهای mixed import تا export و مصرف‌کننده‌ی منبع؛ حفظ API هم‌زمان در نبود راه کاهش امن؛ ثبت سقف root با حاشیه‌ی اندازه‌گیری‌شده؛ و پاس‌شدن build و همه‌ی سقف‌های bundle. هر پنج مورد در Run 140 تأیید شدند.

معیارهای پایان مرحله‌ی ۷ عبارت‌اند از: خروج FileApplication و آیکون‌های نامرتبط از گراف اولیه؛ رندر واقعی پس از `.load()` در consumer تولیدی؛ پاس‌شدن بودجه‌ی اولیه/درخواستی و سقف‌های مرورگر در دو warm-up و پنج اجرای cold؛ و ثبت نتیجه در run log. همه‌ی این موارد در Run 142 پاس شدند. وقتی آیکون lazy برچسب پایدار داشته باشد و کنار متن دکمه قرار بگیرد، Button از renderer سبک استفاده می‌کند و SVG را برای فناوری کمکی پنهان می‌کند؛ نام دکمه از متن قابل‌مشاهده می‌آید. در مسیر عمومی سازنده‌ی آیکون، کلید ترجمه همچنان مقدم است و برچسب metadata به‌عنوان fallback موجود است.

در وضعیت فعلی، ورودی هم‌زمان root برای سازگاری همه‌ی namespaceهای عمومی را در دسترس می‌گذارد و به همین دلیل حدود ۴۵۸ KiB gzip دارد. برای بار اولیه‌ی کوچک باید مصرف‌کننده از `component-manager/lazy/framework` یا ورودی‌های focused/lazy استفاده کند؛ تبدیل خود root به lazy بدون تغییر رفتار ممکن نیست. بودجهٔ bundle فقط JavaScript را می‌سنجد و جای اندازه‌گیری مرورگر را نمی‌گیرد؛ Run 147 هم مسیر production را جداگانه در مرورگر اندازه گرفته است. Development Vite برای عیب‌یابی مناسب است و معیار حجم انتشار نیست.

## تصمیم‌های فنی

### API عمومی

ورودی سازگار `component-manager/lazy` فقط loader فعلی `loadComponent(slug)` را نگه می‌دارد. facade دسته‌بندی از ورودی مستقل `component-manager/lazy/framework`، export جدید `Framework` را می‌دهد و نباید `src/framework` یا barrel کامل دسته‌بندی‌ها را به‌شکل ایستا import کند. این جداسازی با شواهد budget انجام شد: وقتی هر دو API در یک entry بودند، دو سقف loader قدیمی رد می‌شدند.

نمونه‌ی هدف برای مصرف‌کننده:

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const TableFactory = await Framework.UI.Category.UI.Contents.Table.load();
const table = TableFactory({prop_data: []});
document.querySelector("#app")!.append(table.getElement());
```

`load()` باید factory تایپ‌شده‌ی هم‌ارز factory فعلی را برگرداند. پس از `await`، ساخت نمونه و استفاده از instance هم‌زمان می‌ماند. بارگذاری factory و ساخت instance دو مرحله‌ی جدا هستند.

### درخت دسته‌بندی و loader

- مسیرهای عمومی مثل `UI.Category.UI.Contents.Table` با generator به slug پایدار، مثل `table`، نگاشت می‌شوند؛ مسیرهای alias هم حفظ می‌شوند.
- mapping باید از رجیستری و ساختار دسته‌بندی موجود تولید شود؛ برای هر کامپوننت wrapper دستی نوشته نمی‌شود.
- facade سبک نباید برای ساخت درخت خود ماژول‌های کامپوننت یا barrelهای eager را اجرا کند.
- بارگذاری‌های هم‌زمان یک کامپوننت Promise مشترک می‌گیرند؛ خطا از cache حذف می‌شود تا retry ممکن باشد و مسیر ناشناخته پیام واضح دارد.
- `.info` سبک شامل `id`, `name`, `version`, slug و مسیر category است، بدون بارگذاری runtime کامپوننت.

### مرز سازگاری

API هم‌زمان فعلی برای پروژه‌های موجود حفظ می‌شود. برای API دسته‌بندی lazy، مصرف‌کننده باید `Framework` را از `component-manager/lazy/framework` وارد کند؛ loader مبتنی بر slug همچنان از `component-manager/lazy` در دسترس است. import ورودی root پیش از آن، گراف کامل فعلی را وارد می‌کند و مزیت بارگذاری اولیه‌ی سبک را از بین می‌برد.

loader آیکون‌ها خانواده‌ی مستقلی است و در مرحله‌ی بعد از تثبیت loader کامپوننت‌ها توسعه می‌یابد. این مرحله نباید با افزودن loader آیکون، دامنه‌ی کار کامپوننت‌ها را نامحدود کند.

## مراحل توسعه

### مرحله‌ی ۱: تثبیت baseline و بودجه‌ها

اندازه‌گیری از build تولیدی و بسته‌ی واقعی در پروژه‌ی مصرف‌کننده انجام شود. سناریوها در محیط یکسان، با cache سرد و مسیرهای جدا اجرا شوند. برای هر سناریو دو اجرای warm-up و پنج اجرای ثبت‌شده داشته باشیم و median و p95 را گزارش کنیم.

دو خانواده‌ی اندازه‌گیری از هم جدا باشند:

- **بار اولیه‌ی پوسته:** DOM Ready، Page Load، transfer و تعداد resourceها پیش از درخواست کامپوننت.
- **بارگذاری تنبل:** زمان و transfer اضافه‌ی نخستین `Table.load()`، resourceهای تازه، نتیجه‌ی instantiate، و بارگذاری دوباره‌ی همان factory.

برای پوسته‌ی مصرف‌کننده، بودجه‌های فعلی داشبورد معیارند: DOM Ready حداکثر ۵۰۰ ms، Page Load حداکثر ۱۰۰۰ ms، transfer حداکثر ۵۱۲ KiB و حداکثر ۳۰ resource. در اجرای Chrome، حتی بیشینه‌ی مشاهده‌شده از پنج اجرای هر سناریو نیز برای هر چهار معیار در محدوده بود. این آمار روی build تولیدی محلی و با `Cache-Control: no-store` گرفته شده؛ paint/FCP/LCP را اندازه نمی‌گیرد.

برای بارگذاری کامپوننت، baseline مسیر مستقیم/focused همان کامپوننت و سقف gzip موجود در `inside-project/consumer/bundle-budget.json` مرجع مقایسه است. آخرین build، پوسته‌ی lazy category را با ۱۰٫۷ KiB gzip و اولین Table را با ۱۰٫۹ KiB اولیه + ۳۳٫۸ KiB graph معوق ثبت کرد؛ سقف‌ها به‌ترتیب ۱۶ و ۳۵ KiB هستند. Chrome در اجرای اولیه‌ی Table میانه‌ی ۴۸٬۸۳۶ بایت و حداکثر ۶۲٬۱۰۴ بایت ثبت کرد؛ درخواست مجدد resource یا بایت اضافه نداشت.

### مرحله‌ی ۲: facade سبک و درخت typed

- facade جدید را در `component-manager/lazy/framework` ارائه کن و `loadComponent` را در `component-manager/lazy` سازگار و سبک نگه دار.
- generator، درخت دسته‌بندی lazy و نگاشت مسیر به slug را تولید کند.
- `.load()`، `.info` سبک و declarationهای TypeScript را از همین منبع بساز.
- برای نمونه‌ی `Table` و سپس برای تمام ۷۵ ورودی loader، تست قرارداد اضافه کن.
- هیچ component class، examples barrel یا کل category runtime نباید در chunk اولیه‌ی facade ظاهر شود.

### مرحله‌ی ۳: مستندات مصرف‌کننده و قرارداد MCP

هم‌زمان با تثبیت API، دو سطح مستند تهیه شود:

1. راهنمای توسعه‌دهنده در `docs/consumers/lazy-framework.md`: نصب، تفاوت دو entry point، CSS، مسیر دسته‌بندی، `load()`، ساخت instance، props/methods، error/retry، cache، TypeScript و مهاجرت از API هم‌زمان.
2. قرارداد ماشین‌خوان در مسیر مستندات MCP و manifest منتشرشده‌ی بسته: نسخه‌ی schema، شناسه‌ی پایدار، slug، مسیر دسته‌بندی، export عمومی، props و schema آن‌ها، methods، events و شناسه‌ی مثال‌ها.

manifest باید از همان registry/generator API ساخته شود تا سند با کد از هم جدا نشود. مستند MCP فعلاً قرارداد discovery و metadata را تعریف می‌کند؛ ساخت MCP server جزو این مرحله نیست. server آینده باید metadata و مثال‌ها را بخواند و ابزارهایی برای جست‌وجو/دریافت قرارداد پیشنهاد دهد؛ اجرای DOM کامپوننت در فرایند MCP فرض نمی‌شود.

### مرحله‌ی ۴: بررسی تولیدی و بستن بهینه‌سازی اولیه

در پروژه‌ی consumer با بسته‌ی packشده ثابت شد که:

- import ورودی lazy باعث دریافت runtime کامل UI نمی‌شود.
- پیش از `Table.load()` کد جدول در chunk اولیه نیست.
- `Table.load()` فقط chunk جدول و وابستگی‌های لازم را می‌آورد، factory درست می‌دهد و instance قابل رندر می‌سازد.
- درخواست مجدد، دانلود تکراری غیرضروری ندارد؛ خطای loader پیام قابل‌فهم دارد و رفتار retry مشخص است.
- الگوی path، typeها و metadata برای همه‌ی loaderهای تولیدشده معتبر است.
- چهار معیار پوسته و اندازه‌گیری بارگذاری تنبل در production ثبت و با بودجه مقایسه شده‌اند.

مرحله‌ی اولیه با پاس‌شدن معیارها، نبود خطای بحرانی package/consumer و ثبت warningهای باقیمانده بسته شد. build هنوز warning شناخته‌شده‌ی importهای استاتیک/داینامیک آیکون‌ها و یک runtime chunk بزرگ در entry root را می‌دهد؛ با این حال اندازه‌ی انتقال فشرده‌شده‌ی مرورگر زیر سقف ۵۱۲ KiB ماند. بهینه‌سازی تک‌کامپوننت از اینجا به بعد فقط با شواهد audit یا regression تازه ادامه می‌یابد.

### مرحله‌ی ۵: API مستقل برای بارگذاری تنبل آیکون‌ها

`component-manager/icons/<slug>` ورودی مستقیم و سازگار باقی می‌ماند. API جدید از entry جداگانه‌ی `component-manager/lazy/icons` ارائه می‌شود تا مصرف‌کننده بتواند آیکون را با نام typed از درخت Framework درخواست کند، بدون import کردن root Framework یا رجیستری کامل آیکون‌ها. شکل هدف:

```ts
import {Framework} from "component-manager/lazy/icons";

const fileApplication = await Framework.Icons.Src.FileApplication.load();
```

درخت API و loaderها باید از exportهای عمومی فعلی آیکون تولید شوند؛ تعریف‌ها و mapping دستی برای هر آیکون نگهداری نشود. `.load()` باید فقط Definition درخواست‌شده را resolve کند، بارگذاری هم‌زمان همان Definition را با Promise مشترک انجام دهد، و پس از خطا امکان retry بدهد. مسیرهای آیکون‌های چندتایی مثل زبان‌های برنامه‌نویسی باید leafهای تایپ‌شده و مستقل داشته باشند. اطلاعات سبک `.info` شامل نام، slug و مسیر عمومی باشد.

معیارهای پایان مرحله:

- entry جدید declaration عمومی، راهنمای مصرف‌کننده و نمونه‌ی کارکردی از tarball واقعی داشته باشد؛ ورودی هم‌زمان فعلی و `component-manager/icons/<slug>` سازگار بمانند.
- facade اولیه هیچ Definition اجرایی آیکونی را بارگیری نکند و gzip آن حداکثر ۱۶ KiB باشد.
- درخواست یک آیکون فقط Definition همان آیکون را به‌علاوه‌ی وابستگی‌های مشترک لازم دانلود کند؛ build graph نبود Definitionهای نامرتبط را assert کند. چون هر Definition به کلیدهای ترجمه‌ی آیکون متصل است، gzip مجموعه‌ی facade اولیه و درخواست بزرگ‌ترین آیکون حداکثر ۲۰ KiB باشد.
- Promise مشترک، retry پس از ردشدن Promise و پاسخ به مسیر ناشناخته تست شوند؛ declarationهای API از یک TypeScript consumer مستقل بررسی شوند.
- manifest بسته فهرست ۱۲۸ ورودی عمومی را نگه دارد؛ هیچ import استاتیک از root Framework در entry جدید ظاهر نشود.
- build بسته، تست‌های loader، tarball consumer و `git diff --check` پاس شوند. این مرحله معیار DOM Ready صفحه نیست، چون loader را به‌تنهایی به صفحه‌ی کاربردی وصل نمی‌کند.

مرحله‌ی ۵ به‌تنهایی ادعای کاهش bundle ورودی root را نمی‌کند. baseline اندازه‌گیری build فعلی برای facade، ۷٫۵ KiB gzip است؛ بزرگ‌ترین درخواست مشاهده‌شده ۱۷٫۵ KiB با احتساب facade و chunk مشترک کلیدهای ترجمه است. گام بعدی باید ابتدا اندازه‌گیری و گراف root را در production تازه ردیابی کند؛ warningهای mixed static/dynamic icon import و runtime chunk بزرگ جداگانه ثبت می‌شوند تا ریشه‌ی آن‌ها اثبات شود.

### مرحله‌ی ۷ (در Run 142 تکمیل شد): اعتبارسنجی مرورگری آیکون lazy در consumer

یک صفحه‌ی consumer واقعی با Button متمرکز و facade مستقل آیکون بساز. تعریف FileApplication نباید در گراف اولیه باشد؛ فقط پس از کلیک درخواست و در Button نمایش داده شود. build graph باید نبود تعریف‌های نامرتبط را assert کند.

معیارهای پایان:

- JavaScript اولیه حداکثر ۳۲ KiB gzip و گراف درخواستی آیکون حداکثر ۲۰ KiB gzip باشد؛ FileApplication از graph اولیه بیرون بماند و definition نامرتبطی مثل FileReload دانلود نشود.
- Chrome با Cache-Control: no-store، دو اجرای warm-up و پنج اجرای cold اندازه‌گیری شود. برای بار اولیه سقف‌های داشبورد رعایت شوند: DOM Ready حداکثر ۵۰۰ ms، Page Load حداکثر ۱۰۰۰ ms، transfer حداکثر ۵۱۲ KiB و حداکثر ۳۰ resource.
- پس از کلیک، transfer افزوده حداکثر ۳۰ KiB و resource افزوده حداکثر ۴ باشد؛ مدت بارگذاری و مقادیر میانه/بیشینه ثبت شوند. برای زمان runtime تا قبل از گرفتن baseline سقف تازه تعریف نشود.
- build مصرف‌کننده، تمام budgetهای فعلی و جدید، نمایش واقعی آیکون و git diff --check پاس شوند.

Run 141 ثبت کرده بود که اندازه‌گیری on-demand باید پس از تکمیل رندر انجام شود؛ شمارش آنجا پیش از ظهور SVG گرفته شده بود و ۷٬۶۵۷ بایت/دو resource را به‌طور ناقص ثبت کرد. در Run 142 capture تا ظهور SVG و pathهای آن منتظر می‌ماند. گراف initial برابر ۲۴٫۳ KiB gzip و گراف درخواست آیکون ۶٫۹ KiB gzip است؛ پس از کلیک ۸٬۵۶۸ بایت در سه resource منتقل می‌شود. همه‌ی ۵۵ سقف bundle و معیارهای Chrome پاس شدند.

## بررسی‌ها و دستورهای پایه

در پایان هر گروه تغییر، بررسی‌های مرتبط اجرا شوند؛ در نقطه‌ی انتشار همه‌ی این موارد لازم‌اند:

```sh
npm run build
npm run verify:packed-consumer
npm run check:lazy-manifest
npm run check:consumer-bundle-budget
npm run audit:components
npm --prefix inside-project/consumer run build
git diff --check
```

همچنین باید تست‌های قرارداد loader، تست type مصرف‌کننده و اندازه‌گیری مرورگر build تولیدی اجرا شوند. اگر commandی به‌دلیل محدودیت محیط اجرا نشد، خطا و روش جایگزین در run log ثبت شود؛ شکست sandbox به‌عنوان شکست محصول گزارش نشود.

## خارج از محدوده‌ی این مرحله

- حذف یا تغییر ناسازگار API هم‌زمان فعلی.
- ساخت یا انتشار MCP server.
- نوشتن mapping دستی برای هر کامپوننت.
- lazy کردن همه‌ی آیکون‌ها، صفحه‌ها و controllerها پیش از تکمیل و اندازه‌گیری loader کامپوننت.
- refactorهای نامرتبط یا بهینه‌سازی کامپوننتی که audit یا آزمون، مسئله‌ای در آن نشان نداده است.

## نحوه‌ی به‌روزرسانی این سند

پس از هر مرحله، وضعیت همین roadmap و تصمیم‌های باز را به‌روزرسانی کن. برای هر اجرای کد، تست و اندازه‌گیری، ورودی تازه‌ای به [`performance-optimization-run-log.md`](../../performance-optimization-run-log.md) اضافه کن. roadmap طرح کار باقی‌مانده را نگه می‌دارد؛ run log شواهد اجرای انجام‌شده را نگه می‌دارد.
