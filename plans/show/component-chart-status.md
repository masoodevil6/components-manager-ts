# طرح ساخت `componentChartStatus`

**وضعیت:** پیاده‌سازی شد و از loader عمومی lazy قابل استفاده است.

**دسته‌بندی موردنظر:** `Chart Components -> Monitor`

## هدف و محدوده

یک نمایشگر وضعیت عمومی بسازیم که فهرست وضعیت‌ها و وضعیت انتخاب‌شده را از مصرف‌کننده بگیرد. این کامپوننت وضعیت را طبقه‌بندی یا آستانه‌ها را محاسبه نمی‌کند؛ نمایش `good`، `very good`، `excellent` یا هر وضعیت دیگری با داده‌ی ورودی کنترل می‌شود. بنابراین برای وضعیت‌های Performance هم قابل استفاده است، بدون اینکه به Performance وابستگی پیدا کند.

## قرارداد ورودی

```ts
prop_status: Array<{
  id: string;
  title?: string; // پیش‌فرض: ""
  color: string;
  description?: string; // پیش‌فرض: ""
}>;
prop_value: string; // id وضعیت انتخاب‌شده
```

نمونه:

```ts
prop_status: [
  { id: "good", title: "Good", color: "...", description: "..." },
  { id: "very-good", title: "Very good", color: "...", description: "..." },
  { id: "excellent", title: "Excellent", color: "...", description: "..." },
];
prop_value: "very-good";
```

- `id` باید در همان فهرست یکتا باشد و مقدار `prop_value` باید با `id` یکی از گزینه‌ها تطبیق کند.
- `title` و `description` متن‌های ارائه‌شده توسط مصرف‌کننده‌اند و اگر ارسال نشوند رشته‌ی خالی می‌گیرند؛ `color` رنگ وضعیت را تعیین می‌کند. هیچ نام، رنگ، ترتیب، تعداد سطح یا آستانه‌ی ثابتی در خود component تعریف نشود.
- برای فهرست خالی یا `prop_value` ناشناخته، حالت بدون انتخاب/داده نمایش داده شود؛ آن را به‌طور ضمنی به گزینه‌ی اول یا وضعیت بد تبدیل نکن.
- جزئیات default و اعتبارسنجی رنگ و رشته‌ها در Props/Schemas روشن و آزمون‌پذیر باشد.

## رفتار و نمایش

- تعداد خانه‌ها دقیقاً برابر تعداد گزینه‌های `prop_status` باشد. برای هر گزینه یک `ComponentBorder` ساخته شود؛ وابستگی `ComponentBorder` فقط هنگام وجود وضعیت‌ها و به‌صورت lazy بارگذاری شود.
- هر خانه مربع باشد و ابعادش با utilityهای تنظیم‌شده‌ی پروژه محاسبه شود: `width = height = padding(sizeName) + height(sizeName) + padding(sizeName)`. `borderRadius` و `borderWidth` کادر نیز به‌ترتیب از `borderRadius(sizeName)` و `borderWidth(sizeName)` گرفته شوند. فاصله‌ی انتهایی هر خانه با `margin(sizeName)` تنظیم شود؛ در RTL به چپ و در LTR به راست. این مقادیر با تغییر تنظیمات size و جهت به‌روز شوند.
- ترتیب `prop_status` ترتیب سطح‌ها را مشخص می‌کند. خانه‌ها از ابتدا تا خانه‌ی وضعیت انتخاب‌شده فعال‌اند: پس‌زمینه و کادرشان رنگ وضعیت موجود در `prop_value` را می‌گیرند. خانه‌های بعدی پس‌زمینه‌ی شفاف دارند و فقط کادرشان با همان رنگ مشخص می‌شود.
- زیر نوار، عنوان وضعیت انتخابی با عنصر `<b>` و رنگ همان وضعیت نمایش داده شود؛ `description` همان گزینه در خط بعد بیاید. برای شناسه‌ی ناشناخته هیچ خانه‌ای فعال و هیچ عنوان/توضیحی انتخاب نشود.
- این component نمایشگر است؛ تعامل انتخاب/تغییر `prop_value` ایجاد نکند مگر قرارداد عمومی componentهای پروژه چنین رفتاری را صریحاً اقتضا کند.
- تغییر `prop_status` یا `prop_value` باید بدون ساخت دوباره‌ی کل tree اعمال شود و `dispose` هر listener/observer و نمونه‌ی `ComponentBorder` را آزاد کند.

## انطباق با راهنمای ساخت کامپوننت

پیاده‌سازی از `documents/guides/component-create.md` پیروی کند: Definition، Props، Schemas، Methods، Step، Base، کلاس اصلی، مثال‌ها و index عمومی. مسیر پیشنهادی `src/framework/module_ui/module_components/lists/componentChartStatus/` است؛ نام و layout نهایی با siblingهای موجود هماهنگ شود. کامپوننت در ComponentManager و شاخه‌ی `Chart Components -> Monitor` ثبت شود و تعریف‌ها، indexها، کلیدها و ترجمه‌های لازم به‌روز شوند.

