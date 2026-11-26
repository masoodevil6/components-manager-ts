# نقشه‌راه توسعه: بهینه‌سازی Framework، API بارگذاری تنبل و آمادگی MCP

**وضعیت:** Stage 26 در Run 167 تکمیل شد. با metadata تولیدیِ جدا برای هر ریشه، انتخاب `contents` از 61,707 به 5,053 بایت رسید (91.8٪ کمتر) و انتخاب شاخه‌ی `cards` از 12,105 بایت به صفر رسید؛ کد کامپوننت فقط پس از انتخاب خودش درخواست شد. مسیر Confirm/render/dispose و بررسی‌های build، manifest، بودجه، audit و packed consumer پاس شدند. Stage 27 باز است تا مسیرهای باقی‌مانده‌ای که هنوز به RegistryLoader برمی‌گردند با اندازه‌گیری واقعی بررسی شوند.
**تاریخ ثبت:** ۱۸ نوامبر ۲۰۲۶
**سند ثبت نتایج اجرا:** [`performance-optimization-run-log.md`](../../performance-optimization-run-log.md)
**دستورکار ادامه تا انتشار نسخه‌ی اول:** [`consumer-optimization-release-plan.md`](./consumer-optimization-release-plan.md)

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
- **یکپارچه‌سازی API تنبل UI و Icons، Run 148:** entry `component-manager/lazy/framework` هر دو namespace را با شکل `Framework.UI...` و `Framework.Icons...` ارائه می‌دهد و تعریف اجرایی آیکون را تا `load()` به تعویق می‌اندازد. entry مستقل `component-manager/lazy/icons` برای پوسته‌ی کوچک‌تر باقی است. entry ترکیبی در build graph برابر ۳۲٫۷ KiB gzip و گراف درخواستی آیکون ۱۲٫۴ KiB شد؛ هر ۵۷ سقف bundle پاس شدند. در Chrome، پوسته ۴۹٫۰ KiB و ۲۱ resource داشت؛ میانه/بیشینه‌ی DOM Ready برابر ۱۳۷/۱۵۷ ms و Page Load برابر ۱۴۶/۱۵۸ ms بود. جزئیات در run log است.
- **درست‌کردن بستر تست کامپوننت، Run 148:** benchmark و preview اکنون در همان document اجرا می‌شوند؛ نمونه‌ی preview پس از سنجش در بخش «Component preview» قابل مشاهده است. این تغییر خطای cross-document در CustomForm، JSONTree و ElementCreator را برطرف کرد؛ ۱۳ تست کنترلر و سناریوی واقعی CustomForm در Chrome پاس شدند.
- **مرحله‌ی ۹، مسیر مصرف‌کننده و tarball runtime، Run 149:** راهنمای انتخاب entry اضافه شد و مستند focused اکنون تفاوت ۷۵ loader lazy با هشت focused entry منتخب را دقیق می‌گوید. smoke از tarball هر هشت JS و declaration را بررسی می‌کند و در پروژه‌ی موقت Vite مسیر wildcard را build می‌کند؛ اجرای Node/jsdom از همان tarball نیز root و focused Button را می‌سازد، lazy Table را از slug و category resolve می‌کند، آیکون combined را load و componentها را dispose می‌کند. build، smoke، manifest، ۸ تست loader، ۵۷ سقف و diff check پاس شدند. factoryهای دو lazy path در runtime یکی هستند؛ به‌دلیل typeهای private nominal تکرارشده در declarationهای چند entry، assignment TypeScript بین خروجی دو subpath تضمین نشده و در راهنما ذکر شده است.
- **مرحله‌ی ۱۰، جداسازی سورس API مصرف‌کننده، Run 150:** generatorهای UI و Icons اکنون خروجی را جداگانه در `src/consumer/ui` و `src/consumer/icons` می‌سازند و `src/consumer/framework.ts` facade ترکیبی را ارائه می‌دهد. مسیرهای npm، شکل `.load()`، cache/retry و خروجی‌های `dist/package` حفظ شدند. build، declaration، ۹ تست lazy، manifest، smoke از tarball و ۵۷ سقف bundle پاس شدند. گراف category shell/Table بعد از تفکیک به‌ترتیب ۱۹٫۰/۲۰ و ۱۹٫۳/۲۰ KiB gzip است؛ هیچ سقفی رد نشد. سنجش Chrome تکرار نشد چون این مرحله رفتار runtime را تغییر نمی‌دهد.
- **مرحله‌ی ۱۱، ساخت مستقیم نمونه با `load(props)`, Run 151:** leafهای کامپوننت اکنون با آرگومان‌های سازنده lazy load و instance می‌سازند؛ `load()` بدون آرگومان همچنان factory تایپ‌شده می‌دهد و API آیکون ثابت است. پروژه‌ی Consumer و smoke از tarball هر دو مسیر را اجرا می‌کنند. build، ۱۰ تست lazy، manifest، smoke، consumer build و ۵۷ بودجه پاس شدند؛ زمان یا حجم انتقال کمتر نشده و هیچ ادعای سرعتی مطرح نیست.
- **مرحله‌ی ۱۲، سنجش مرورگری چرخه‌ی `load`, Run 152:** Consumer production با `no-store` و Chrome مقایسه شد: `load(props)` در برابر مسیر `load()` سپس factory. برای هر مسیر دو warm-up و پنج cold run ثبت شدند. هر دو حالت 25,725 بایت/۶ منبع اولیه و پس از Table در مجموع 71,744 بایت/۲۳ منبع داشتند؛ گراف deferred Table برابر 46,019 بایت/۱۷ منبع بود. میانه‌ی render مستقیم ۵۸٫۴ ms و factory ۶۱ ms شد؛ این اختلاف کوچک و نویزی است و API جدید را به‌عنوان بهینه‌سازی سرعت اثبات نمی‌کند. repeat load هیچ بایت یا منبع تازه‌ای درخواست نکرد.
- **مرحله‌ی ۱۳، بهینه‌سازی props در مصرف‌کننده، Run 153:** Consumer آزمایشی امکان تنظیم `columnSelector=off` را دارد که به `prop_hasColSelector: false` در همان `Table.load(props)` می‌رسد. روی build production، پنج cold run پس از دو warm-up جدول را رندر کردند و on-demand graph از 46,019 بایت/۱۷ منبع به 31,979 بایت/۱۱ منبع رسید؛ صرفه‌جویی 14,040 بایت (۳۰٫۵٪) و ۶ درخواست (۳۵٫۳٪) است. اندازه‌ی initial page عملاً ثابت ماند. راهنمای lazy API این گزینه را با اندازه‌گیری مستند می‌کند؛ زمان render به‌دلیل نوسان محیطی مبنای ادعای بهبود قطعی نیست.
- **مرحله‌ی ۱۴، ممیزی گراف‌های deferred پرمصرف:** تکمیل در Run 157؛ build graph و درخواست‌های production پس از انتخاب دسته اندازه‌گیری شدند. Charts root یک resource/۰٫۹ KiB و Progress صفر resource تازه افزود. نتیجه، lazy بودن metadata را نشان می‌دهد؛ root Framework همچنان ۴۷۸٫۴–۴۷۸٫۶ KiB gzip است.

معیارهای پایان مرحله‌ی ۶ عبارت‌اند از: اندازه‌گیری دوباره‌ی گراف consumer root از build تولیدی؛ ردیابی warningهای mixed import تا export و مصرف‌کننده‌ی منبع؛ حفظ API هم‌زمان در نبود راه کاهش امن؛ ثبت سقف root با حاشیه‌ی اندازه‌گیری‌شده؛ و پاس‌شدن build و همه‌ی سقف‌های bundle. هر پنج مورد در Run 140 تأیید شدند.

