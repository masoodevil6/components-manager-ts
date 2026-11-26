# برنامه‌ی اجرایی بهینه‌سازی Consumer تا انتشار نسخه‌ی اول

**وضعیت در ۱۸ نوامبر ۲۰۲۶، پس از Run 167:** مرحله‌های ۲۱ تا ۲۶ تکمیل شدند. Stage 26 بارگذاری دسته‌بندی ElementCreator را به metadata تولیدی per-root منتقل کرد: انتقال root `contents` از 61,707 به 5,053 بایت (91.8٪ کمتر) و شاخه‌ی `cards` از 12,105 بایت به صفر رسید؛ کد کامپوننت بعد از انتخابش درخواست شد. بودجه‌ی Consumer برابر 66/66 و audit برابر 77/77 پاس شدند. این شواهد کاهش حجم انتقال در همان تعامل را نشان می‌دهند؛ بهبود سرعت کلی صفحه یا تعامل از مقایسه‌ی buildهای متفاوت ادعا نمی‌شود. Stage 27 باز است تا fallbackهای RegistryLoader باقی‌مانده اندازه‌گیری شوند.

**اسناد مرتبط:** [نقشه‌راه بهینه‌سازی Framework](./framework-optimization-roadmap.md) برای تصمیم‌ها و مراحل قبلی، و [گزارش اجرای بهینه‌سازی](../../performance-optimization-run-log.md) برای شواهد واقعی هر اجرا.

## هدف

بهینه‌سازی را بر اساس رفتار پروژه‌ی مصرف‌کننده و build تولیدی ادامه بده؛ هدف کوچک‌کردن عددیِ هر فایل یا تغییر همه‌ی کامپوننت‌ها نیست. در پایان، مصرف‌کننده باید بتواند با entry مناسب برنامه را اجرا کند، فقط قابلیت لازم را بارگیری کند و از یک بسته‌ی قابل‌نصب و قابل‌بررسی استفاده کند.

ورودی eager ریشه‌ی `component-manager` برای سازگاری باقی می‌ماند. برای برنامه‌ی جدید، مسیر پیشنهادی `component-manager/consumer` برای facade برنامه و `component-manager/lazy/framework` برای UI و Icons است. گراف eager ریشه در Run 159 برابر ۴۷۸٫۶ KiB gzip بود؛ این عدد build estimate است و با انتقال کامل صفحه در مرورگر یکی نیست.

## وضعیت پایه و نکات شناخته‌شده

- Run 157/158 مرحله‌های ۱۴ و ۱۵ را بستند: در Consumer production، انتخاب Charts یک resource/۰٫۹ KiB اضافه کرد و انتخاب Progress انتقال تازه نداشت؛ مسیر انتخاب Progress و کامپوننت آن نیز در iframe بررسی شد. A/B زمانی با build پیش از تغییر در دسترس نیست و بهبود DOM Ready/Page Load ادعا نمی‌شود.
- گیت انتشار مرحله‌ی ۱۶ در Run 158 پاس شد. Run 159 دوباره ۷۷ ورودی focused را ممیزی کرد؛ ۰/۷۷ ورودی در chunk اولیه example code یا full component registry داشتند. ممیزی اندازه‌ی ایزوله، `ComponentInputSize` را با ۵۴٫۰ KiB gzip در صدر گذاشت، اما breakdown آن عمدتاً وابستگی‌های عمومی ComponentButton، ComponentBorder و module_core را نشان داد؛ این عدد به‌تنهایی نامزد امنی برای تغییر رفتار تولیدی تعیین نمی‌کند.
- Run 159 اندازه‌گیری Consumer را با build تازه تکرار کرد: eager root برابر ۴۷۸٫۶–۴۷۸٫۸ KiB gzip؛ InputListSelector focused همراه eager Framework icon برابر ۵۰۰٫۱ KiB، همراه icon subpath برابر ۲۶٫۸ KiB، و همراه unified lazy Framework برابر ۳۹٫۲ KiB initial + ۱۱٫۳ KiB deferred برای InputSelectColumn است.
- Run 152/153 برای Consumer Table دو نتیجه‌ی جدا ثبت کرده است: گراف پس از درخواست در مرورگر ۴۶٬۰۱۹ بایت/۱۷ منبع بوده؛ خاموش‌کردن انتخاب‌گر ستون، بدون تغییر پیش‌فرض عمومی، ۱۴٬۰۴۰ بایت و ۶ درخواست از همان گراف کم کرده است.
- سقف build برای Lazy Table در آخرین ثبت ۱۹٫۹ از ۲۰ KiB gzip اولیه و ۳۳٫۴ از ۳۵ KiB gzip deferred بوده است. حاشیه‌ی سقف اولیه کم است و باید هنگام هر تغییر دوباره سنجیده شود.
- محدودیت شناخته‌شده‌ی TypeScript بین factoryهایی که از دو subpath متفاوت loader می‌آیند در راهنمای مصرف‌کننده ثبت شده است؛ در یک call site از یک entry loader استفاده شود.
- تفکیک facade برنامه به `language`، `controllers` و `pages` یک تغییر ساختاری است و به‌تنهایی ادعای بهبود زمان یا حجم ندارد. تست facade و تولید declaration آن باید در اعتبارسنجی نهایی باقی بماند.

