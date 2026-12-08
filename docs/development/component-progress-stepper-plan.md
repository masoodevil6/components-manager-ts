# پلن طراحی `ComponentProgressStepper`

این پلن، کامپوننت قدیمی `ComponentProgressStepper` در `last/Older/components.js` را مطابق معماری فعلی و راهنمای `docs/develop/guides/component-create.md` به ساختار جدید منتقل می‌کند. این کامپوننت مستقل از `ComponentStepper` است که برای پیمایش دستی مراحل استفاده می‌شود و در مسیر **Fetch Components → Steppers** با نام `ProgressStepper` در دسترس است.

## تحلیل رفتار قدیمی

کامپوننت قدیمی یک ردیف افقی از مراحل نام‌دار نشان می‌دهد و درخواست‌های آن‌ها را به‌ترتیب اجرا می‌کند:

| داده یا ورودی قدیمی | کاربرد |
|---|---|
| `prop_size` | اندازهٔ نشانگرها و عنوان‌ها |
| `prop_steps` | مراحل مرتب‌شده با `name`، `title`، `description`، `url`، `condition`، `delay` و `repeat` |
| `prop_params` | پارامترهای کلید/مقدار درخواست؛ مقدارهای غیرتهی ارسال می‌شوند |
| `prop_colorStataeInit` | رنگ مرحلهٔ شروع‌نشده |
| `prop_colorStataeProgress` | رنگ مرحلهٔ در حال اجرا |
| `prop_colorStataeFailed` | رنگ مرحلهٔ ناموفق |
| `prop_colorStataeSuccess` | رنگ مرحلهٔ موفق |
| `fn_onComplete` | callback پایان شامل نتیجه، نام مراحل ناموفق و پارامترهای جاری |

در اجرای قدیمی، درخواست مرحله ارسال و سپس `condition(response)` ارزیابی می‌شود. در صورت موفقیت، کلیدهای پاسخ که از قبل در پارامترها وجود دارند به‌روزرسانی شده و اجرای مرحلهٔ بعد آغاز می‌شود. شکست شرط یا درخواست یک تلاش را مصرف می‌کند؛ با پایان تلاش‌ها، مراحل بعدی اجرا نمی‌شوند. تلاش نخست فوری است و فاصلهٔ تلاش‌های مجدد به‌طور پیش‌فرض ۱۰۰۰ میلی‌ثانیه است.

## قرارداد نسخهٔ جدید

ورودی‌های عمومی با پیشوند کامپوننت و type صریح تعریف شده‌اند:

- `prop_progressStepperSteps: ProgressStepperStep[]`
- `prop_progressStepperParams: Record<string, unknown>`
- `prop_progressStepperSize: Sizes`
- `prop_progressStepperDirection: "horizontal" | "vertical"` با پیش‌فرض افقی
- `prop_progressStepperAutoStart: boolean` با مقدار پیش‌فرض `true`
- `prop_progressStepperColorInit`، `prop_progressStepperColorProgress`، `prop_progressStepperColorFailed`، `prop_progressStepperColorSuccess`
- `prop_progressStepperClass` و `prop_progressStepperStyles`

هر `ProgressStepperStep` شامل `name` و در صورت نیاز `title`، `description`، `url`، `condition(response, params)`، `repeat`، `delay` و تنظیمات `method`، `headers` و `contentType` است. `repeat` حداکثر تعداد تلاش‌هاست و پیش‌فرض آن `1` است؛ فاصلهٔ تلاش مجدد با `delay` تنظیم می‌شود و پیش‌فرض آن `۱۰۰۰` میلی‌ثانیه است. `status` برای ساخت پیش‌نمایش ثابت قابل تنظیم است. درخواست‌ها با `UtilTools.Fetch.Request` و پارامترهای فعلی به‌شکل فیلدهای فرم ارسال می‌شوند.

وضعیت‌های runtime (`init`، `progress`، `failed` و `success`) متعلق به خود کامپوننت هستند و آبجکت مراحل دریافتی از مصرف‌کننده تغییر نمی‌کند. متدهای نمونه شامل `start()`، `stop()`، `reset()`، `setParam()` و `getStepStatus()` هستند. `stop()` پس از بازگشت درخواست جاری از ادامهٔ زنجیره جلوگیری می‌کند؛ `dispose()` نیز به‌روزرسانی‌های بعدی را متوقف و scope/workflow را آزاد می‌کند.

در هر دو جهت، نشانگر هر مرحله در مرکز فضای اختصاصی خود قرار می‌گیرد و عنوان و توضیح زیر آن وسط‌چین می‌شوند. حالت افقی خط اتصال را در ردیف نشانگرها رسم می‌کند؛ حالت عمودی مراحل را در یک ستون می‌چیند و اتصال عمودی بین scopeها می‌گذارد. وضعیت `progress` با نمونهٔ `ComponentLoading` نمایش داده می‌شود و نمونه‌های داخلی هنگام `dispose()` آزاد می‌شوند.

callbackهای عمومی در `Methods.ts` تعریف می‌شوند: `START`، `STEP_START`، `STEP_SUCCESS`، `STEP_FAILURE` و `COMPLETE`. داده‌های callback پایانی شامل `STATUS`، `FAILED_STEPS` و `PARAMS` است. Schemaها ریشه، فهرست، مرحله، نشانگر وضعیت، عنوان، خط اتصال و توضیح را توصیف می‌کنند؛ رندر و وضعیت درخواست‌ها در کلاس runtime قرار دارند.

## فایل‌ها و ثبت کامپوننت

پیاده‌سازی از فایل‌های `Definition.ts`، `Props.ts`، `Schemas.ts`، `Methods.ts`، `Step.ts`، `ComponentProgressStepperBase.ts`، `ComponentProgressStepper.ts`، exportهای public/runtime و مثال‌های ثبت‌شده تشکیل شده است. کامپوننت در `ComponentManager` ثبت می‌شود، با نام `ProgressStepper` به `fetch/steppers` اضافه می‌شود و در lazy registry شاخهٔ `steppers` قرار می‌گیرد.

کلیدهای ترجمه در `keys/components/progressStepper.ts` تعریف و در `Fa.ts` و `En.ts` مقداردهی می‌شوند. مثال‌های ثبت‌شده شامل پیش‌فرض، همهٔ وضعیت‌ها و چیدمان عمودی هستند. راهنمای مصرف‌کننده در `docs/consumers/components/fetch/steppers/progress-stepper.md` قرار دارد.

## بررسی نهایی

- رندر هر چهار وضعیت، چیدمان افقی/عمودی و جهت RTL بررسی شود.
- ترتیب درخواست‌ها، انتقال پارامترهای متناظر، سقف تلاش مجدد و توقف پس از شکست با `fetch` mock بررسی شوند.
- اطمینان حاصل شود که `dispose()` از تغییر وضعیت پس از پاسخ درخواست در حال اجرا جلوگیری می‌کند.
- تست Vitest، build، بررسی lazy manifest و بررسی مستندات مصرف‌کننده اجرا شوند.