معیارهای پایان مرحله‌ی ۷ عبارت‌اند از: خروج FileApplication و آیکون‌های نامرتبط از گراف اولیه؛ رندر واقعی پس از `.load()` در consumer تولیدی؛ پاس‌شدن بودجه‌ی اولیه/درخواستی و سقف‌های مرورگر در دو warm-up و پنج اجرای cold؛ و ثبت نتیجه در run log. همه‌ی این موارد در Run 142 پاس شدند. وقتی آیکون lazy برچسب پایدار داشته باشد و کنار متن دکمه قرار بگیرد، Button از renderer سبک استفاده می‌کند و SVG را برای فناوری کمکی پنهان می‌کند؛ نام دکمه از متن قابل‌مشاهده می‌آید. در مسیر عمومی سازنده‌ی آیکون، کلید ترجمه همچنان مقدم است و برچسب metadata به‌عنوان fallback موجود است.

در وضعیت فعلی، ورودی هم‌زمان root برای سازگاری همه‌ی namespaceهای عمومی را در دسترس می‌گذارد و در سنجش آخر ۴۵۹٫۴ تا ۴۵۹٫۶ KiB gzip بود. برای بار اولیه‌ی کوچک باید مصرف‌کننده از `component-manager/lazy/framework` یا ورودی‌های focused/lazy استفاده کند؛ تبدیل خود root به lazy بدون تغییر رفتار ممکن نیست. بودجهٔ bundle فقط JavaScript را می‌سنجد و جای اندازه‌گیری مرورگر را نمی‌گیرد؛ Run 147 هم مسیر production را جداگانه در مرورگر اندازه گرفته است. Development Vite برای عیب‌یابی مناسب است و معیار حجم انتشار نیست.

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

1. راهنمای توسعه‌دهنده در `docs/consumers/README.md#lazy-loading`: نصب، تفاوت دو entry point، CSS، مسیر دسته‌بندی، `load()`، ساخت instance، props/methods، error/retry، cache، TypeScript و مهاجرت از API هم‌زمان.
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

const fileApplication = await Framework.Icons.FileApplication.load();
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

### مرحله‌ی ۸: یک API تنبل برای namespaceهای UI و Icons

برای مصرف‌کننده‌ای که هر دو دسته را نیاز دارد، `component-manager/lazy/framework` namespace واحد زیر را ارائه می‌دهد:

```ts
import {Framework} from "component-manager/lazy/framework";

const Table = await Framework.UI.Category.UI.Contents.Table.load();
const iconInfo = Framework.Icons.FileApplication.info;
const iconDefinition = await Framework.Icons.FileApplication.load();
```

این facade باید همچنان metadata سبک را synchronous در دسترس بگذارد، factory یا Definition را فقط با `.load()` resolve کند و Promise loaderهای موجود را به‌اشتراک بگذارد. ورودی مستقل `component-manager/lazy/icons` برای مصرف‌کننده‌ای که فقط آیکون می‌خواهد حفظ می‌شود؛ entry ترکیبی هزینه‌ی اولیه‌ی بیشتری دارد و باید با بودجه‌ی مستقل سنجیده شود.

معیارهای پایان:

- declaration و typeهای entry ترکیبی از build کامل و tarball consumer بگذرند.
- graph اولیه Definition آیکون را وارد نکند؛ پس از درخواست فقط Definition انتخاب‌شده بارگیری شود و Definition نامرتبطی مثل FileReload نماند.
- API combined و entry مستقل آیکون هر دو مستند باشند و نمونه‌ی consumer برای API combined وجود داشته باشد.
- همه‌ی سقف‌های bundle و سنجش مرورگریِ دو warm-up و پنج اجرای cold پاس شوند.
- اجرای واقعی تست کامپوننت در داشبورد، نمونه‌ی رندرشده را نمایش دهد و از document مشترک با benchmark استفاده کند.

Run 148 معیارهای این مرحله را پاس کرد: build کامل و smoke بسته موفق، هر ۵۷ سقف gzip موفق، آیکون FileApplication در سناریوی consumer با چهار درخواست/۱۴٬۵۲۸ بایت پس از کلیک رندر شد، و تست CustomForm در Chrome پنج کنترل را نمایش داد. گراف اولیه‌ی combined facade (۳۲٫۷ KiB gzip) از entry مستقل icons (۲۳٫۲ KiB gzip) بزرگ‌تر است؛ مصرف‌کننده می‌تواند بر اساس نیاز از میان این دو entry انتخاب کند.

### مرحله‌ی ۹: ساده‌کردن انتخاب entry و اعتبارسنجی tarball مصرف‌کننده

**وضعیت: تکمیل در ۱۶ نوامبر ۲۰۲۶.** هدف این مرحله آن است که مصرف‌کننده بداند از کدام entry استفاده کند و راهنماها دقیقاً با package exports ساخته‌شده در build منطبق باشند. هیچ API عمومی تازه‌ای اضافه نمی‌شود.

کارهای مرحله:

- راهنمای مرکزی با ماتریس تصمیم بساز: root هم‌زمان برای سازگاری، ورودی متمرکز برای یکی از ورودی‌های انتخاب‌شده، loader مبتنی بر slug برای مجموعه‌ی کامل، facade دسته‌بندی برای دسترسی typed و lazy، و facade آیکون مستقل برای برنامه‌ی آیکون‌محور.
- مستند focused را با `config/focused-components.json` همگام کن. در حالت فعلی فقط هشت ورودی منتخب build می‌شوند؛ نباید ادعا شود همه‌ی ۷۵ component ورودی focused دارند. اندازه‌های قدیمی این مستند با baseline تولیدی جدید جایگزین شوند.
- آزمون tarball باید تمام ورودی‌های focused تنظیم‌شده را در package بررسی کند، دست‌کم یک مسیر `component-manager/components/<slug>` را واقعاً typecheck و bundle کند و علاوه بر build، loaderهای عمومی package را در DOM آزمایشی اجرا و نتیجه‌ی قابل مشاهده را assert کند.
- مثال packed consumer باید مسیر root، focused wildcard، lazy slug، lazy category، facade ترکیبی UI/Icons و facade مستقل icons را پوشش دهد.

معیارهای پذیرش:

1. `docs/consumers/README.md` راهنمای انتخاب entry را در ابتدای فهرست نشان دهد؛ راهنما برای هر انتخاب import، دسترسی، بارگذاری و trade-off را با exportهای واقعی توضیح دهد.
2. مستندات صریحاً تفاوت ۷۵ loader lazy با هشت focused entry منتخب را بگویند و عدد قدیمی یا گمراه‌کننده‌ای برای اندازه‌ی bundle باقی نماند.
3. smoke از tarball unpack‌شده، فایل‌های JS و declaration تمام focused entryهای پیکربندی‌شده را بررسی کند؛ مسیر wildcard، `.load()` دسته‌بندی، `loadComponent(slug)`، UI/Icons combined و lazy icons standalone در consumer typecheck/build شوند. بارگذاری slug و category در runtime باید به یک factory مشترک برسد؛ سازگاری type هر مسیر جداگانه در TypeScript consumer بررسی شود.
4. runtime smoke از خود tarball حداقل یک root/focused component و یک lazy component را در DOM آزمایشی بسازد، render کند و dispose کند؛ خطا باید exit code غیرصفر بدهد.
5. build کامل، packed-consumer smoke، manifest، تست‌های API lazy، هر ۵۷ بودجه‌ی bundle و `git diff --check` پاس شوند. این مرحله ادعای کاهش حجم entry هم‌زمان root ندارد و سقف‌های عملکرد فعلی را تغییر نمی‌دهد.

### مرحله‌ی ۱۰: جداسازی لایه‌ی سورس Consumer برای بارگذاری تنبل