## وضعیت مراحل و کار باز

### مرحله‌ی ۱۴: ممیزی گراف‌های بارگذاری‌شده برحسب تقاضا

**وضعیت: تکمیل در Run 157.** ممیزی build graph و سنجش resource مرورگر، Definition گروه‌های Charts در registry مربوط به ElementCreator را ارزیابی کردند.

**هدف:** بفهمیم بعد از درخواست یک قابلیت چه کدی دانلود می‌شود، کدام بخش برای ساخت و اولین render لازم است و کدام فقط برای تعامل بعدی نیاز می‌شود.

**کارها:**

1. سناریوهای Consumer تولیدی و گراف bundle متناظر را از آخرین baseline بازسازی کن؛ development server را مبنای حجم انتقال قرار نده.
2. گراف را به سه گروه تقسیم کن: کد لازم برای ساخت/اولین render، کد لازم برای تعامل بعدی، و کد مشترک یا نامشخص.
3. برای نامزدهای سنگین، انتقال و تعداد resource مرورگر را از build تولیدی با cache خاموش و پاسخ‌های `no-store` ثبت کن. در سنجش‌های مرورگری دو warm-up و پنج اجرای cold به‌کار ببر و زمان render را از DOM Ready/Page Load جدا نگه دار.
4. حداکثر یک نامزد را برای مرحله‌ی بعد انتخاب کن؛ انتخاب باید با اندازه‌ی قابل‌اندازه‌گیری، مرز فنی امن و قابلیت آزمون در Consumer توجیه شود.

**نتیجه‌ی فعلی:** گراف build دسته‌ی Charts پس از تغییر ۱۲٫۹ KiB gzip است؛ مبنای قبلی ۲۱٫۵ KiB بود. در دو warm-up و پنج اجرای cold، بازکردن تنظیمات ۶ resource/۳٫۸ KiB، انتخاب Charts یک resource/۰٫۹ KiB و انتخاب Progress صفر resource تازه افزود. این سنجش انتقال تغییر را جدا می‌کند، اما بهبود زمانی صفحه را ثابت نمی‌کند.

### مرحله‌ی ۱۵: آزمایش یک بهینه‌سازی مبتنی بر شواهد

**وضعیت: تکمیل در Run 158.** جداسازی Charts و race بارگذاری registry اصلاح شدند؛ مسیر انتخاب در Consumer production iframe بررسی شد. A/B زمانی با build پیش از تغییر موجود نیست و در این نتیجه ادعا نمی‌شود.

