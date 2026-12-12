# Workflow (`componentWorkflow`)

## تب‌های تنظیمات به تعریف مصرف‌کننده

با `prop_stepTypes: WorkflowStepType[]` نوع مراحل و تب‌های تنظیمات هر نوع را یکجا تعریف کنید. هر نوع `{id, name?, groupId?, icon?, programs?, conditions?}` است. شناسهٔ ثابت `id` در `node.stepType` ذخیره می‌شود؛ `name` عنوان پالت و عنوان اولیهٔ مرحله است و برای نوع‌های سفارشی الزامی است. `icon` شناسهٔ کاتالوگ آیکون‌هاست؛ `rectangle` شکل مستطیلی پیش‌فرض را نگه می‌دارد. شناسه‌ها باید یکتا باشند؛ `linear`، `__proto__`، `prototype` و `constructor` رزرو هستند.

مقدار پیش‌فرض `prop_stepTypes` برابر `[{id: "process", icon: "rectangle"}]` است. گزینه‌های Start و End همیشه وجود دارند؛ برای شخصی‌سازی آن‌ها اعضایی با شناسهٔ `start` و `end` اضافه کنید. این دو شناسه رفتار ساختاری ثابت دارند؛ سایر نوع‌ها از نظر ساختاری `linear` هستند. آرایهٔ خالی فقط Start و End را در پالت نگه می‌دارد. `prop_workflowSelectedShape` شناسهٔ نوع انتخاب‌شده، مثلاً `process` یا `http_request` است.

## گروه‌بندی و جست‌وجوی مراحل در sidebar

پالت پیش‌فرض، گروه‌ها را با `componentCollapse` و گزینه‌های هر گروه را با `componentMenuMore` عمودی نمایش می‌دهد. گزینه‌ها مستقیماً با آیکون و عنوان دیده می‌شوند و کلیک روی آن‌ها حالت قراردادن مرحله روی بورد را فعال می‌کند؛ نیازی به بازکردن منوی سه‌نقطه نیست.

گروه ثابت `system` با عنوان ترجمه‌پذیر «مراحل سیستمی / System stages» همیشه در ابتدا قرار می‌گیرد و شامل `start` و `end` است. حتی با تعریف `name`، `icon` یا `groupId` برای این دو نوع، گروه آن‌ها تغییر نمی‌کند. پس از ساخت Start، گزینهٔ آن مخفی می‌شود و پس از حذف آن برمی‌گردد؛ End همچنان قابل انتخاب است.

مصرف‌کننده با `prop_stepGroups: WorkflowStepGroup[]` گروه‌های سناریو را به ترتیب نمایش تعریف می‌کند. هر گروه `{id: string, title: string}` است و `groupId` هر نوع به شناسهٔ گروه اشاره می‌کند. عنوان گروه‌های مصرف‌کننده رشته است؛ برای تغییر زبان آن‌ها، آرایهٔ گروه‌ها را با عنوان‌های ترجمه‌شده به‌روز کنید. شناسه‌ها باید یکتا، غیرخالی و بدون فاصلهٔ ابتدا و انتها باشند؛ `system`، `other`، `__proto__`، `prototype` و `constructor` رزرو هستند. عنوان خالی نیز نامعتبر است.

```ts
const workflow = await Framework.UI.Category.UI.Contents.Workflow.load({
  prop_stepGroups: [
    {id: "data", title: "عملیات داده"},
    {id: "communication", title: "ارتباطات"},
  ],
  prop_stepTypes: [
    {id: "fetch", name: "دریافت اطلاعات", groupId: "data", icon: "fileApplication"},
    {id: "save", name: "ثبت اطلاعات", groupId: "data"},
    {id: "notify", name: "ارسال پیام", groupId: "communication", icon: "userEmail1"},
    {id: "process"}, // گروه «سایر مراحل»
  ],
});
```

گروه خالی نمایش داده نمی‌شود. نوع‌های بدون `groupId` یا با شناسهٔ گروه تعریف‌نشده، در گروه ترجمه‌پذیر `other` («سایر مراحل / Other stages») پس از گروه‌های سناریو قرار می‌گیرند. تعریف‌های قدیمی بدون گروه همچنان کار می‌کنند. گروه‌ها به‌صورت پیش‌فرض باز هستند؛ وضعیت باز و بستهٔ آن‌ها در طول عمر کامپوننت، هنگام انتخاب مرحله و بازسازی پالت حفظ می‌شود.

ورودی جست‌وجوی بالای پالت، عنوان و شناسهٔ نوع مرحله را بدون حساسیت به بزرگی حروف فیلتر می‌کند. هنگام جست‌وجو فقط گروه‌های دارای نتیجه نمایش داده شده و موقتاً باز می‌شوند. با پاک‌کردن جست‌وجو، وضعیت قبلی گروه‌ها برمی‌گردد. نبود نتیجه با پیام ترجمه‌پذیر نمایش داده می‌شود. گروه‌بندی یک سطح دارد.