**وضعیت: تکمیل در ۱۶ نوامبر ۲۰۲۶ (Run 150).** هدف این مرحله، جداکردن سورس API مصرف‌کننده از مسیرهای عمومی framework و از پوشه‌ی عمومی `generated` بود. سورس loaderهای مصرف‌کننده زیر `src/consumer` سازمان‌دهی شد: UI و Icons در پوشه‌های جدا و facade ترکیبی `Framework` در ریشه قرار گرفت. این مرحله فقط ساختار و اتصال build را تغییر داد؛ قرارداد `.load()`، cache/retry و مسیرهای public پکیج تغییر نکردند.

ساختار هدف:

```text
src/consumer/
├── framework.ts
├── ui/
│   ├── framework.ts
│   ├── index.ts
│   ├── <component-slug>.ts
│   └── manifest.json
└── icons/
    ├── framework.ts
    ├── index.ts
    └── manifest.json
```

معیارهای پذیرش:

1. generatorهای UI و Icons فایل‌های فعال خود را زیر `src/consumer/ui` و `src/consumer/icons` تولید کنند؛ facade ریشه، `Framework.UI` و `Framework.Icons` را از دو بخش ترکیب کند.
2. ورودی‌های عمومی `component-manager/lazy/framework`, `component-manager/lazy` و `component-manager/lazy/icons` و فایل‌های خروجی منتشرشده در `dist/package` ثابت بمانند.
3. `.load()` برای UI همچنان factory تایپ‌شده بدهد و `.load()` برای آیکون همچنان Definition بدهد؛ cache، Promise مشترک و retry همان رفتار قبلی را داشته باشند.
4. هیچ ورودی eager از Framework یا registry کامل UI/Icons به گراف اولیه‌ی consumer اضافه نشود؛ اندازه‌ی graphهای lazy از سقف‌های فعلی تجاوز نکند.
5. source manifest و package manifest یکسان بمانند، declarationهای tarball مسیر سورس محلی نداشته باشند و تمام importهای تست/build به ساختار جدید اشاره کنند.
6. build پکیج، تست‌های قرارداد lazy، manifest check، packed-consumer smoke، bundle budgets و `git diff --check` پاس شوند.

این مرحله API جدیدی برای `load(props)` اضافه نمی‌کند. پس از تثبیت جداسازی سورس، مرحله‌ی بعد باید قرارداد مصرف‌کننده برای بارگذاری و ساخت نمونه را با حفظ سازگاری `.load()` فعلی تعریف و در پروژه‌ی `inside-project/consumer` از نظر bundle و مرورگر اندازه‌گیری کند.

### مرحله‌ی ۱۱: ساخت مستقیم کامپوننت از loader مصرف‌کننده

**وضعیت: تکمیل در ۱۶ نوامبر ۲۰۲۶ (Run 151).** هدف، کوتاه‌کردن مسیر عادی مصرف‌کننده از «لود factory، سپس فراخوانی factory» به یک فراخوانی `load(props)` بود، بدون حذف روش قبلی برای مصرف‌کننده‌ای که یک factory را چند بار استفاده می‌کند.

قرارداد هدف:

```ts
const tableEntry = Framework.UI.Category.UI.Contents.Table;
const table = await tableEntry.load({prop_data: [{name: "Ready"}]});
```

`load()` بدون آرگومان همچنان `Promise<Factory>` فعلی را برمی‌گرداند. `load(...factoryArgs)` با آرگومان‌ها، همان factory را به‌صورت lazy دریافت و با همان آرگومان‌ها نمونه‌سازی می‌کند و `Promise<Instance>` می‌دهد. API آیکون بدون تغییر می‌ماند: `icon.load()` همچنان Definition را برمی‌گرداند.

معیارهای پذیرش:

1. امضاهای TypeScript، props/config، methods، identity و نوع instance را از امضای factory همان کامپوننت استنتاج کنند؛ نوع خروجی public نباید به `any` تنزل کند.
2. فراخوانی بدون آرگومان از نظر runtime و TypeScript با API قبلی سازگار بماند؛ فراخوانی با آرگومان‌ها به‌صورت lazy همان کامپوننت را بسازد و هر بار instance مستقل برگرداند.
3. بارگذاری‌های هم‌زمان module همان Promise/factory مشترک فعلی را به‌کار ببرند؛ خطاها همچنان reject شوند و cache امکان retry داشته باشد. Icon `.load()` تغییر رفتار ندهد.
4. سناریوی Consumer از entry عمومی `component-manager/lazy/framework` با `load(props)` کامپوننت را render و dispose کند؛ packed-consumer smoke نیز شکل جدید و مسیر قدیمی factory را typecheck و runtime-test کند.
5. مستندات مثال کوتاه جدید و مسیر factory قابل‌بازاستفاده را توضیح دهند. تمام budgetهای اولیه و deferred فعلی پاس شوند و گراف Table نسبت به Run 150 بزرگ‌تر نشود.
6. تست‌های API loader، TypeScript declaration از tarball، consumer production build، bundle budget و `git diff --check` پاس شوند. چون این مرحله فقط روش فراخوانی همان loader graph را کوتاه می‌کند، ادعای کاهش DOM Ready یا زمان transfer بدون سنجش تازه مطرح نشود.

### مرحله‌ی ۱۲: سنجش مرورگری چرخه‌ی load در Consumer production

**وضعیت: تکمیل در ۱۶ نوامبر ۲۰۲۶ (Run 152).** این مرحله زمان صفحه‌ی اولیه را از درخواست Table پس از رویداد `load` جدا کرد و `load(props)` را با مسیر سازگار factory روی همان build تولیدی Consumer مقایسه کرد. پس از آنکه معلوم شد بعضی importها بعد از اولین دو frame هم می‌آیند، فهرست deferred resourceها تا ۵۰۰ ms سکوت شبکه پایش شد؛ این پنجره فقط برای شمارش کامل graph است و به‌عنوان زمان render گزارش نمی‌شود.

معیارهای پذیرش:

1. سناریوی Consumer دو حالت direct و factory-compatible داشته باشد و markerهای آماده‌شدن factory/instance، رندر در DOM و load تکراری را ثبت کند؛ UI و props در دو حالت یکسان بمانند.
2. production preview با پاسخ `Cache-Control: no-store` برای HTML و JS تأیید و برای هر حالت دو warm-up و پنج cold run پس از navigation تازه گرفته شوند.
3. DOM Ready/Page Load صفحه‌ی اولیه از on-demand load-to-render و graph resources جدا بمانند؛ گزارش median و بیشینه را ارائه کند.
4. Chrome console بدون خطای runtime باشد، جدول واقعاً رندر شود و repeat load منبع/بایت تازه‌ای نگیرد.
5. build پکیج، Consumer production build، ۵۷ bundle ceiling و `git diff --check` پاس شوند.

نتیجه‌ی Run 152: هر دو مسیر در صفحه‌ی اولیه 25,725 بایت/۶ منبع و پس از تکمیل Table در مجموع 71,744 بایت/۲۳ منبع داشتند؛ خود Table پس از درخواست 46,019 بایت/۱۷ منبع دریافت کرد. مسیر direct: DOM Ready میانه/بیشینه 68.9/246.1 ms، Page Load برابر 86.5/270.1 ms و load-to-render برابر 58.4/93.4 ms بود. مسیر factory: DOM Ready برابر 75.7/87.9 ms، Page Load برابر 94.8/113.8 ms، آماده‌شدن factory برابر 52.1/63.2 ms، ساخت instance برابر 3.6/3.9 ms و load-to-render برابر 61.0/92.8 ms بود. در هر دو حالت repeat load صفر بایت و صفر منبع تازه گرفت. تفاوت زمان render کوچک‌تر از آن است که سرعت بیشتر `load(props)` را ثابت کند؛ مزیتش فعلاً کوتاهی API است.

### مرحله‌ی ۱۳: استفاده از props برای حذف قابلیت اختیاری در Consumer