**هدف:** فقط در صورت وجود نامزد امن، یک مرز بارگذاری را جابه‌جا کنیم؛ رفتار پیش‌فرض و API مصرف‌کننده حفظ شود.

**کارها:**

1. قبل از تغییر، سناریوی A/B و معیار عددی مورد انتظار را در توضیح مرحله مشخص کن.
2. فقط همان وابستگی یا قابلیت اختیاری را تغییر بده؛ تغییر گسترده‌ی چند کامپوننت را وارد این مرحله نکن.
3. حالت قبل و بعد را از Consumer public API و build تولیدی مقایسه کن. همان صفحه، props، محیط cache و تعداد اجراها را نگه دار.
4. تست رفتاری برای render، تعامل مربوطه، dispose و بارگذاری مجدد اجرا کن.

**معیار قبولی:** قابلیت مورد انتظار در هر دو حالت درست کار کند؛ حالت بهینه‌شده درخواستی را که دیگر لازم نیست نداشته باشد؛ انتقال یا resourceهای هدف به‌طور قابل تکرار کاهش یابند؛ و هیچ سقف bundle، initial transfer یا زمان حیاتی صفحه بدتر نشود. اگر بهبود قابل‌اندازه‌گیری نیست یا ریسک رفتار بالا است، تغییر را وارد نکن و دلیل را ثبت کن.

**نتیجه:** import مستقیم Definitionها خطای initialization را رفع کرد؛ تست race هم‌زمانی registry را می‌پوشاند و Run 158 مسیر Charts → Progress → componentProgressLinear را در iframe بررسی کرد. نتیجه‌ی محدودیت مقایسه‌ی قدیمی در run log ثبت شده است.

### مرحله‌ی ۱۶: گیت انتشار نسخه‌ی اول

**وضعیت: تکمیل در Run 158.** build، declarationها، Consumer production build، packed-consumer smoke، manifest، ۶۰ سقف bundle، audit و تست‌های مرتبط پاس شدند. wrapper انتشار قبلاً در sandbox با `spawn EPERM` متوقف شد، اما اجزای آن جداگانه موفق شدند. در Run 159 سناریوی جدید به مجموعه اضافه شد و تمام ۶۲ سقف جاری نیز پاس شدند.

**هدف:** بسته‌ی همین وضعیت مخزن را از دید پروژه‌ی مصرف‌کننده تأیید کنیم، نه فقط سورس داخل مخزن را.

**بررسی‌های لازم:**

```sh
npm run build
npm run verify:packed-consumer
npm run check:lazy-manifest
npm run check:consumer-bundle-budget
npm run audit:components
npm --prefix inside-project/consumer run build
git diff --check
```

علاوه بر این فرمان‌ها، تست‌های Consumer facade و loader اجرا شوند؛ حداقل یک مسیر Consumer تولیدی از نصب‌شده‌ی tarball یا smoke معادل آن باید import، render و dispose را انجام دهد. در صورت تغییر runtime، سنجش Chrome انجام شود. خطاهای محیط اجرا، مثل ممنوع‌شدن spawn در sandbox، از شکست محصول تفکیک و روش جایگزین ثبت شوند.

**معیار انتشار:** build و declarationها تولید شوند؛ tarball واقعاً از مسیرهای public import و render شود؛ manifest و همه‌ی bundle budgetها معتبر بمانند؛ تست‌های مرتبط پاس شوند؛ مستند entryها با exports واقعی تطبیق داشته باشد؛ و هیچ regression اندازه‌گیری‌شده‌ای بدون توضیح باز نماند. محدودیت‌های شناخته‌شده باید در مستند مصرف‌کننده واضح باشند. مرحله‌ی ۱۴ لازم نیست به تغییر کد منجر شود؛ تصمیم مستند «بهینه‌سازی امن دیگری ارزش ندارد» نیز می‌تواند آن را ببندد.

### مرحله‌ی ۱۷: مصرف آیکون lazy کنار کامپوننت focused

**وضعیت: تکمیل در Run 159.**