تغییر واکنشی `prop_stepGroups` یا `prop_stepTypes` پالت را به‌روز می‌کند. گروه‌ها و `groupId` فقط برای سازمان‌دهی پالت هستند و داخل schema گراف یا export ذخیره نمی‌شوند؛ `node.stepType` همچنان شناسهٔ پایدار مرحله است. محتوای سفارشی `prop_sideBarContent` جایگزین این پالت، گروه‌بندی و جست‌وجو می‌شود. نوع `WorkflowStepGroup` از ماژول Workflow صادر می‌شود.

## تعریف برنامه‌های تنظیمات

هر عضو `programs` با ساختار `{name, title, initialValue?, render}` یک تب اختصاصی همان نوع می‌سازد: `name` شناسهٔ ثابت تب و کلید `node.progress[name]` است. نام تب‌ها داخل هر نوع باید یکتا باشند؛ `public`، `__proto__`، `prototype` و `constructor` رزرو هستند. نبودن `programs` تب‌های داخلی Start را حفظ می‌کند؛ `programs: []` فقط تب عمومی را نمایش می‌دهد. تب عمومی برای عنوان و توضیحات در همهٔ مراحل باقی می‌ماند. داده‌های قبلی `config`، `forms` و `keys` با ویرایش تب‌های سفارشی حفظ می‌شوند. API قبلی `prop_program` با `programs` هر نوع جایگزین شده است.

```ts
const workflow = await Framework.UI.Category.UI.Contents.Workflow.load({
  prop_stepTypes: [{
    id: "http_request",
    name: "درخواست API",
    icon: "fileApplication",
    programs: [{
    name: "request",
    title: "تنظیمات درخواست",
    initialValue: {url: ""},
    render: ({node, name, value, setValue}) => {
      const input = document.createElement("input");
      input.value = String((value as {url: string}).url ?? "");
      const update = () => setValue({url: input.value});
      input.addEventListener("input", update);

      return {
        content: input,
        validate: () => ({
          status: !!input.value.trim(),
          errors: input.value.trim() ? [] : ["نشانی الزامی است"],
        }),
        dispose: () => input.removeEventListener("input", update),
      };
    },
    }],
  }],
});
```

`render` به‌صورت همگام برای هر تب و هر بار بازکردن تنظیمات فراخوانی می‌شود. `node` یک snapshot مستقل از مرحله، `name` کلید برنامه و `value` یک کپی مستقل از مقدار فعلی است. اگر مقدار ذخیره‌شده وجود نداشته باشد، `initialValue` و در نبود آن `{}` استفاده می‌شود؛ مقدارهای `null` و `false` حفظ می‌شوند. برای ثبت تغییرات موقت باید `setValue` فراخوانی شود؛ تغییر مستقیم `value` دادهٔ مرحله را تغییر نمی‌دهد.

خروجی `render` شامل `content` از نوع `HTMLElement` یا `CoreReactive.App` و دو تابع اختیاری `validate` و `dispose` است. مصرف‌کننده در `dispose` منابع و کامپوننت‌های ساخته‌شدهٔ خود را آزاد می‌کند. همهٔ ویرایشگرها هنگام تأیید اعتبارسنجی می‌شوند؛ خطاها با عنوان تب نمایش داده می‌شوند و اولین تب نامعتبر فعال می‌شود. فقط پس از معتبر بودن همهٔ تب‌ها، تغییرات یکجا ذخیره می‌شوند. انصراف و بستن پنجره تغییرات را کنار می‌گذارند و `setValue` مربوط به ویرایشگر بسته‌شده دیگر اثری ندارد. تغییر `prop_stepTypes` پنجرهٔ باز را می‌بندد، ویرایشگرها را پاک‌سازی می‌کند و پالت را به‌روز می‌کند.

در خروجی `call_getSchema()` فقط دادهٔ JSON‌پذیر ذخیره می‌شود؛ تعریف برنامه و توابع `render` داخل schema نیستند:

```json
{
  "id": "node-1",
  "type": "linear",
  "stepType": "http_request",
  "title": "درخواست",
  "x": 100,
  "y": 100,
  "progress": {
    "request": {"url": "/api/users"}
  }
}
```

`call_setSchema()` مقادیر `progress` را پیش از جایگزینی گراف اعتبارسنجی می‌کند. داده‌های تب‌های تعریف‌نشده نیز حفظ می‌شوند. schemaهای قدیمی بدون `stepType` پذیرفته می‌شوند و مراحل `linear` آن‌ها از تعریف `process` استفاده می‌کنند. شناسهٔ ناشناخته و داده‌هایش حفظ می‌شوند و در تنظیمات مرحله پیام نوع ناشناخته نمایش داده می‌شود. نوع‌های `WorkflowStepType`، `WorkflowProgram`، `WorkflowProgramContext`، `WorkflowProgramEditor` و `WorkflowProgress` از ماژول Workflow صادر می‌شوند. تعریف نوع‌ها و توابع render داخل schema ذخیره نمی‌شوند.