**وضعیت: تکمیل در ۱۶ نوامبر ۲۰۲۶ (Run 153).** هدف، بررسی یک مصرف واقعی از `load(props)` بود: اگر نمونه‌ی Table به انتخاب ستون نیاز ندارد، Consumer آن قابلیت را در config خاموش می‌کند و وابستگی‌هایش نباید بارگیری شوند. مقدار پیش‌فرض عمومی Table دست‌نخورده می‌ماند.

سناریوی `lazy-category-table` پارامتر `columnSelector=off` را به `prop_hasColSelector: false` می‌دهد؛ حالت پیش‌فرض روشن است. دو warm-up و پنج cold run برای حالت خاموش پس از دو warm-up و پنج اجرای حالت روشن با no-store مقایسه شدند. هر دو حالت همان جدول را render کردند و repeat load منبع جدیدی نیاورد. حالت روشن 46,019 بایت در ۱۷ منبع deferred دریافت کرد؛ حالت خاموش 31,979 بایت در ۱۱ منبع. صرفه‌جویی مشاهده‌شده 14,040 بایت (۳۰٫۵٪) و ۶ درخواست (۳۵٫۳٪) است؛ initial transfer در هر دو حدود 25.7 KB و ۶ منبع بود. زمان render نوسان دارد و در این مرحله ادعای سرعت پایدار نمی‌شود. نمونه‌ی مصرف در `docs/consumers/README.md#lazy-loading` مستند شد.

معیارهای پذیرش:

1. Consumer گزینه‌ی روشن/خاموش را در props همان `Table.load(...)` اعمال کند و پیش‌فرض سناریو رفتار فعلی Table را نگه دارد.
2. هر دو حالت در دو warm-up و پنج cold run جدول را render کنند؛ در حالت خاموش گراف input-list-selector درخواست نشود.
3. initial transfer/resource count نسبت به حالت روشن افزایش معنادار نکند و انتقال deferred کمتر شود؛ نتیجه با نام سناریو، بایت و تعداد فایل ثبت شود.
4. مستند API، consumer build، همه‌ی ۵۷ bundle ceilingها و `git diff --check` پاس شوند.

### مرحله‌ی ۱۴: ممیزی گراف‌های deferred پرمصرف — تکمیل در Run 157

ممیزی build graph، شاخه‌ی Charts در ElementCreator را به‌عنوان نامزد انتخاب کرد. تعریف عمومی Charts هر سه گروه را eager وارد می‌کرد؛ registry سبک اکنون metadata ریشه را می‌دهد و Definition گروه را با انتخاب همان شاخه بارگیری می‌کند. گراف Charts پس از بازشدن تنظیمات از ۲۱٫۵ به ۱۲٫۹ KiB gzip رسیده است؛ شاخه‌های جداگانه‌ی `progress`، `monitor` و `charts` در build جاری ۱۵٫۶، ۱۸٫۵ و ۱۸٫۰ KiB هستند. در Consumer production با `no-store`، ۲ warm-up و ۵ cold run، بار اولیه ۴۸۲٫۶ KiB/۵ resource بود. بازکردن تنظیمات ۶ resource/۳٫۸ KiB، انتخاب Charts یک resource/۰٫۹ KiB و انتخاب Progress صفر resource تازه افزود. این مرحله ممیزی و سنجش اولیه را تکمیل می‌کند؛ نتیجه‌ی مرورگر به‌تنهایی کاهش زمان صفحه را اثبات نمی‌کند و component-code در ورودی Framework root از قبل موجود است.

### مرحله‌ی ۱۵: آزمایش یک بهینه‌سازی مبتنی بر شواهد — تکمیل در Run 158

تفکیک Charts و اصلاح مسیر registry پیاده‌سازی شده‌اند. خطای قبلی `ReferenceError: Cannot access 're' before initialization` با import مستقیم Definitionها و مثال‌های Window رفع شد؛ `refreshSettingsTabs` نیز descriptorهای ثابت تب را بازسازی نمی‌کند. گراف Charts پس از تنظیمات از ۲۱٫۵ به ۱۲٫۹ KiB gzip کاهش یافت (حدود ۴۰٪). Run 157 در Consumer production، ۲ warm-up و ۵ cold run ثبت کرد: بازکردن تنظیمات ۶ منبع/۳٫۸ KiB و انتخاب Charts یک منبع/۰٫۹ KiB افزود؛ Progress منبع تازه‌ای درخواست نکرد. زمان اولیه ۴۸۲٫۶ KiB/۵ resource ماند و بهبود DOM Ready/Page Load اثبات نشد.

Run 158 تأیید کرد که در Performance iframe انتخاب Charts، شاخه‌ی `progress` و سپس `componentProgressLinear` از فهرست بازشده قابل انتخاب است. فهرست بسته، placeholder «Choose a component» نشان می‌دهد و به‌تنهایی نشانه‌ی خالی بودن گزینه‌ها نیست. رقابت واقعی بین بارگذاری کامل registry و انتخاب فیلتر دسته‌بندی نیز رفع و با Promise کنترل‌شده آزمون شد. baseline مرورگری قابل بازسازی نبود: build قدیمی Consumer در دسترس نیست و workspace پیش از این اجرا تغییرات staged/unstaged/untracked فراوان داشت. مرحله بر اساس کاهش build graph و پذیرش عملکردی بسته می‌شود؛ هیچ ادعای browser A/B زمانی یا کاهش انتقال کل صفحه مطرح نیست.

**بررسی‌های تازه در Run 157:** build، ۴۶ تست مرتبط، smoke tarball، Consumer production build، manifest برابر ۷۷ کامپوننت/۱۱۵ مسیر، audit همه‌ی ۷۷ ورودی، ۶۰/۶۰ سقف bundle و `git diff --check` پاس شدند. Framework root در build جاری ۴۷۸٫۴–۴۷۸٫۶/۵۱۲ KiB gzip و Lazy Table برابر ۱۹٫۹/۲۰٫۵ KiB است؛ حاشیه‌ی Table حدود ۰٫۶ KiB است. `verify:packed-consumer` در sandbox پیش‌فرض با `spawn EPERM` متوقف شد، اما build، manifest و smoke tarball جداگانه پاس شدند.

### مرحله‌ی ۱۶: گیت انتشار نسخه‌ی اول — تکمیل در Run 158

Build و declarationها، Consumer production build، packed-consumer smoke، manifest برابر ۷۷ کامپوننت/۱۱۵ مسیر، ۶۰/۶۰ سقف bundle، audit و تست‌های مرتبط پاس شدند. اجزای `verify:packed-consumer` جداگانه اجرا شدند چون wrapper در sandbox با `spawn EPERM` متوقف شد.

### مرحله‌ی ۱۷: مصرف آیکون lazy کنار کامپوننت focused — تکمیل در Run 159

یک fixture Consumer با entryهای public `component-manager/components/input-list-selector` و `component-manager/lazy/framework` اضافه شد. selector ابتدا بدون آیکون mount می‌شود و با کلیک، `InputSelectColumn.load()` اجرا و آیکون با `selector.set("prop_icon", icon)` افزوده می‌شود؛ تست jsdom رندر SVG و داده‌ی selector را تأیید می‌کند.

گراف سناریوی جدید ۳۹٫۲ KiB gzip اولیه و ۱۱٫۳ KiB برای درخواست آیکون بود؛ سقف‌های تعیین‌شده ۴۵ و ۱۵ KiB هستند. تعریف InputSelectColumn در initial graph نیست و درخواست آن FileApplication را نمی‌آورد. مقایسه‌ی legacy eager root برابر ۵۰۰٫۱ KiB و focused + icon subpath synchronous برابر ۲۶٫۸ KiB ماند. مسیر unified lazy نسبت به الگوی eager حدود ۹۲٪ گراف اولیه‌ی کوچک‌تری دارد؛ این مقایسه‌ی build است، نه انتقال مرورگر.

