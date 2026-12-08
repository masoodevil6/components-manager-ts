# Workflow (`componentWorkflow`)

## تب‌های تنظیمات به تعریف مصرف‌کننده

با `prop_program` می‌توان تب‌های تنظیمات تمام مراحل (`start`، `linear` و `end`) را تعریف کرد. هر عضو `{name, title, render}` یک تب می‌سازد: `name` شناسهٔ ثابت تب و کلید داده در `node.progress[name]`، و `title` عنوان نمایشی است. نام‌ها باید غیرخالی و یکتا باشند؛ `public`، `__proto__`، `prototype` و `constructor` رزرو هستند.

مقدار پیش‌فرض `prop_program` برابر `null` است و تب‌های قبلی را حفظ می‌کند. آرایهٔ سفارشی جایگزین تب‌های داخلی `Config`، `Forms` و `Keys` می‌شود؛ تب `Public` برای عنوان مرحله باقی می‌ماند. آرایهٔ خالی فقط `Public` را نشان می‌دهد. داده‌های قبلی `config`، `forms` و `keys` با ویرایش تب‌های سفارشی حفظ می‌شوند.

```ts
const workflow = await Framework.UI.Category.UI.Contents.Workflow.load({
  prop_program: [{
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
});
```

`render` به‌صورت همگام برای هر تب و هر بار بازکردن تنظیمات فراخوانی می‌شود. `node` یک snapshot مستقل از مرحله، `name` کلید برنامه و `value` یک کپی مستقل از مقدار فعلی است. اگر مقدار ذخیره‌شده وجود نداشته باشد، `initialValue` و در نبود آن `{}` استفاده می‌شود؛ مقدارهای `null` و `false` حفظ می‌شوند. برای ثبت تغییرات موقت باید `setValue` فراخوانی شود؛ تغییر مستقیم `value` دادهٔ مرحله را تغییر نمی‌دهد.

خروجی `render` شامل `content` از نوع `HTMLElement` یا `CoreReactive.App` و دو تابع اختیاری `validate` و `dispose` است. مصرف‌کننده در `dispose` منابع و کامپوننت‌های ساخته‌شدهٔ خود را آزاد می‌کند. همهٔ ویرایشگرها هنگام تأیید اعتبارسنجی می‌شوند؛ خطاها با عنوان تب نمایش داده می‌شوند و اولین تب نامعتبر فعال می‌شود. فقط پس از معتبر بودن همهٔ تب‌ها، تغییرات یکجا ذخیره می‌شوند. انصراف و بستن پنجره تغییرات را کنار می‌گذارند و `setValue` مربوط به ویرایشگر بسته‌شده دیگر اثری ندارد. تغییر `prop_program` نیز پنجرهٔ باز را می‌بندد و ویرایشگرها را پاک‌سازی می‌کند.

در خروجی `call_getSchema()` فقط دادهٔ JSON‌پذیر ذخیره می‌شود؛ تعریف برنامه و توابع `render` داخل schema نیستند:

```json
{
  "id": "node-1",
  "type": "linear",
  "title": "درخواست",
  "x": 100,
  "y": 100,
  "progress": {
    "request": {"url": "/api/users"}
  }
}
```

`call_setSchema()` مقادیر `progress` را پیش از جایگزینی گراف اعتبارسنجی می‌کند. بخش‌هایی که در `prop_program` فعلی تعریف نشده‌اند نیز حفظ می‌شوند. نوع‌های قرارداد `WorkflowProgram`، `WorkflowProgramContext`، `WorkflowProgramEditor` و `WorkflowProgress` از ماژول Workflow صادر می‌شوند.

پنجرهٔ تنظیمات مرحله به‌صورت `fullSize` باز می‌شود. جدول‌های `Config` و `Forms` علاوه بر برچسب، کلید و نوع فیلد، ستون «کامپوننت ورودی» دارند؛ گزینه‌های این ستون از کاتالوگ کامپوننت‌های ورودی گرفته می‌شوند و انتخاب پیش‌فرض `component_input` است. شناسهٔ انتخاب‌شده در ویژگی `component` هر فیلد ذخیره و همراه schema صادر و بازیابی می‌شود. این ویژگی اختیاری است تا schemaهای قبلی همچنان معتبر بمانند.