پنجرهٔ تنظیمات مرحله به‌صورت `fullSize` باز می‌شود. جدول‌های `Config` و `Forms` علاوه بر برچسب، کلید و نوع فیلد، ستون «کامپوننت ورودی» دارند؛ گزینه‌های این ستون از کاتالوگ کامپوننت‌های ورودی گرفته می‌شوند و انتخاب پیش‌فرض `component_input` است. شناسهٔ انتخاب‌شده در ویژگی `component` هر فیلد ذخیره و همراه schema صادر و بازیابی می‌شود. این ویژگی اختیاری است تا schemaهای قبلی همچنان معتبر بمانند.

تب `Response` (پاسخ) در تنظیمات Start، فیلدهای خروجی را با `componentTableEdit` تعریف می‌کند. جدول فقط ستون‌های برچسب، کلید و نوع داده (`text`، `number`، `boolean` و `json`) دارد و فاقد ستون کامپوننت ورودی و گزینهٔ تنظیمات فیلد است. این فیلدها در `node.response` ذخیره و همراه schema صادر و بازیابی می‌شوند. عنوان تب و ستون‌ها بر اساس زبان فعال نمایش داده می‌شوند.

هنگام تأیید تنظیمات Start، نتیجهٔ `fn_checkValidate()` جدول‌های `Config`، `Forms`، `Response` و هر سه جدول تب `keys` بررسی می‌شود. خطاها با نام تب و بخش در `componentMessages` بالای تب‌ها نمایش داده می‌شوند؛ تا رفع همهٔ خطاها، پنجره باز می‌ماند و تغییرات ذخیره نمی‌شوند.

تب `keys` فقط برای مرحلهٔ Start در دسترس است و سه `componentCollapse` برای `warning`، `error` و `success` دارد. بدنهٔ هر بخش یک `componentTableEdit` با امکان افزودن و حذف ردیف است. ستون `code` با `componentInput` عددی و اعتبارسنجی الزامی و عدد معتبر، و ستون `message` با `componentInput` متنی و اعتبارسنجی الزامی ساخته می‌شوند؛ پیام خالی یا فقط فاصله پذیرفته نمی‌شود. صفر یک کد معتبر است.

تأیید پنجره، داده‌ها را در `keys` مرحله ذخیره می‌کند؛ انصراف تغییرات ثبت‌نشده را کنار می‌گذارد. `call_getSchema()` و `call_setSchema()` و دانلود/آپلود JSON این اطلاعات را حفظ می‌کنند. قرارداد `keys` برابر `{warning: WorkflowMessageKey[], error: WorkflowMessageKey[], success: WorkflowMessageKey[]}` است و هر `WorkflowMessageKey` ساختار `{id: string, code: number, message: string}` دارد. schemaهای قدیمی بدون `keys` همچنان معتبرند. اگر همهٔ بخش‌ها خالی باشند، فیلد اختیاری `keys` هنگام تأیید حذف می‌شود.

```json
{
  "warning": [{"id": "warning-1", "code": 100, "message": "اطلاعات را بررسی کنید"}],
  "error": [{"id": "error-1", "code": 400, "message": "درخواست نامعتبر است"}],
  "success": [{"id": "success-1", "code": 0, "message": "عملیات موفق بود"}]
}
```

متن‌های رابط، پیام‌های حذف، نوع فیلدها و برچسب‌های دسترس‌پذیری از language فارسی و انگلیسی استفاده می‌کنند. نام فنی کامپوننت‌ها و شناسه‌های schema مستقل از زبان هستند.

یک board از نوع SVG برای workflow فراهم می‌کند. این wrapper از قابلیت‌های zoom و pan در `componentMouseScroller` استفاده می‌کند و در نوار کناری یک palette قابل انتخاب برای شکل‌های شروع، پردازش (`process`) و پایان دارد.

نوار پایین (`prop_sideBarBottomContent`) به‌صورت پیش‌فرض یک `componentButton` با عنوان `render` و آیکون Play دارد. فاصلهٔ بالای دکمه با `Css_Margin` از تنظیم واکنشی `Settings.SizeName` محاسبه می‌شود. کلیک روی آن یک `componentWindow` با عنوان `render` باز می‌کند و فیلدهای ذخیره‌شدهٔ بخش `Forms` مرحلهٔ Start را با `componentCustomForm` در حالت `RUN` نمایش می‌دهد. در ابتدای پنجره یک `componentInputAcl` تک‌گزینه‌ای، پیکربندی‌های `prop_configs` را برای انتخاب config اجرا نمایش می‌دهد. با تغییر انتخاب، فرم تازه ساخته می‌شود و یک کپی مستقل از پیکربندی در `prop_customFormFormOptions.prop_data.CONFIG` قرار می‌گیرد؛ بدون انتخاب، مقدار آن `null` است. انتخاب هنگام باز کردن دوباره حفظ می‌شود و با حذف پیکربندی پاک می‌شود. کلیک‌های بعدی همان پنجره را با فرم تازه از آخرین تنظیمات ذخیره‌شده باز می‌کنند. پنجره و فرم همراه `dispose()` گردش‌کار پاک‌سازی می‌شوند. تنظیم محتوای سفارشی برای نوار پایین، جایگزین این دکمه می‌شود و `prop_sideBarBottomHas: false` نوار را مخفی می‌کند.