**بررسی Run 159:** audit ایزوله‌ی هر ۷۷ کامپوننت پاس شد؛ ۰/۷۷ شامل examples یا full registry در chunk اولیه‌اند. `ComponentInputSize` با ۵۴٫۰ KiB در صدر اندازه‌ی gzip ایزوله است، اما breakdown آن عمدتاً کد shared و ساختاری `ComponentButton`/`ComponentBorder` را نشان می‌دهد؛ بدون پروفایل runtime، حذف این وابستگی‌ها ایمن یا موجه نیست. Consumer graph measurement پاس شد: ۶۲/۶۲ سقف gzip، manifest برابر ۷۷/۱۱۵، Consumer production build و تست render آیکون.

مرحله‌ی ۱۸ در Run 160 تکمیل شد؛ نتیجه و محدودیت مقایسه در همان بخش آمده است.

### مرحله‌ی ۱۸: سنجش مرورگری مسیرهای Consumer — تکمیل در Run 160

هر سه مسیر در Consumer production preview با `no-store` و دو warm-up/پنج اجرای cold سنجیده شدند. زمان‌ها فقط از پنج اجرای cold محاسبه شده‌اند و تعداد resourceها، entryهای سند اصلی را شامل نمی‌شود؛ transfer گزارش‌شده سند را شامل می‌شود.

| مسیر | DOM Ready میانه/بیشینه | Page Load میانه/بیشینه | انتقال اولیه | resourceها |
| --- | ---: | ---: | ---: | ---: |
| `input-list-selector-root` (eager Framework) | ۲۶۵ / ۳۱۲ ms | ۲۶۷ / ۳۱۵ ms | ۴۸۳٫۳ KiB | ۵ |
| `input-list-selector-focused-icon-entry` (focused + icon subpath) | ۱۵۱ / ۱۹۴ ms | ۱۵۳ / ۱۹۶ ms | ۴۷٫۲ KiB | ۲۷ |
| `input-list-selector-focused-lazy-icon` (focused + unified lazy) | ۱۷۲ / ۲۸۸ ms | ۱۷۴ / ۳۲۶ ms | ۶۱٫۶ KiB | ۲۷ |

با capture جداگانه، کلیک برای بارگذاری آیکون ۳ resource و ۱۲٫۲ KiB انتقال اضافه کرد؛ SVG ساخته شد و هیچ warn/error جدیدی در کنسول Chrome ثبت نشد. مسیر lazy در آغاز نسبت به eager حدود ۸۷٪ transfer کمتری داشت، اما نسبت به icon subpath ایستا ۱۴٫۴ KiB و در میانه‌ی DOM Ready حدود ۲۱ ms بیشتر بود. پس برای مصرفی که آیکون را همیشه لازم دارد، این سنجش برتری lazy را نسبت به مسیر focused ایستا نشان نمی‌دهد؛ سود آن فقط وقتی است که درخواست آیکون واقعاً بتواند تا زمان نیاز عقب بیفتد. این داده‌های مرورگر با اندازه‌های gzip build یکی نیستند و ادعای بهبود کلی همه‌ی صفحات نیستند.

### مرحله‌ی ۱۹: ورودی باریک آیکون lazy کنار کامپوننت focused — تکمیل در Run 161

**هدف:** نتیجه‌ی مرحله‌ی ۱۸ نشان داد unified Framework facade برای صفحه‌ای که فقط یک آیکون را lazy می‌خواهد، از مسیر focused + static icon سربار بیشتری دارد. همان سناریوی `InputListSelector + InputSelectColumn` را با public entry `component-manager/lazy/icons` اجرا کن تا UI facade بلااستفاده وارد initial graph نشود.

fixture public `component-manager/components/input-list-selector` و `component-manager/lazy/icons` را مصرف می‌کند؛ selector ابتدا بدون آیکون mount می‌شود و پس از کلیک SVG همان آیکون را روی همان instance می‌گیرد. تست render پاس شد؛ bundle guard نشان داد گراف اولیه ۲۹٫۴ KiB gzip است و آیکون نامرتبط و facade یکپارچه وارد آن نمی‌شوند.

در bundle check همه‌ی ۶۴ سقف پاس شدند. مسیر icon-only برابر ۲۹٫۴/۳۹٫۲ KiB initial و ۵٫۵/۱۱٫۳ KiB deferred بود؛ unified lazy در build جاری ۳۹٫۵ KiB initial و ۱۱٫۳ KiB deferred بود. معیار کاهش برقرار است.

مقایسه‌ی مستقیم Chrome با preview تولیدی `no-store` و ۵۰۰ ms آرام‌شدن resourceها پس از هر صفحه انجام شد؛ دو warm-up کنار گذاشته شدند:

| مسیر | DOM Ready میانه/بیشینه | Page Load میانه/بیشینه | انتقال initial | resourceها | انتقال پس از کلیک |
| --- | ---: | ---: | ---: | ---: | ---: |
| `lazy/icons` | ۱۱۳٫۶ / ۱۱۷٫۴ ms | ۱۴۴٫۵ / ۱۵۹٫۸ ms | ۵۶٫۵ KiB | ۳۱ | ۲ منبع / ۶٬۹۳۴ بایت |
| `lazy/framework` | ۱۲۱٫۹ / ۱۳۱٫۵ ms | ۱۵۵٫۱ / ۱۶۱٫۹ ms | ۷۰٫۷ KiB | ۳۲ | ۳ منبع / ۱۲٬۴۶۳ بایت |

در همین نمونه، icon-only انتقال اولیه را ۱۴٫۲ KiB (۲۰٫۱٪) و انتقال پس از کلیک را ۵٬۵۲۹ بایت (۴۴٫۴٪) کم کرد؛ میانه‌ی DOM Ready برابر ۸٫۳ ms و Page Load برابر ۱۰٫۶ ms پایین‌تر بود. آیکون در هر دو مسیر تا زمان کلیک deferred ماند و Chrome هیچ warning/error ثبت نکرد. اندازه‌های مرورگر را از gzip build جدا نگه دار. Performance dashboard در پورت ۵۱۷۳ پس از reload timeout می‌شد؛ برای این سنجش از همان Consumer production preview روی پورت ۵۱۸۲ و Performance API داخل fixture استفاده شد.

### مرحله‌ی ۲۰: بررسی icon-only lazy از tarball مصرف‌کننده — تکمیل در Run 161

**هدف:** تأیید کنیم مسیر موفق `InputListSelector + component-manager/lazy/icons` بعد از نصب tarball نیز قابل import، typecheck، render و dispose است؛ buildهای داخل مخزن به‌تنهایی این قرارداد انتشار را ثابت نمی‌کنند.

**معیارهای پذیرش:**

1. `verify-packed-consumer.mjs` در consumer smoke از tarball، `component-manager/components/input-list-selector` و `component-manager/lazy/icons` را با هم وارد کند.
2. TypeScript بتواند selector را بدون آیکون بسازد و `LazyIcons.Icons.InputSelectColumn.load()` را به همان instance بدهد؛ Vite build مصرف‌کننده باید موفق شود.
3. runtime smoke از tarball ثابت کند selector ابتدا SVG ندارد و پس از درخواست SVG با viewBox درست و داده‌ی نمونه رندر می‌شود؛ instance با موفقیت dispose شود.
4. `npm run smoke:packed-consumer`، تست مرتبط و `git diff --check` پاس شوند؛ نتایج در Run log ثبت شوند.

Smoke script اکنون typecheck/build می‌کند و در runtime از tarball نصب‌شده `InputListSelector` focused و `LazyIcons.Icons.InputSelectColumn.load()` را ترکیب می‌کند. ابتدا SVG وجود ندارد؛ پس از load، SVG با viewBox `0 0 24 24` و داده‌ی `Name` دیده شد و selector dispose شد. `npm run smoke:packed-consumer` پاس شد؛ tarball برابر ۳٬۰۳۲٬۶۳۸ بایت بود. `node --check scripts/verify-packed-consumer.mjs` نیز پاس شد.