## مصرف‌کننده و بهینه‌سازی

- مثال مصرف‌کننده از API عمومی lazy در `component-manager/lazy/framework` و مسیر typed مربوط به `Chart Components -> Monitor` استفاده کند؛ مسیر نهایی را category registry و generator تعیین کنند.
- import مستقیم از root همگام Framework یا registry کامل نباید برای استفاده از این کامپوننت لازم شود؛ generated sourceها دستی تغییر نکنند.
- مثال `inside-project/consumer` سه وضعیت `good`، `very good` و `excellent` را با تعریف‌های خودش نمایش دهد. این فقط داده‌ی نمونه است و policy کیفیت داخل component نیست.
- اگر صفحه Performance از آن استفاده کرد، adapter صفحه `prop_status` و `prop_value` را از نتیجه‌ی سنجش بسازد. آستانه‌ها و منطق تصمیم در لایه‌ی Performance باقی بمانند؛ component نباید `PerfReport` یا `BenchmarkResult` را import کند.
- initial JS و deferred chunk سناریوی consumer قبل/بعد ثبت و با بودجه‌ی فعلی bundle مقایسه شود. فقط بر مبنای اندازه‌گیری درباره‌ی focused entries تصمیم گرفته شود.

## مراحل پیاده‌سازی

1. تایپ props، یکتایی `id` و حالت‌های خالی/ناشناخته را در Props/Schemas تثبیت کن.
2. نمایش reactive وضعیت‌ها، نشانه‌ی انتخاب، متن توضیح و دسترس‌پذیری را طبق الگوی پایه پیاده کن.
3. مثال‌ها، ترجمه‌ها، ComponentManager و شاخه‌ی دسته‌بندی درخواستی را ثبت کن.
4. consumer demo را از مسیر عمومی lazy بساز و فایل‌های تولیدی را با generator پروژه بساز.
5. تست‌های component و مسیر مصرف‌کننده را اجرا، build و bundle را بررسی و نتیجه را در run log ثبت کن.

## معیارهای پذیرش و بررسی

- API عمومی دقیقاً `prop_status` و `prop_value` را با قرارداد بالا می‌پذیرد و `prop_value` فقط شناسه‌ی وضعیت منتخب است.
- تعداد وضعیت‌ها configurable است و تعداد نمونه‌های `ComponentBorder` با آن برابر است؛ ترتیب ورودی سطح فعال‌شدن خانه‌ها را تعیین می‌کند.
- خانه‌های فعال هم پس‌زمینه و هم کادر رنگی دارند و خانه‌های غیرفعال فقط کادر رنگی دارند؛ رنگ از وضعیت متناظر با `prop_value` خوانده می‌شود. همه‌ی خانه‌ها با utilityها مربع و هم‌اندازه می‌مانند و فاصله‌ی آن‌ها در سمت انتهایی جهت صفحه قرار می‌گیرد.
- عنوان `<b>` و توضیح وضعیت منتخب، وضعیت خالی/ناشناخته، تغییر reactive و آزادسازی `ComponentBorder`ها در `dispose` آزموده می‌شوند.
- هیچ threshold یا rating policy داخل component وجود ندارد؛ نام وضعیت و توضیح آن همراه نشانگر خانه‌ها نمایش داده می‌شود.
- مسیر category و lazy loader عمومی قابل استفاده و قابل تولید مجدد است و consumer به import داخلی متکی نیست.
- `npm run build`، `npm run check:lazy-manifest`، `npm run verify:packed-consumer`، `npm run check:consumer-bundle-budget`، تست‌های مرتبط و `git diff --check` پاس می‌شوند.
- حجم اولیه و chunk deferred در consumer ثبت می‌شود تا اطمینان حاصل شود component در مسیر اولیه‌ی برنامه‌ی مصرف‌کننده eager نشده است.

## خارج از محدوده

تعریف thresholdهای DOM Ready/Page Load/Transferred/Resources، محاسبه‌ی امتیاز، انتخاب خودکار وضعیت، تغییر سیاست Performance یا جایگزینی `ChartMetricGauge`. این منطق فقط در consumer یا ماژول دامنه‌ی مربوط قرار می‌گیرد.

## نتیجه‌ی پیاده‌سازی

کامپوننت در `src/framework/module_ui/module_components/lists/componentChartStatus/` ساخته و در شاخه‌ی `Chart Components -> Monitor` ثبت شد. نمایش از SVG گزارش Performance الگو می‌گیرد: تعداد خانه‌ها از `prop_status` می‌آید، خانه‌ها با `ComponentBorder` ساخته می‌شوند و تا سطح منتخب با رنگ آن پر می‌شوند. عنوان رنگی و توضیح وضعیت زیر نوار قرار می‌گیرد. هر سه تست `tests/perf/component-chart-status.test.ts` پاس شدند. Buildهای package و lazy نیز موفق شدند؛ در build lazy، `ComponentChartStatus`، `ComponentBorder` را از یک runtime chunk جداگانه بارگذاری می‌کند.