**هدف:** برای مصرف‌کننده‌ای که یک کامپوننت focused و آیکون آن را می‌خواهد، نمونه‌ی واقعی با facade یکپارچه‌ی `component-manager/lazy/framework` ارائه و اندازه‌گیری شود؛ مثال legacy که eager root می‌کشد باقی بماند تا هزینه‌ی انتخاب entry روشن باشد.

**شواهد اولیه:** `InputListSelector + Framework icon` با eager root برابر ۵۰۰٫۱ KiB gzip است. نسخه‌ی focused به‌علاوه‌ی icon subpath synchronous برابر ۲۶٫۸ KiB است. مسیر icon-only lazy برای FileApplication برابر ۲۱٫۵ KiB initial و ۶٫۹ KiB در درخواست آیکون است؛ unified facade برای همان آیکون ۳۱٫۷ KiB initial و ۱۲٫۶ KiB deferred دارد. هدف مرحله بررسی هم‌مصرفی واقعی `InputListSelector` با آیکون `InputSelectColumn` از unified lazy است.

**معیار پذیرش — همگی پاس شدند:**

1. fixture Consumer با `Framework.Icons.InputSelectColumn.load()` کامپوننت را با همان داده و آیکون render کند و marker آمادگی را فقط پس از موفقیت ثبت کند.
2. definition آیکون در graph اولیه نباشد؛ درخواست InputSelectColumn فقط definition خودش را بار کند و آیکون نامرتبط وارد graph نشود.
3. graph اولیه‌ی سناریوی focused + unified lazy از ۴۵ KiB gzip بیشتر نشود و graph deferred آیکون حداکثر ۱۵ KiB gzip باشد؛ سناریوی eager root فعلی و بودجه‌های قبلی حفظ شوند.
4. سناریوی تولیدی، بررسی manifest و سقف bundle مرتبط پاس شوند؛ راهنمای انتخاب entry عددهای build را از transfer مرورگر جدا بداند.

**نتیجه‌ی Run 159:** fixture ابتدا InputListSelector را بدون آیکون mount می‌کند؛ با کلیک، `Framework.Icons.InputSelectColumn.load()` را صدا می‌زند و آیکون را به selector می‌دهد. jsdom رندر SVG و داده را تأیید کرد. گراف اولیه ۳۹٫۲/۴۵ KiB و گراف deferred آیکون ۱۱٫۳/۱۵ KiB gzip شد؛ definition آیکون اولیه نبود و FileApplication نامرتبط درخواست نشد. سناریوی eager برای مقایسه نگه داشته شد.

### مرحله‌ی ۱۸: سنجش مرورگری مسیرهای Consumer — تکمیل در Run 160

**هدف:** بررسی کنیم تفاوت build graph سه مسیر مصرف در مرورگر production هم دیده می‌شود یا نه، و درخواست icon lazy را از انتقال اولیه جدا کنیم.

**مسیرها:** `input-list-selector-root` (eager root)، `input-list-selector-focused-icon-entry` (focused + static icon subpath)، و `input-list-selector-focused-lazy-icon` (focused + unified lazy icon؛ صفحه ابتدا بدون icon آماده می‌شود و آیکون با کلیک درخواست می‌شود).

**روش و معیار پذیرش:**

معیارها با هر سه fixture و no-store production preview اجرا شدند؛ هر کدام دو warm-up و پنج cold run داشتند. resource count از شاخص صفحه خوانده شد و سند اصلی جدا از resourceها در breakdown دیده می‌شود.

| مسیر | DOM Ready میانه/بیشینه | Page Load میانه/بیشینه | انتقال اولیه | resourceها |
| --- | ---: | ---: | ---: | ---: |
| eager root | ۲۶۵ / ۳۱۲ ms | ۲۶۷ / ۳۱۵ ms | ۴۸۳٫۳ KiB | ۵ |
| focused + static icon | ۱۵۱ / ۱۹۴ ms | ۱۵۳ / ۱۹۶ ms | ۴۷٫۲ KiB | ۲۷ |
| focused + unified lazy icon | ۱۷۲ / ۲۸۸ ms | ۱۷۴ / ۳۲۶ ms | ۶۱٫۶ KiB | ۲۷ |