### مرحله‌ی ۲۱: سنجش dynamic import مستقیم آیکون در Consumer — تکمیل در Run 162

**هدف:** چون facade مستقل `lazy/icons` هنوز metadata و loaderهای همه‌ی آیکون‌ها را در graph اولیه دارد، مسیر مستقیم `import("component-manager/icons/<slug>")` را برای آیکونی که فقط پس از تعامل لازم می‌شود با همان fixture مقایسه کن. هدف تصمیم مبتنی بر اندازه‌گیری است؛ API موجود تغییر نکند مگر اینکه داده، نیاز روشن و سازگاری آن را ثابت کند.

**معیارهای پذیرش:**

1. fixture جدید، `InputListSelector` را از loader عمومی `component-manager/lazy` بسازد و فقط پس از کلیک `component-manager/icons/inputSelectColumn` را dynamic import کند؛ آیکون روی همان instance قرار بگیرد.
2. گراف build initial هیچ loader facade آیکون یا Definition آیکون را دربر نگیرد؛ گراف deferred فقط Definition آیکون انتخاب‌شده و وابستگی‌های لازم آن را بگیرد. اندازه‌ی initial و deferred در bundle budget ثبت شود.
3. تست، نبود SVG پیش از تعامل، رندر SVG معتبر و نمونه‌داده پس از تعامل و dispose را بررسی کند؛ build مصرف‌کننده و smoke tarball مسیر public را نیز تأیید کنند.
4. مقایسه‌ی Consumer production با `lazy/icons` در یک preview یکسان، با دو warm-up و پنج cold run، transfer/resource اولیه و delta کلیک را ثبت کند. هیچ ادعای سرعتی بدون نتیجه‌ی سازگار از همین نمونه مطرح نشود.
5. سقف‌های bundle، build/manifest، تست مرتبط، smoke بسته و `git diff --check` پاس شوند؛ تصمیم استفاده از direct subpath یا facade و مرحله‌ی بعد در roadmap/run log ثبت شود.

**نتیجه‌ی اجرا:** در build production، مسیر مستقیم در مقایسه با icon-only facade از ۱۶٫۶ به ۸٫۹ KiB initial gzip و از ۵٫۵ به ۴٫۶ KiB deferred gzip رسید. در Chrome production preview، هر مسیر با دو warm-up و پنج cold navigation سنجیده شد. انتقال اولیه برای مسیر مستقیم ۵۷٬۶۸۸ بایت در ۲۰ resource و برای facade برابر ۶۴٬۳۹۷ بایت در ۲۱ resource بود؛ هر دو بعد از کلیک ۲ resource و ۶٬۹۳۴ بایت انتقال داشتند. median DOM Ready برابر ۷۳٫۵ در برابر ۷۴ ms و median Page Load برابر ۱۰۷٫۶ در برابر ۱۱۱٫۸ ms بود؛ این اختلاف زمان برای نتیجه‌گیری سرعت کافی نیست.

**اعتبارسنجی و محدودیت:** تست direct-icon و icon-only پاس شدند، ۱۱/۱۱ سقف مرتبط آیکون، build پکیج، build Consumer production، manifest با ۷۷ کامپوننت و ۱۱۵ مسیر، packed-consumer smoke و `git diff --check` پاس شدند. اجرای جداگانه‌ی بودجه‌ی کل ElementCreator هنوز روی assertion داخلی مسیر deferred متوقف می‌شود؛ این خطا به مسیر آیکون Stage 21 مربوط نیست و تا رفع آن، نتیجه‌ی گیت کلی بودجه را پاس‌شده گزارش نمی‌کنیم.

### مرحله‌ی ۲۲: بازاعتبارسنجی بودجه‌ها روی مسیر عمومی lazy مصرف‌کننده — تکمیل در Run 163

**هدف:** اختلاف نه سقف deferred گزارش‌شده در Run 162 را بررسی کن. مطمئن شو اندازه‌گیر از همان API عمومی‌ای استفاده می‌کند که مصرف‌کننده نصب می‌کند و مقدارهای مورد مقایسه، graphهای هم‌دامنه باشند؛ سپس کل گیت را روی build تازه اجرا کن.

**معیارهای پذیرش:**

1. fixtureهای کامپوننتی و interaction از مسیر عمومی `component-manager/lazy` ساخته شوند؛ assertionهای dynamic import با کلیدهای loader فعلی نیز کار کنند.
2. سقف‌های changed با graph مسیر عمومی و حاشیه‌ی محدود و مستند تعیین شوند؛ تغییر سقف به‌تنهایی به‌عنوان کاهش حجم یا بهبود سرعت گزارش نشود.
3. کل گیت بودجه، manifest، تست رگرسیون ElementCreator، package build، Consumer production build، smoke از tarball و `git diff --check` پاس شوند.
4. مقدارهای گراف اولیه، deferred و سقف‌های نزدیک به اندازه‌گیری ثبت شوند تا هدف بهینه‌سازی بعدی مشخص باشد.

**نتیجه در Run 163:** هر ۶۵/۶۵ سقف gzip پاس شدند. Rootهای Framework برابر ۴۷۸٫۷ تا ۴۷۸٫۹ KiB در برابر سقف ۵۱۲ KiB بودند؛ ورودی‌های lazy حدود ۸٫۴ تا ۱۸٫۴ KiB gzip داشتند. ElementCreator در graph تنظیمات تجمعی ۱۷۸٫۴ KiB داشت؛ مسیرهای Charts برابر ۳۲٫۵، ۳۶٫۲، ۳۹٫۹ و ۳۸٫۶ KiB در برابر سقف‌های ۳۸، ۴۲، ۴۶ و ۴۵ بودند. مسیر Fetch برابر ۳۵٫۲ KiB در برابر ۴۱، بزرگ‌ترین ورودی آن ۵۰٫۱ در برابر ۵۸، checkbox تنظیمات ۴۰٫۴ در برابر ۴۷، و options menu برابر ۱۶٫۶ در برابر ۲۰ KiB بود. این اندازه‌ها تخمین build gzip هستند، نه transfer مرورگر.

### مرحله‌ی ۲۳: سنجش هزینه‌ی واقعی تعاملات ElementCreator — تکمیل در Run 164

**هدف:** جداکردن بایت‌های واقعی مرورگر از graph تجمیعی Rollup در مسیر Consumer production.

**معیارهای پذیرش:** build production با cache خاموش سنجیده شود؛ دو warm-up و پنج اجرای سرد داشته باشد؛ انتقال اولیه و delta بازکردن Settings از delta فهرست کامپوننت جدا ثبت شود؛ خطاهای Console بررسی شوند؛ هدف مرحله‌ی بعد بر اساس interaction واقعی انتخاب شود.

**نتیجه:** در پنج اجرای سرد روی fixture `element-creator-loaded-lazy.html`، انتقال اولیه ثابت و برابر ۶۲٬۱۰۳ بایت در ۱۹ ورودی منبع بود. DOM Ready median/max برابر ۷۹٫۶/۱۰۳٫۱ ms و Page Load برابر ۱۴۸٫۵/۱۶۲٫۹ ms شد. بازکردن Settings در هر اجرا ۳۷٬۳۳۸ بایت و ۱۵ ورودی منبع داشت؛ زمان median/max برابر ۶۰۷/۷۱۷ ms بود. بازکردن selector کامپوننت با «All» median برابر ۵۰۳٬۹۷۷ بایت، ۱۹۶ ورودی و ۱٬۴۴۹٬۹۹۴ بایت decoded داشت؛ زمان median/max برابر ۱٬۱۱۶٫۲/۱٬۱۳۱٫۶ ms بود. هر پنج اجرا بدون خطای Console تمام شدند. بنابراین target واقعی، بارگذاری eager کل Definitionهای دسته‌بندی برای پرکردن فهرست «All» است؛ بهبود کلی DOM Ready از این داده نتیجه‌گیری نمی‌شود.