برای ساخت فرم، تنظیمات مرحلهٔ Start را باز کنید، ردیف‌های جدول `Forms` را بسازید و با تأیید پنجره ذخیره کنید. `Config` جزو فرم نمایش‌داده‌شده نیست. نوع‌های فرم همان نوع‌های `CustomForm` هستند؛ `label` و `name` حفظ می‌شوند و تنظیمات `defaultValue`، `placeholder`، `required` و `componentProperties` به قرارداد فرم منتقل می‌شوند. گزینه‌های Radio و Select از `componentProperties.prop_options` یا `prop_columns` خوانده می‌شوند؛ تنظیم قدیمی `options` به شکل آرایه یا متن چندخطی نیز پشتیبانی می‌شود. مقدارهای پیش‌فرض بولی مانند `false` حفظ می‌شوند. فرم درخواست شبکه اجرا نمی‌کند و ویرایش مقدارها در آن، schema اصلی Workflow را تغییر نمی‌دهد. نبودن مرحلهٔ Start یا فیلدهای ذخیره‌شده با پیام فارسی/انگلیسی نمایش داده می‌شود.

آیکون `setting` در نوار بالا پنجرهٔ تنظیمات گردش‌کار را باز می‌کند. این پنجره با `componentTabs` تب‌بندی شده و تب‌های `Public` و `Config` را به همین ترتیب نمایش می‌دهد؛ هنگام باز شدن، `Public` فعال است. تب `Public` یک `componentCustomForm` در حالت `RUN` با دو `componentInput` الزامی برای عنوان و نام گردش‌کار دارد. نام فقط حروف کوچک انگلیسی، ارقام انگلیسی و `_` را می‌پذیرد؛ حروف بزرگ، فاصله، حروف فارسی و سایر کاراکترها نامعتبرند. تأیید فرم، عنوان و نام را در `prop_workflowTitle` و `prop_workflowName` ذخیره می‌کند. تغییرات ثبت‌نشده با باز کردن دوباره کنار گذاشته می‌شوند. این دو مقدار مستقل از schema گراف نگهداری می‌شوند.

فرم `Public` با `prop_showBtnSubmit: false` ساخته می‌شود؛ دکمهٔ داخلی submit ندارد. دکمهٔ تأیید `componentWindow` ابتدا `fn_checkValidation()` فرم را اجرا می‌کند. اگر `status` برابر `false` باشد، تب `Public` فعال می‌شود، پیام‌های `errors` با `componentMessages` در بخش پیام‌های پنجره، بالای تب‌ها نمایش داده می‌شوند و پنجره باز می‌ماند. با `status: true` پیام‌ها پاک شده و `fn_submit(event)` اجرا می‌شود؛ عنوان و نام ذخیره و پنجره بسته می‌شود. هنگام باز کردن دوبارهٔ تنظیمات، پیام‌های قبلی پاک می‌شوند.

تب `Config` محتوای مدیریت پیکربندی‌ها را نمایش می‌دهد. انتخاب‌گر `componentInputAcl` شامل پیکربندی‌های ثبت‌شده و گزینهٔ «پیکربندی جدید» است. عنوان با `componentInput` و مقادیر با `componentCustomForm` در حالت `RUN` و بر اساس فیلدهای تب `Config` مرحلهٔ Start ویرایش می‌شوند. تأیید فرم، پیکربندی را ثبت یا ویرایش می‌کند؛ لغو و بستن پنجره تغییرات ثبت‌نشده را کنار می‌گذارد. برای پیکربندی انتخاب‌شده، دکمهٔ حذف یک `componentWindowConfirm` باز می‌کند.

قرارداد هر پیکربندی `WorkflowConfig = {id: string; title: string; values: Record<string, WorkflowSettingValue>}` است. `prop_configs` ورودی اولیه و وضعیت فعلی این لیست است؛ با `get("prop_configs")` خوانده و با `set("prop_configs", configs)` جایگزین می‌شود. مقادیر `number` به عدد، `boolean` به بولی و `json` به مقدار JSON تبدیل می‌شوند. این داده‌ها داخل خروجی `call_getSchema()` قرار نمی‌گیرند و `call_setSchema()` آن‌ها را تغییر نمی‌دهد. تعریف فیلدهای تب `Config` همچنان جزو schema است.

```ts
const workflow = await Framework.UI.Category.UI.Contents.Workflow.load({
  prop_configs: [{id: "production", title: "Production", values: {host: "example.com"}}]
}, {
  CONFIG_CONFIRM: (_event, {CONFIG, CONFIGS}) => {
    // CONFIG پیکربندی ثبت‌شده و CONFIGS لیست کامل به‌روز است.
    persistConfigs(CONFIGS);
  },
  CONFIG_DELETE: (_event, {CONFIG, CONFIGS}) => {
    // فقط پس از تأیید حذف اجرا می‌شود.
    persistConfigs(CONFIGS);
  }
});
```