در مسیر lazy، آیکون با کلیک ساخته شد و capture تمیزِ قبل/بعد، ۳ resource و ۱۲٫۲ KiB انتقال اضافه را نشان داد. کنسول Chrome پس از مسیر focused/lazy هیچ warn یا error نداشت. تفسیر: eager root بسیار سنگین‌تر است؛ اما unified lazy در این نمونه نسبت به focused static path هم ۱۴٫۴ KiB انتقال اولیه‌ی بیشتر داشت و هم میانه‌ی DOM Ready آن ۲۱ ms بالاتر بود. بنابراین lazy را برای قابلیت واقعاً اختیاری و به‌تعویق‌انداختنی انتخاب کن، نه به‌عنوان نسخه‌ی سریع‌تر از import مستقیم focused. عددهای مرورگر جای gzip graph را نمی‌گیرند و این مقایسه علت یا بهبود عمومی Framework را ثابت نمی‌کند.

### مرحله‌ی ۱۹: ورودی باریک آیکون lazy کنار کامپوننت focused — تکمیل در Run 161

**هدف:** برای صفحه‌ای که یک کامپوننت focused و یک آیکون اختیاری می‌خواهد، facade مستقل `component-manager/lazy/icons` را به‌جای facade یکپارچه امتحان کن تا هزینه‌ی initial graph و درخواست آیکون کاهش یابد.

مسیر public `component-manager/lazy/icons` برای همان InputListSelector fixture اضافه شد. تست render پاس شد، و bundle check برابر ۲۹٫۴ KiB initial و ۵٫۵ KiB deferred gzip را در برابر ۳۹٫۵ و ۱۱٫۳ KiB مسیر unified نشان داد؛ هر ۶۴ سقف بودجه پاس شدند.

در direct Production preview با no-store و capture پس از ۵۰۰ ms سکون network، دو warm-up و پنج اجرای سرد انجام شد:

| مسیر | DOM Ready میانه/بیشینه | Page Load میانه/بیشینه | انتقال initial | resourceها | انتقال تعاملی |
| --- | ---: | ---: | ---: | ---: | ---: |
| `lazy/icons` | ۱۱۳٫۶ / ۱۱۷٫۴ ms | ۱۴۴٫۵ / ۱۵۹٫۸ ms | ۵۶٫۵ KiB | ۳۱ | ۲ / ۶٬۹۳۴ بایت |
| `lazy/framework` | ۱۲۱٫۹ / ۱۳۱٫۵ ms | ۱۵۵٫۱ / ۱۶۱٫۹ ms | ۷۰٫۷ KiB | ۳۲ | ۳ / ۱۲٬۴۶۳ بایت |

مسیر icon-only در این سناریو initial را ۱۴٫۲ KiB و درخواست کلیک را ۵٬۵۲۹ بایت کاهش داد؛ داده فقط همین دو fixture را توصیف می‌کند. Chrome warning/error نداشت. Performance dashboard روی ۵۱۷۳ حین reload پاسخ نداد؛ اجرای مستقیم در preview تولیدی ۵۱۸۲ برای سنجش به کار رفت.

### مرحله‌ی ۲۰: بررسی icon-only lazy از tarball مصرف‌کننده — تکمیل در Run 161

**هدف:** همین مسیر focused component + lazy icon را از tarball نصب‌شده بررسی کنیم تا مصرف‌کننده‌ی بیرونی، نه فقط Vite fixture داخل مخزن، تأیید شود.

**معیارهای پذیرش:**