### مرحله‌ی ۲۴: کاتالوگ فراداده و بارگذاری فقط کامپوننت انتخاب‌شده — تکمیل در Run 165

**هدف:** جایگزینی بارگذاری همه‌ی Definitionهای دسته‌بندی هنگام بازکردن «All» با کاتالوگ فراداده‌ی تولیدشده؛ loader کامپوننت فقط پس از انتخاب همان گزینه اجرا شود.

**معیارهای پذیرش:**

1. فهرست «All» در ElementCreator با رجیستری فعلی از نظر شناسه/نام و تعداد ورودی‌ها برابر باشد؛ ۱۱۵ مسیر عمومی API به ۷۷ تعریف کامپوننت یکتا نگاشت شوند و هیچ mapping دستی افزوده نشود.
2. بازکردن «All» در Consumer production و `no-store` نسبت به baseline مرحله‌ی ۲۳ حداقل ۷۰٪ بایت انتقالی کمتری داشته باشد و Definition/کد کامپوننت‌ها را پیش از انتخاب درخواست نکند.
3. انتخاب یک کامپوننت، همان کامپوننت را با موفقیت بسازد و نمایش دهد؛ فقط loader همان انتخاب و وابستگی‌های لازم درخواست شوند.
4. بارگذاری دسته‌بندی جزئی، allow-list صریح، کامپوننت انتخاب‌شده‌ی فعلی، خطای loader و dispose بدون regressions بمانند.
5. تست‌های registry و package build، lazy manifest، budget و Consumer production build پاس شوند؛ در preview همان دو warm-up و پنج اجرای سرد ثبت و Console بررسی شود.

**نتیجه در Run 165:** کاتالوگ از 115 مسیر API، 77 تعریف یکتا می‌سازد. در پنج اجرای سرد، بازکردن «All» در مجموع هر بار 5 منبع و 21,714 بایت انتقال / 91,345 بایت decoded داشت؛ در baseline مرحله‌ی ۲۳ این مقدار 196 منبع و 503,977 بایت بود. کاهش انتقال 95.7٪، منابع 97.4٪ و decoded bytes حدود 93.7٪ است. انتخاب ProgressLinear در هر پنج اجرا فقط یک JS chunk، 2,454 بایت انتقال و 6,251 بایت decoded درخواست کرد. خطای Console ثبت نشد.

زمان بازکردن «All» در این نمونه median برابر 1,288.7 ms بود، در برابر 1,116.2 ms baseline؛ بنابراین کاهش حجم به معنی کاهش زمان تعامل نیست و ادعای بهبود سرعت نداریم. انتقال اولیه‌ی فعلی 69,690 بایت / 23 منبع است، در حالی که baseline قبلی 62,103 / 19 بود؛ این مقایسه بین buildهای متفاوت است و علت اختلاف مشخص نشده، پس ادعای بهبود initial load هم نداریم. در صفحه‌ی مرورگر پس از انتخاب، property editor هنوز placeholder «Loading property controls...» نشان می‌داد؛ اعمال نهایی انتخاب در همان fixture تأیید نشد و برای Stage 25 ثبت شده است.

تست registry پاس شد (9/9)، بودجه‌های مرتبط با ElementCreator پاس شدند (29/29) و اجرای کامل budget پس از اصلاح تطبیق دقیق loader کلید `table` پاس شد (66/66؛ گراف Table برابر 33.1/35 KiB). خطای قبلی 39.5 KiB ناشی از شمردن اشتباه loader هم‌نام `table-responsible` بود؛ سقف تغییر نکرد. Package build، Consumer production build و manifest 77/115 در اجرای Stage 24 پاس شدند.

### مرحله‌ی ۲۵: تأیید مسیر دسته‌بندی، property editor و اعمال انتخاب — تکمیل در Run 166

**هدف:** پس از سبک‌شدن فهرست «All»، روشن شود انتخاب دسته‌بندی، بازشدن property editor و Confirm چه منابعی درخواست می‌کنند و آیا کامپوننت انتخاب‌شده واقعاً در fixture مصرف‌کننده نمایش داده می‌شود.

**معیارهای پذیرش:**

1. در Consumer production با `no-store`، baseline صفحه، بازکردن Settings، انتخاب category/branch، بارگذاری property controls و Confirm جداگانه اندازه‌گیری شوند؛ دو warm-up و پنج اجرای سرد ثبت شوند.
2. انتخاب category فقط loader شاخه‌ی لازم را درخواست کند؛ رفتار category filter، allow-list و انتخاب فعلی بدون regression بماند.
3. پس از انتخاب «Props»، placeholder بارگذاری به controls واقعی یا پیام خالی مناسب تبدیل شود؛ خطای Console ثبت نشود.
4. Confirm در fixture، کامپوننت انتخاب‌شده را واقعاً نمایش دهد و مسیر dispose بدون خطا تمام شود.
5. تست‌های ElementCreator و budgetهای مرتبط، package build، Consumer production build، manifest و `git diff --check` پاس شوند؛ اندازه‌های browser و هر محدودیت با جزئیات ثبت شوند.

این مرحله ابتدا باید مسیر فعلی را به‌صورت قابل‌تکرار اندازه بگیرد؛ تنها اگر browser یا test شواهدی از مشکل بدهد، همان مشکل با تغییر حداقلی اصلاح شود.

**نتیجه در Run 166:** با دو warm-up و پنج اجرای سرد، fixture مصرف‌کننده در حالت no-store آزمایش شد. انتخاب `contents` و `contents/cards`، انتخاب `componentCardViewInfo`، بازکردن Props، Confirm، render شدن یک host و dispose با موفقیت انجام شدند؛ بخش Props پیام خالی مناسب نشان داد و خطای Console ثبت نشد. transfer ثبت‌شده برای شاخه‌ی cards برابر 5 منبع / 12,105 بایت بود و انتخاب component انتقالی نداشت، چون پیاده‌سازی زودتر رسیده بود. زمان‌های تعامل این اجرا ثبت نشده‌اند.

### مرحله‌ی ۲۶: فهرست دسته‌بندی metadata-only و بارگیری پس از انتخاب — تکمیل در Run 167

**هدف:** هزینه‌ی انتخاب category و branch را از import تعریف‌ها و پیاده‌سازی کامپوننت‌ها جدا کن. مسیرهای `categoryKey` باید از RegistryLoader و category Definitionهای موجود به‌صورت تولیدی استخراج شوند؛ mapping دستی برای componentها اضافه نشود. ComponentElementCreator باید گزینه‌های دسته‌بندی را از metadata نشان دهد و loader هر کامپوننت را تا انتخاب همان کامپوننت به تعویق بیندازد.

**معیارهای پذیرش:**

1. generator با مسیرهای عمومی و RegistryLoaderهای فعلی، `categoryKey`های قابل انتخاب را تولید کند؛ شناسه و عضویت branchها با category Definitionهای متناظر برابر باشد.
2. در Consumer production با cache خاموش/no-store، دو warm-up و پنج اجرای سرد، انتخاب root و branch و سپس component جداگانه ثبت شوند. branch فقط metadata/گزینه‌ها را بار کند؛ loader پیاده‌سازی فقط پس از انتخاب component درخواست شود.
3. برای fixture `contents` → `cards` → `componentCardViewInfo`، Confirm، render و dispose موفق باشند؛ transfer شاخه پیش از انتخاب component از Run 166 کمتر باشد و کد component پیش از انتخاب درخواست نشود.
4. All، فیلتر دسته، branchهای تو در تو، allow-list، حفظ component فعلی، خطای loader و cache/retry بدون regression بمانند؛ تست‌های focused برای مسیرهای دسته‌بندی و loader پاس شوند.
5. package build، Consumer production build، lazy manifest، consumer bundle budget، audit اجزای مجزا، packed-consumer smoke و `git diff --check` پاس شوند. سقف‌ها بدون شواهد تغییر نکنند.