payload رویدادها snapshot مستقل است؛ تغییر آن، مقادیر داخل کامپوننت را تغییر نمی‌دهد. شناسهٔ پیکربندی در ویرایش ثابت می‌ماند و پیکربندی جدید شناسهٔ تولیدشده دارد.

هر آیتم palette داخل `componentBorder` نمایش داده می‌شود. رنگ شکل و متن در حالت عادی `SHAN / GRADE_1` و هنگام انتخاب `PRIMARY / GRADE_1` است.

پس از انتخاب شکل، sidebar موقتاً مخفی می‌شود و پیش‌نمایش نیمه‌شفاف SVG همراه موس روی board نمایش داده می‌شود. با کلیک، شکل در همان محل ثبت و انتخاب پاک می‌شود؛ sidebar بدون انتخاب فعال برمی‌گردد. با `Escape` می‌توان بدون افزودن شکل، انتخاب را لغو کرد. کشیدن برای pan شکل اضافه نمی‌کند. محتوای board فقط SVG است؛ HTML، canvas و `foreignObject` پذیرفته نمی‌شوند.

## نتیجه‌های ممکن سرویس و مدل پاسخ هر نتیجه

ویژگی اختیاری `conditions` در هر عضو `prop_stepTypes`، نتیجه‌های ممکن backend را با قرارداد `WorkflowCondition = {code, title, data}` معرفی می‌کند. هر نتیجه مدل دادهٔ خودش را دارد؛ مدل واحد `responseModel.data` تعریف نمی‌شود. همهٔ مراحل با یک `stepType` از همین شناسنامه استفاده می‌کنند.

```ts
const workflow = await Framework.UI.Category.UI.Contents.Workflow.load({
  prop_stepTypes: [{
    id: "find_user",
    name: "جست‌وجوی کاربر",
    conditions: [
      {
        code: 10001,
        title: "user find",
        data: {
          userId: "integer",
          username: "string",
          userfamily: "string",
          userEmail: "string",
          profile: {active: "boolean"},
          roles: {type: "array", items: "string"}
        }
      },
      {code: 10002, title: "user not found", data: null}
    ]
  }]
});
```

`code` یک عدد صحیح امن جاوااسکریپت است و در هر نوع مرحله باید یکتا باشد؛ کد صفر برای مسیر داخلی «در هر حال» رزرو است و در `conditions` سرویس پذیرفته نمی‌شود. تکرار یک کد غیرصفر در نوع‌های متفاوت مجاز است. `title` عنوان نمایشی غیرخالی نتیجه است. `data` الزامی است: یک مدل شیء برای فیلدهای مورد انتظار، یا `null` برای نتیجهٔ بدون داده. `{}` هم مدل شیء بدون فیلد است.

نوع `WorkflowResponseModel` برای هر فیلد، یکی از رشته‌های `string`، `integer`، `number`، `boolean` و `null`، یک مدل شیء تو‌در‌تو، یا `{type: "array", items: WorkflowResponseModel}` است. برای نمونه، آرایهٔ کاربران با `{type: "array", items: {userId: "integer", username: "string"}}` تعریف می‌شود. رشتهٔ `"null"` نوع یک فیلد را توصیف می‌کند؛ مقدار `data: null` نبود دادهٔ نتیجه را نشان می‌دهد. نام فیلد خالی و نام‌های `__proto__`، `prototype` و `constructor` پذیرفته نمی‌شوند؛ عمق مدل حداکثر ۵۰ است.

این تعریف‌ها هم هنگام ساخت کامپوننت و هم هنگام تغییر `prop_stepTypes` اعتبارسنجی می‌شوند. نبودن `conditions` یا آرایهٔ خالی معتبر است و با تعریف‌های قبلی سازگار می‌ماند. نوع‌های `WorkflowCondition` و `WorkflowResponseModel` از ماژول Workflow صادر می‌شوند.

`conditions` شناسنامهٔ نتیجه‌های ممکن است؛ پاسخ واقعی سرویس جزو آن نیست. برای مثال، دریافت کد `10001` از backend به مدل دادهٔ اولین نتیجه اشاره می‌کند. فیلدهای مشترک پاسخ مانند `status` و `messages` در قرارداد عمومی سرویس باقی می‌مانند. تعریف‌های کامل `conditions` مانند `programs` در schema گراف یا فایل خروجی ذخیره نمی‌شوند؛ هنگام بازیابی گراف، مصرف‌کننده آن‌ها را دوباره از طریق `prop_stepTypes` فراهم می‌کند. انتخاب شرط هر مسیر در schema ذخیره می‌شود؛ اجرای سرویس و ارزیابی پاسخ واقعی بر عهدهٔ اجراکنندهٔ گردش‌کار است.