1. packed-consumer smoke هر دو entry عمومی `component-manager/components/input-list-selector` و `component-manager/lazy/icons` را import کند.
2. مسیر TypeScript و Vite در tarball typecheck و build شود؛ selector بدون icon ساخته و سپس با `InputSelectColumn.load()` به‌روزرسانی شود.
3. runtime smoke از tarball رندر SVG و داده را assert کند و selector را dispose کند.
4. `npm run smoke:packed-consumer`، تست مربوط و `git diff --check` پاس شوند.

**نتیجه:** TypeScript و Vite build مصرف‌کننده از tarball موفق شدند؛ runtime smoke رندر selector بدون آیکون را تأیید کرد، سپس `InputSelectColumn` را از icon-only facade بار کرد، SVG و viewBox را assert کرد و instance را dispose کرد. `npm run smoke:packed-consumer` برای tarball ۳٬۰۳۲٬۶۳۸ بایتی پاس شد؛ `node --check` هم پاس شد.

### مرحله‌ی ۲۱: سنجش direct dynamic import برای یک آیکون — تکمیل در Run 162

**هدف:** مسیر public `component-manager/icons/<slug>` را وقتی آیکون اختیاری است و فقط بعد از تعامل لازم می‌شود، با facade `component-manager/lazy/icons` مقایسه کنیم. این مرحله اول اندازه می‌گیرد و API یا رفتار عمومی را بدون شواهد تغییر نمی‌دهد.

**معیارهای پذیرش:**

1. fixture `InputListSelector` از loader عمومی `component-manager/lazy` استفاده کند، direct dynamic import آیکون `InputSelectColumn` را فقط پس از کلیک انجام دهد و SVG را روی همان instance نشان دهد.
2. guard اندازه‌گیری ثابت کند initial graph facade یا Definition آیکون را وارد نکرده و deferred graph فقط آیکون انتخابی و وابستگی‌های ضروری را دارد؛ سقف‌های initial/deferred تعریف شوند.
3. تست و smoke از tarball نصب‌شده، قبل/بعد تعامل، render، type/import public و dispose را بررسی کنند.
4. direct import و `lazy/icons` در preview تولیدی یکسان با دو warm-up و پنج cold run مقایسه شوند؛ transfer، resourceها و DOM Ready/Page Load ثبت شوند.
5. build، manifest، bundle budgets، تست مرتبط، packed-consumer smoke و `git diff --check` پاس شوند. راهنمای entry بر اساس شواهد به‌روزرسانی شود و run log محدودیت‌های نمونه را روشن کند.

**نتیجه:** در build graph، direct subpath برابر ۸٫۹ KiB initial و ۴٫۶ KiB deferred gzip بود؛ مسیر icon-only facade برابر ۱۶٫۶ و ۵٫۵ KiB بود. در دو warm-up و پنج cold run روی یک preview، انتقال اولیه به‌ترتیب ۵۷٬۶۸۸ بایت/۲۰ resource و ۶۴٬۳۹۷ بایت/۲۱ resource بود؛ انتقال click برای هر دو ۶٬۹۳۴ بایت/۲ resource بود. median DOM Ready/Page Load به‌ترتیب ۷۳٫۵/۱۰۷٫۶ در برابر ۷۴/۱۱۱٫۸ ms بود و برای نتیجه‌گیری سرعت کافی نیست. تست‌ها، ۱۱/۱۱ بودجه‌ی مربوط به آیکون، build، manifest، packed-consumer smoke و `git diff --check` پاس شدند. اجرای کلی budget در بخش مستقل ElementCreator هنوز نیازمند پیگیری است؛ جزئیات در Run 162 ثبت شده است.

### مرحله‌ی ۲۲: اعتبارسنجی budget بر مبنای loader عمومی Consumer — تکمیل در Run 163

**هدف:** روشن‌کردن اختلاف نه overage ثبت‌شده در Run 162 با مسیر واقعی نصب‌شده‌ی Consumer و قابل‌اعتماد کردن گیت bundle.