**محدوده:** فقط گراف تنظیمات ComponentElementCreator و metadata generator؛ API عمومی sync/lazy و رفتار ساخت و render component تغییر نمی‌کند. اگر مسیر دسته‌ای از اطلاعات تولیدی قابل استخراج نباشد، اجرای آن به loader فعلی برمی‌گردد و مورد در run log ثبت می‌شود.

**نتیجه در Run 167:** generator برای ریشه‌های قابل استخراج، فایل metadata جداگانه می‌سازد و index سبک آن‌ها را lazy بار می‌کند. در Consumer production و no-store، ریشه‌ی `contents` به 2 منبع / 5,053 بایت رسید؛ در مقایسه با Run 166 این 91.8٪ کمتر است. شاخه‌ی `cards` هیچ منبع تازه‌ای نخواست (از 5 / 12,105 بایت به صفر) و انتخاب `componentCardViewInfo` بعداً 3 منبع / 10,619 بایت درخواست کرد. Confirm و render و dispose موفق بودند و Console warning/error نداشت. کاهش انتقال ریشه و شاخه ادعا می‌شود؛ initial transfer و زمان تعامل بین buildهای مختلف مقایسه‌پذیر نیستند و برای آن‌ها ادعای بهبود نداریم.

**اعتبارسنجی:** تست focused برابر 13/13، package build، Consumer production build، lazy manifest با 77 کامپوننت / 115 مسیر، بودجه‌ی Consumer برابر 66/66، audit برابر 77/77، packed-consumer smoke و `git diff --check` پاس شدند. مقایسه‌گر بودجه به دقت یک رقم اعشار هم‌راستا شد؛ هیچ سقفی افزایش داده نشد.

### مرحله‌ی ۲۷: بررسی مسیرهای باقی‌مانده‌ی RegistryLoader — باز

**هدف:** پیش از گسترش بیشتر کد metadata، مشخص کن کدام ریشه‌ها یا شاخه‌های `ComponentElementCreator` هنوز به fallback مبتنی بر RegistryLoader می‌رسند و آیا آن مسیر واقعاً بایت یا منابع غیرضروری را پیش از انتخاب کامپوننت بار می‌کند.

**معیارهای پذیرش:**

1. مسیرهای پشتیبانی‌شده با metadata و مسیرهای fallback از کد و تست‌ها فهرست شوند؛ mapping دستی برای componentها اضافه نشود.
2. بزرگ‌ترین fallback قابل دسترس در Consumer production با no-store، دو warm-up و پنج اجرای سرد اندازه‌گیری شود؛ درخواست‌های root، branch و component جدا باشند.
3. فقط اگر شواهد نشان دهد تعریف‌ها/پیاده‌سازی‌های نامرتبط پیش از انتخاب بار می‌شوند، metadata generation به‌صورت عمومی گسترش یابد؛ در غیر این صورت نتیجه‌ی اندازه‌گیری و تصمیم عدم تغییر کد ثبت شود.
4. فیلتر category، شاخه‌های تو در تو، allow-list و انتخاب/رندر component در تست‌های focused بدون regression بمانند.
5. در صورت تغییر کد، package و Consumer build، lazy manifest، بودجه، audit، packed-consumer smoke و `git diff --check` دوباره پاس شوند.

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

## Checkpoint after Run 156

- Stage 15 production-interaction acceptance is complete: in a fresh Chrome tab, the Consumer production `element-creator-root.html` opened settings without a fresh console warning/error; selecting the Charts root revealed its `progress`, `monitor`, and nested `charts` branches; selecting `progress` exposed `componentProgressLinear` in the component selector. The earlier stale-tab Workflow message did not recur in this clean run.
- The nested selector refresh is covered by the `contents/cards` regression. Focused tests passed 19/19; full package build, packed-consumer smoke, Consumer production build, lazy manifest, all 60 bundle ceilings, 77-entry audit, and `git diff --check` passed for this checkpoint.
- Stage 14 remains open for production-browser transfer/resource A/B evidence on the Charts settings path. Build-graph gzip values remain estimates and must not be presented as browser transfer results. No overall DOM Ready/Page Load improvement is claimed by Run 156.
- Next: measure the production scenario with fresh navigations and separate initial page load from the on-demand Charts branch request; record medians/maxima, bytes, and resource counts before closing Stage 14. Also verify the property-editor loading placeholder independently before broadening the browser acceptance path.

## Checkpoint after Run 157

- Stage 14 is complete: the production resource-capture path was added and tested. Across two warm-ups and five cold runs, opening settings added 6 resources / 3.8 KiB, selecting Charts added 1 / 0.9 KiB, and selecting Progress added 0 / 0.0 KiB. Initial transfer was 482.6 KiB / 5 page resources in all five runs.
- Initial navigation timing from the separate 3-warm-up/5-run sample had DOM Ready median/max 198/267 ms and Page Load median/max 199/268 ms. The repeated interaction sample was noisier (median 342/345 ms; max 514/516 ms); no timing improvement is claimed.
- Stage 15 remains open only for controlled pre-change browser A/B and to verify the Progress component option inside the Performance iframe. The direct production tab had shown `componentProgressLinear`, but the repeated iframe path stayed at “Choose a component”; no console errors appeared.
- Stage 16 release validation is substantially complete: build, 46 relevant tests, packed-consumer smoke, Consumer production build, 77/115 manifest, all 60 bundle budgets, and 77-entry audit passed. The wrapper `verify:packed-consumer` hit sandbox `spawn EPERM`; its build, manifest, and smoke steps passed individually. Re-run final `git diff --check` after documentation edits before closing the release gate.
- Next: resolve or explicitly close Stage 15's iframe/old-build comparison, then complete the release checkpoint. Current production root remains about 478.4–478.6 KiB gzip under its 512 KiB budget; this is not an overall browser-speed improvement claim.

## Checkpoint after Run 158

- Stage 15's production interaction check now passes in the Performance iframe: selecting `charts` exposes the `progress` branch, and opening the component selector shows `componentProgressLinear`; selecting it updates the selected component. The earlier “Choose a component” observation came from reading the collapsed selector placeholder, not proof of an empty option list. The production page reported no new console warnings or errors.
- Fixed a real concurrency edge in the same path: a category filter selected while the full registry was loading could previously apply before entries were available. The category load now awaits the active registry Promise and preserves the selected category. The deferred-Promise regression passed.
- Run 158 validation passed: 28 focused tests, full package build, Consumer production build, 77-component/115-path manifest, 60/60 gzip ceilings, 77-entry audit, and packed-consumer smoke. Framework root remains 478.5–478.6/512 KiB gzip; `charts/progress` is 15.6/18 KiB. These are build sizes; no new browser timing or transfer improvement is claimed.
- Stage 15 is closed on the scoped evidence above. The old-build browser A/B was not performed because there is no reproducible pre-change Consumer build; no page-timing or whole-page transfer gain is claimed. `component-element-creator-lazy-controls.test.ts` passed 10/10, including deferred control loading after Props selection; the browser snapshot's placeholder was not verified as the active Props body and is not recorded as a loader failure.
- Stage 16 release validation is complete: full package build, relevant suites, Consumer production build, packed-consumer smoke, 77/115 manifest, 60/60 bundle ceilings, 77-entry audit, and `git diff --check` passed. `verify:packed-consumer` had previously hit sandbox `spawn EPERM`; its build, manifest, and smoke constituent checks passed separately. Existing mixed-import/chunk-size warnings are documented and unchanged.
- The initial optimization checkpoint is complete. Later work should begin from a preserved before/after Consumer build if a browser timing comparison is needed; current root gzip and lazy bundle ceilings remain guardrails, not user-visible speed claims. Isolated focused component imports are retired; older measurements above are historical records.