هنگام تأیید تنظیمات Start، نتیجهٔ `fn_checkValidate()` جدول‌های `Config`، `Forms` و هر سه جدول تب `keys` بررسی می‌شود. خطاها با نام تب و بخش در `componentMessages` بالای تب‌ها نمایش داده می‌شوند؛ تا رفع همهٔ خطاها، پنجره باز می‌ماند و تغییرات ذخیره نمی‌شوند.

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
    {"id": "route-1", "source": "node-1", "target": "node-2"}
  ]
}
```

نوع مرحله یکی از `start`, `linear`, `end` است؛ `linear` شناسهٔ داخلی مرحلهٔ `process` است. عنوان فعلی و مختصات گوشهٔ بالا-چپ مرحله در دستگاه مختصات board ثبت می‌شوند؛ zoom و pan مختصات خروجی را تغییر نمی‌دهند. شناسه‌ها در طول عمر نمونه ثابت‌اند و با حذف دوباره استفاده نمی‌شوند. مسیرها با `source` و `target` به شناسهٔ مراحل اشاره می‌کنند.

خروجی یک snapshot مستقل و JSON‌پذیر است؛ تغییر آن کامپوننت را تغییر نمی‌دهد. ایجاد، جابه‌جایی، ویرایش عنوان و حذف تأییدشده در فراخوانی بعدی منعکس می‌شوند. فیلدهای ذخیره‌شدهٔ `config` و `forms` هر مرحله نیز در خروجی قرار می‌گیرند. پیش‌نمایش، selection، پنجره‌ها، عنوان و نام عمومی گردش‌کار، مقادیر `prop_configs` و SVG سفارشی `prop_content` در خروجی نیستند.

برای بارگذاری snapshot از `workflow.call_setSchema(JSON.parse(json))` استفاده کنید. ورودی پیش از جایگزینی گراف اعتبارسنجی می‌شود؛ این متد گره‌ها و مسیرها را بازسازی می‌کند و پیکربندی‌های runtime را تغییر نمی‌دهد.

## Propها

`componentWorkflow` props مربوط به `componentMouseScroller` را می‌پذیرد. موارد پرکاربرد:

| Prop | نوع | پیش‌فرض در Workflow | کاربرد |
|---|---|---:|---|
| `prop_content` | `SVGElement \| null` | `null` | محتوای اولیهٔ SVG؛ تغییر آن شکل‌های اضافه‌شده را حذف نمی‌کند. |
| `prop_program` | `WorkflowProgram[] \| null` | `null` | تعریف تب‌های سفارشی تنظیمات مراحل؛ کلید `name` به `progress[name]` متصل است. `null` تب‌های قبلی و `[]` فقط تب عمومی را نمایش می‌دهد. |
| `prop_configs` | `WorkflowConfig[]` | `[]` | پیکربندی‌های ثبت‌شده؛ مستقل از schema گردش‌کار. |
| `prop_workflowTitle`, `prop_workflowName` | `string` | `""`, `""` | عنوان و نام عمومی؛ مستقل از schema گراف و قابل ویرایش از تب Public. |
| `prop_zoom`, `prop_zoomMin`, `prop_zoomMax`, `prop_zoomStep` | `number` | `1`, `0.4`, `3`, `1.0015` | کنترل zoom. |
| `prop_toolsZoomHas`, `prop_toolsColorModeHas` | `boolean` | `true`, `true` | toolbarهای zoom و حالت رنگ. |
| `prop_sideBarHas`, `prop_sideBarTopHas`, `prop_sideBarBottomHas` | `boolean` | `true` | نمایش نوارهای جانبی. |
| `prop_sideBarWidth`, `prop_sideBarTopWidth`, `prop_sideBarBottomWidth` | `number \| null` | عرض کناری `150`؛ نوارهای بالا/پایین `40` | اندازهٔ نوارها. |
| `prop_workflowSelectedShape` | `"start" \| "linear" \| "end" \| null` | `null` | شکل انتخاب‌شده از palette نوار کناری؛ با انتخاب هر شکل به‌روزرسانی می‌شود. |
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