**معیارهای پذیرش:** سناریوهای bundle مسیر public lazy را پوشش دهند؛ سقف‌های تازه از graph همان مسیر و با headroom مستند باشند؛ هر ۶۵ سقف، manifest، تست ElementCreator، package build، Consumer build، packed smoke و `git diff --check` پاس شوند؛ هیچ ادعای کاهش سرعت یا حجم صرفاً از تغییر سقف‌ها مطرح نشود.

**نتیجه:** سنجش کامل ۶۵/۶۵ بودجه را پاس کرد. بیشترین گراف تجمعی ثبت‌شده برای تنظیمات ElementCreator برابر ۱۷۸٫۴ KiB gzip بود؛ سنجش مرورگری لازم است مشخص کند چه مقدار از آن در هر تعامل واقعاً درخواست می‌شود. جزئیات و آزمون‌ها در Run 163 ثبت شده‌اند.

### مرحله‌ی ۲۳: baseline مرورگری ElementCreator — تکمیل در Run 164

در دو warm-up و پنج اجرای سرد، initial transfer برابر ۶۲٬۱۰۳ بایت / ۱۹ ورودی منبع بود؛ Settings برابر ۳۷٬۳۳۸ بایت / ۱۵ ورودی منبع؛ و بازکردن selector «All» median برابر ۵۰۳٬۹۷۷ بایت / ۱۹۶ ورودی منبع و ۱٬۴۴۹٬۹۹۴ decoded bytes داشت. خطای Console ثبت نشد. شواهد نشان داد loader تجمیعی «All» هدف مرحله‌ی بعد است؛ جزئیات در roadmap اصلی و Run 164 است.

### مرحله‌ی ۲۴: کاهش بارگذاری selector «All» — تکمیل در Run 165

در 115 مسیر عمومی، کاتالوگ 77 تعریف یکتا را نگه می‌دارد و loader کامپوننت را تا زمان انتخاب به‌تعویق می‌اندازد. در پنج اجرای سرد Consumer production، بازکردن selector «All» برابر 21,714 بایت / 5 resource و انتخاب ProgressLinear برابر 2,454 بایت / یک JS resource بود. نسبت به baseline مرحله‌ی ۲۳، انتقال «All» 95.7٪ کمتر شد. Median زمان خود تعامل 1,288.7 ms بود، در برابر 1,116.2 ms baseline؛ این تغییر زمان بهبود سرعت محسوب نمی‌شود. انتقال اولیه‌ی فعلی 69,690 بایت است و از baseline قبلی 62,103 بایت بیشتر است؛ هیچ ادعای کاهش initial load مطرح نیست.

تست registry پاس شد (9/9)، ElementCreator bundle budgets برابر 29/29 و full budget برابر 66/66 شد. اصلاح اندازه‌گیر فقط loader دقیق `table` را می‌شمارد و دیگر `table-responsible` هم‌نام را به گراف اضافه نمی‌کند؛ سقف 35 KiB تغییر نکرد و گراف دقیق Table برابر 33.1 KiB شد. Package/Consumer builds و lazy manifest 77/115 پاس شدند. در browser fixture، property editor پس از انتخاب placeholder بارگذاری را نشان داد و Confirm به‌صورت قابل‌اعتماد تأیید نشد؛ این بررسی به Stage 25 منتقل شد.

### مرحله‌ی ۲۵: تأیید category، property editor و Confirm — تکمیل در Run 166

با دو warm-up و پنج اجرای سرد no-store، `contents` و `contents/cards`، انتخاب `componentCardViewInfo`، Props، Confirm، render و dispose موفق شدند و Console خطایی نداشت. انتخاب component انتقالی نداشت چون پیاده‌سازی پیش از آن رسیده بود؛ این یافته به Stage 26 منتهی شد. مقادیر transfer در Run 166 ثبت شدند؛ زمان‌های تعامل ثبت نشده‌اند.

### مرحله‌ی ۲۶: دسته‌بندی metadata-only و تأخیر implementation تا انتخاب — تکمیل در Run 167