## انتخاب شرط مسیر

با کلیک روی دایرهٔ خروجی مرحله، منوی `componentInputSelectOption` کنار همان دایره باز می‌شود. گزینه‌ها فقط از `conditions` نوع مرحلهٔ مبدأ خوانده می‌شوند و با قالب `[code] - title` نمایش داده می‌شوند. اولین گزینه همیشه `[0] - در هر حال` در فارسی و `[0] - anyway` در انگلیسی است؛ این گزینه یعنی گردش‌کار با هر پاسخ مرحله ادامه پیدا کند و نقش fallback صرفاً هنگام ناموفق‌بودن سایر شرط‌ها را ندارد. مرحلهٔ فاقد `conditions` یا نوع ناشناخته هم این گزینه را دارد.

تا پیش از انتخاب یک گزینه، اتصال شروع نمی‌شود. پس از انتخاب، پیش‌نمایش مسیر و دایره‌های ورودی مراحل نمایش داده می‌شوند؛ با کلیک روی دایرهٔ ورودی مقصد، مسیر با شرط انتخاب‌شده ساخته می‌شود. `Escape`، کلیک بیرون منو یا لغو پیش‌نمایش، عملیات را بدون افزودن مسیر کنار می‌گذارند. تغییر `prop_stepTypes` و بارگذاری schema نیز انتخاب ناتمام را لغو می‌کنند.

هر مسیر یک `condition: WorkflowRouteCondition` الزامی با ساختار `{code: number, title: string}` دارد. کد و عنوان انتخاب‌شده snapshot مستقل‌اند و همراه خروجی JSON ذخیره و بازیابی می‌شوند؛ مدل `data` روی مسیر تکرار نمی‌شود. برچسب `[code] - title` روی مسیر نمایش داده می‌شود، با جابه‌جایی مراحل جابه‌جا می‌شود و با کلیک روی آن می‌توان مسیر را انتخاب کرد. عنوان نمایشی شرط صفر با تغییر زبان به‌روز می‌شود؛ مقدار ذخیره‌شدهٔ آن همیشه `{code: 0, title: "anyway"}` است. عنوان سایر شرط‌ها همان عنوان هنگام ساخت مسیر باقی می‌ماند، حتی اگر تعریف نوع مرحله بعداً در دسترس نباشد.

```json
{
  "id": "route-1",
  "source": "find-user-node",
  "target": "show-user-node",
  "condition": {"code": 10001, "title": "user find"}
}
```

مسیر تکراری با مبدأ، مقصد و کد شرط یکسان ساخته نمی‌شود؛ اتصال همان دو مرحله با کدهای متفاوت مجاز است. schemaهای قدیمی بدون `condition` هنگام بارگذاری به شرط صفر تبدیل می‌شوند؛ خروجی جدید همیشه شرط دارد. شرط صریح نامعتبر، عنوان خالی، کد غیرصحیح یا مسیر تکراری هنگام بارگذاری رد می‌شود. نوع `WorkflowRouteCondition` و ثابت `WORKFLOW_ANYWAY_CONDITION` از ماژول Workflow صادر می‌شوند.

## خلاصهٔ مصرف‌کننده

`component_workflow` · slug: `workflow` · نسخهٔ `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Contents.Workflow` · **Content Components** (`contents`).

```json
{"componentId":"component_workflow","name":"componentWorkflow","version":"v1.0.0","slug":"workflow","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Contents.Workflow","loadMethod":"load","methods":["CONFIG_CONFIRM","CONFIG_DELETE"]}
```

## دسته‌بندی

**Content Components**
شناسه‌ها: `contents`.

## استفادهٔ پایه

board داخلی یک SVG با ابعاد `2400 × 1600` است. مقدار پیش‌فرض `prop_content` برابر `null` است؛ این prop فقط محتوای اولیهٔ SVG را در لایه‌ای مستقل از شکل‌های افزوده‌شده قرار می‌دهد. ابعاد نمایش wrapper با `styles` یا `prop_structureStyles` تعیین می‌شود.

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const content = document.createElementNS("http://www.w3.org/2000/svg", "g");
const workflow = await Framework.UI.Category.UI.Contents.Workflow.load({
  prop_content: content,
  prop_toolsZoomHas: true,
  prop_toolsColorModeHas: true,
  prop_sideBarHas: true,
  prop_sideBarTopHas: true,
  prop_sideBarBottomHas: true,
  styles: {width: "100%", height: "700px"},
  prop_structureStyles: {height: "100%"}
});