برای ریشه‌های RegistryLoader قابل استخراج، generator فایل‌های metadata جداگانه تولید می‌کند و index آن‌ها را lazy بار می‌کند. تست Consumer production با دو warm-up و پنج cold run نشان داد ریشه‌ی `contents` برابر 2 منبع / 5,053 بایت و شاخه‌ی `cards` برابر صفر transfer است؛ انتخاب component بعداً 3 منبع / 10,619 بایت بار کرد. Confirm/render/dispose، focused tests (13/13)، package و Consumer builds، manifest (77/115)، bundle budget (66/66)، component audit (77/77)، packed smoke و `git diff --check` پاس شدند. برای ریشه‌هایی که metadata قابل استخراج ندارند fallback فعلی باقی است.

### مرحله‌ی ۲۷: سنجش fallbackهای RegistryLoader — باز

فهرست کن کدام ریشه‌ها هنوز fallback دارند و بزرگ‌ترین مسیر واقعی را در Consumer production اندازه بگیر. اگر پیش از انتخاب component، تعریف‌های نامرتبط بار می‌شوند، metadata را به‌صورت عمومی گسترش بده؛ اگر انتقال زودهنگام وجود ندارد، اندازه‌گیری و دلیل توقف تغییر کد را ثبت کن. جزئیات معیارهای پذیرش در roadmap اصلی آمده است.

## روش اجرای هر نوبت

در هر نوبت توسعه:

1. roadmap، این سند و آخرین ورودی run log را بخوان؛ ابتدا وضعیت Git را بررسی و تغییرات قبلی را حفظ کن.
2. از نخستین مرحله‌ی باز ادامه بده. هدف، معیار قبولی و فرمان‌های بررسی همان مرحله را پیش از تغییر مشخص کن.
3. تغییر لازم را کامل کن، تست و اندازه‌گیری متناسب را اجرا کن و خطاها را تا تعیین علت پیگیری کن.
4. roadmap را با وضعیت و کار باز بعدی به‌روز کن؛ در run log فقط شواهد اجراشده، عددها، تست‌ها و محدودیت‌ها را ثبت کن.
5. پس از قبولی یک مرحله، تا تکمیل مراحل باقی‌مانده ادامه بده؛ اگر مانع واقعی یا تصمیم محصولی لازم شد، دقیقاً همان مورد و شواهدش را گزارش کن.
6. هیچ درصد بهبود یا آمادگی انتشار را بدون baseline همسان و داده‌ی قابل تکرار ادعا نکن.

## متن پیشنهادی برای درخواست ادامه

این متن را می‌توانی برای شروع هر نوبت بعدی بفرستی:

> طبق `docs/development/consumer-optimization-release-plan.md` و roadmap اصلی، از نخستین مرحله‌ی باز ادامه بده. وضعیت Git را اول بررسی کن و تغییرات موجود را حفظ کن. مرحله را پیاده‌سازی و با معیارهای همان سند بررسی کن؛ نتیجه و عددهای واقعی را در roadmap و `performance-optimization-run-log.md` ثبت کن و پس از قبولی به مرحله‌ی بعد برو تا گیت انتشار نسخه‌ی اول پاس شود. اگر مانع واقعی وجود داشت، کارهای مستقل را ادامه بده و مانع را با شواهد مشخص گزارش کن.

## محدوده

- API هم‌زمان ریشه برای سازگاری حذف یا ناخواسته تغییر نکند.
- وابستگی یا کد فقط وقتی جابه‌جا شود که build graph یا اندازه‌گیری Consumer دلیل روشنی نشان دهد.
- مقدار پیش‌فرض رفتار کامپوننت بدون سنجش و نیاز مصرف‌کننده تغییر نکند.
- بهینه‌سازی development traffic به‌جای build تولیدی پذیرفته نشود.
- MCP server، بازنویسی عمومی Framework و تغییر نامرتبط جزو این مراحل نیستند.