document.querySelector<HTMLElement>("#app")!.append(workflow.getElement());
```

## خروجی استاندارد گردش‌کار

هر زمان می‌توان وضعیت فعلی را با `workflow.call_getSchema()` دریافت کرد:

```ts
const schema = workflow.call_getSchema();
const json = JSON.stringify(schema);
```

ساختار خروجی همیشه دو بخش `nodes` و `routes` دارد؛ برای board خالی هر دو آرایه خالی هستند:

منوی هر مرحله گزینهٔ «انتخاب آیکون مرحله» دارد که منوی `componentInputIcon` را باز می‌کند. پس از تأیید، آیکون به جای شکل مرحله نمایش داده می‌شود؛ عنوان و نقاط اتصال حفظ می‌شوند. انتخاب در ویژگی اختیاری `icon` مرحله با ساختار `{icon: "statusMoon", size: 24, primaryColor: null, secondaryColor: null}` ذخیره و با `call_setSchema()` بازیابی می‌شود.

```json
{
  "nodes": [
    {"id": "node-1", "type": "start", "title": "شروع", "x": 100, "y": 100},
    {"id": "node-2", "type": "linear", "title": "پردازش", "x": 300, "y": 100}
  ],
  "routes": [
    {"id": "route-1", "source": "node-1", "target": "node-2", "condition": {"code": 0, "title": "anyway"}}
  ]
}
```

نوع مرحله یکی از `start`, `linear`, `end` است؛ `linear` شناسهٔ داخلی مرحلهٔ `process` است. عنوان فعلی و مختصات گوشهٔ بالا-چپ مرحله در دستگاه مختصات board ثبت می‌شوند؛ zoom و pan مختصات خروجی را تغییر نمی‌دهند. شناسه‌ها در طول عمر نمونه ثابت‌اند و با حذف دوباره استفاده نمی‌شوند. مسیرها با `source` و `target` به شناسهٔ مراحل اشاره می‌کنند و شرط انتخاب‌شده را در `condition` نگه می‌دارند.

خروجی یک snapshot مستقل و JSON‌پذیر است؛ تغییر آن کامپوننت را تغییر نمی‌دهد. ایجاد، جابه‌جایی، ویرایش عنوان و حذف تأییدشده در فراخوانی بعدی منعکس می‌شوند. فیلدهای ذخیره‌شدهٔ `config`، `forms` و `response` هر مرحله نیز در خروجی قرار می‌گیرند. پیش‌نمایش، selection، پنجره‌ها، عنوان و نام عمومی گردش‌کار، مقادیر `prop_configs` و SVG سفارشی `prop_content` در خروجی نیستند.

برای بارگذاری snapshot از `workflow.call_setSchema(JSON.parse(json))` استفاده کنید. ورودی پیش از جایگزینی گراف اعتبارسنجی می‌شود؛ این متد گره‌ها و مسیرها را بازسازی می‌کند و پیکربندی‌های runtime را تغییر نمی‌دهد.

## Propها

`componentWorkflow` props مربوط به `componentMouseScroller` را می‌پذیرد. موارد پرکاربرد:

| Prop | نوع | پیش‌فرض در Workflow | کاربرد |
|---|---|---:|---|
| `prop_content` | `SVGElement \| null` | `null` | محتوای اولیهٔ SVG؛ تغییر آن شکل‌های اضافه‌شده را حذف نمی‌کند. |
| `prop_stepTypes` | `WorkflowStepType[]` | `[{id: "process", icon: "rectangle"}]` | تعریف نوع مراحل، آیکون، تب‌های اختصاصی در `programs` و نتیجه‌های ممکن سرویس با مدل دادهٔ هر نتیجه در `conditions`؛ Start و End ثابت هستند. |
| `prop_stepGroups` | `WorkflowStepGroup[]` | `[]` | گروه‌های سناریو با `{id, title}`؛ هر نوع با `groupId` به گروه متصل می‌شود. گروه‌های سیستم و سایر مراحل داخلی هستند. |
| `prop_configs` | `WorkflowConfig[]` | `[]` | پیکربندی‌های ثبت‌شده؛ مستقل از schema گردش‌کار. |
| `prop_workflowTitle`, `prop_workflowName` | `string` | `""`, `""` | عنوان و نام عمومی؛ مستقل از schema گراف و قابل ویرایش از تب Public. |
| `prop_zoom`, `prop_zoomMin`, `prop_zoomMax`, `prop_zoomStep` | `number` | `1`, `0.4`, `3`, `1.0015` | کنترل zoom. |
| `prop_toolsZoomHas`, `prop_toolsColorModeHas` | `boolean` | `true`, `true` | toolbarهای zoom و حالت رنگ. |
| `prop_sideBarHas`, `prop_sideBarTopHas`, `prop_sideBarBottomHas` | `boolean` | `true` | نمایش نوارهای جانبی. |
| `prop_sideBarWidth`, `prop_sideBarTopWidth`, `prop_sideBarBottomWidth` | `number \| null` | عرض کناری `240`؛ نوارهای بالا/پایین `40` | اندازهٔ نوارها؛ عرض پیش‌فرض پالت برای عنوان گروه‌ها و مراحل در نظر گرفته شده است. |
| `prop_workflowSelectedShape` | `string \| null` | `null` | شناسهٔ نوع انتخاب‌شده از پالت، مانند `start`، `process` یا شناسهٔ سفارشی. |
| `prop_workflowSelectedNode` | `string \| null` | `null` | شناسهٔ گرهٔ انتخاب‌شده روی board؛ انتخاب با کلیک یا تغییر این prop همگام می‌شود. |
| `prop_colorMode` | `"light" \| "dark"` | `"light"` | حالت رنگ. |
| `prop_scrollLeft`, `prop_scrollTop` | `number` | `0`, `0` | موقعیت اولیهٔ canvas. |
| `styles`, `prop_structureStyles` | style map | عرض/ارتفاع viewport و ارتفاع داخلی `100%` | ابعاد wrapper و canvas. |

## مثال‌های ثبت‌شده

برای این کامپوننت در source فعلاً مثال ثبت‌شده‌ای وجود ندارد.

## منابع

- [Lazy framework](../../../README.md#lazy-loading) · [مستند Mouse Scroller](../mouse-scroller/mouse-scroller.md) · [Component discovery](../../../../mcp/component-discovery.md)

## HELPER METHODS

این جدول متدهای اختصاصی‌ای را نشان می‌دهد که مصرف‌کننده مستقیماً روی نمونه فراخوانی می‌کند. متدهای عمومی مشترک مانند `get`, `set`, `getElement`, `getReactiveElement` و `dispose` در اینجا تکرار نمی‌شوند؛ callbackها در بخش EVENTS مستند شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| `call_getSchema()` | دریافت schema | snapshot مستقل وضعیت فعلی با دو بخش `nodes` و `routes`. | — | `WorkflowSchema` |
| `call_setSchema(input)` | بارگذاری schema | اعتبارسنجی و جایگزینی گره‌ها و مسیرها با حفظ پیکربندی‌های runtime. | `input: unknown` | `void` |

## EVENTS

callbackها با امضای `(event, dataArgs, componentArgs)` اجرا می‌شوند. `dataArgs` دادهٔ رخداد و `componentArgs` مقادیر propهایی است که در تنظیم callback تعریف شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| `CONFIG_CONFIRM` | تأیید پیکربندی | پس از ثبت یا ویرایش پیکربندی اجرا می‌شود. | `dataArgs: {CONFIG: WorkflowConfig; CONFIGS: WorkflowConfig[]}` | `void` |
| `CONFIG_DELETE` | حذف پیکربندی | پس از تأیید حذف اجرا می‌شود. | `dataArgs: {CONFIG: WorkflowConfig; CONFIGS: WorkflowConfig[]}` | `void` |

## Propهای تکمیلی

این جدول propهای مصرف‌کننده‌ای را فهرست می‌کند که در توضیحات و مثال‌های قبلی این راهنما نیامده‌اند.

| Prop | عنوان | نوع | توضیح |
|---|---|---|---|
| `selector` | سلکتور | string \| null | سلکتور عنصر هدف برای جای‌گذاری کامپوننت |
| `append` | افزودن به عنصر هدف | boolean | اگر فعال باشد، کامپوننت به عنصر هدف اضافه می‌شود؛ در غیر این صورت محتوای عنصر هدف را جایگزین می‌کند. |
| `classList` | کلاس‌های کامپوننت | string[] | فهرست کلاس‌های CSS اعمال‌شده روی عنصر اصلی کامپوننت. |
| `prop_show` | نمایش | boolean | وضعیت نمایش یا مخفی‌بودن کامپوننت. |
| `prop_structureClass` | کلاس‌های ساختار | string[] | فهرست کلاس‌های CSS اعمال‌شده روی لایهٔ ساختاری کامپوننت. |
| `prop_workflowChildName` | نام فرزند workflow | string \| null | نام پایدار این نمونه در workflow والد؛ در slot نام‌دار می‌تواند از نام slot گرفته شود. |
| `prop_borderBackgroundColor_light` | رنگ پس‌زمینه حالت روشن | string \| null | رنگ پس‌زمینه border در حالت روشن |
| `prop_borderBackgroundColor_dark` | رنگ پس‌زمینه حالت تاریک | string \| null | رنگ پس‌زمینه border در حالت تاریک |

## لینک‌های مرتبط

این بخش مسیرهای قابل استفاده برای مطالعهٔ مستندات و دریافت metadata یا source نسخهٔ منتشرشده را نگه می‌دارد.

### مستندات مصرف‌کننده

- [راهنمای lazy framework](../../../README.md#lazy-loading) — بارگذاری component و metadata مسیر.
- [فهرست کامپوننت‌ها](../../README.md) — پیدا کردن راهنماهای مرتبط.
- [راهنمای component discovery برای MCP](../../../../mcp/component-discovery.md) — قرارداد manifest و discovery.

### منابع MCP

- سند همین component: `component-manager://consumer-docs/consumer.components.contents.workflow.workflow`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentWorkflow/props` |
| `methods` | `component-manager://source/components/componentWorkflow/methods` |
| `schemas` | `component-manager://source/components/componentWorkflow/schemas` |
| `main` | `component-manager://source/components/componentWorkflow/main` |
| `definition` | `component-manager://source/components/componentWorkflow/definition` |
