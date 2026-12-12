# MCP برای مصرف‌کنندگان

بستهٔ `component-manager` یک فرمان MCP محلی و فقط‌خواندنی ارائه می‌کند. این MCP به AI host اجازه می‌دهد راهنماهای مصرف‌کننده، metadata کامپوننت‌ها و آیکون‌ها را جست‌وجو کند. این ابزار API اجرای برنامه یا factoryهای UI را اجرا نمی‌کند.

## پیش‌نیاز

- نسخه‌ای از `component-manager` که فرمان `component-manager-mcp` را شامل شود.
- Node.js نسخهٔ 20 یا بالاتر.
- یک MCP host با پشتیبانی از transport نوع stdio.
- اگر بسته از registry خصوصی Gitea نصب می‌شود، دسترسی npm همان محیط به registry.

مستندات و manifestهای لازم در خود بسته قرار می‌گیرند؛ برای خواندن آن‌ها MCP host به checkout مخزن فریم‌ورک نیاز ندارد.

## نصب در برنامه

نسخهٔ دارای MCP را در پروژه نصب کنید. آدرس registry و نسخه را مطابق تنظیمات پروژهٔ خود جایگزین کنید:

```powershell
npm install --save-dev component-manager@0.0.41 --registry=http://localhost:3000/api/packages/masoodevil6/npm/
```

برای یک registry خصوصی، احراز هویت npm را در تنظیمات کاربر یا CI انجام دهید؛ token را داخل فایل config پروژه یا کد منبع ثبت نکنید.

## اتصال MCP host

فرمان نصب‌شده را با stdio به MCP host معرفی کنید. قالب تنظیمات بین hostها تفاوت دارد؛ در نمونهٔ عمومی زیر مسیر فایل اجرایی را با مسیر پروژهٔ خود جایگزین کنید:

```json
{
  "mcpServers": {
    "component-manager": {
      "command": "node",
      "args": ["<project>/node_modules/component-manager/dist/package/mcp/cli.mjs"]
    }
  }
}
```

در Windows، `node` باید در PATH محیطی باشد که MCP host از آن اجرا می‌شود. مسیر داخل `args` باید به فایل نصب‌شده در همان پروژه اشاره کند.

## ابزارها

| ابزار | ورودی اصلی | کاربرد |
| --- | --- | --- |
| `search_consumer_docs` | `query`, اختیاری `kind`, `limit` | جست‌وجو در عنوان، metadata و متن کامل راهنماهای مصرف‌کننده |
| `read_consumer_doc` | شناسهٔ سند `id` | خواندن متن کامل یک راهنما |
| `search_components` | `query`, اختیاری `categoryPath`, `limit` | جست‌وجوی کامپوننت‌ها در manifest منتشرشده |
| `get_component` | نام، id یا slug در `component` | دریافت prop schema و metadata مصرف‌کنندهٔ یک کامپوننت |
| `search_icons` | `query`, اختیاری `limit` | جست‌وجوی آیکون‌ها و مسیرهای API عمومی |
| `search_sources` | `query`, اختیاری `category`, `limit` | جست‌وجوی فایل‌های سورس snapshot‌شده و هم‌نسخه با بسته |
| `read_source` | `category`, `item`, `file` | خواندن سورس واقعی همان نسخه از snapshot داخل بسته |

MCP همچنین resourceهای راهنماها را با URIهای ثابت `component-manager://consumer-docs/...` و manifestها را با URIهای `component-manager://discovery/...` منتشر می‌کند. تعداد آیتم‌ها و فایل‌های سورس هر نسخه را از resource `component-manager://discovery/source` بخوانید؛ این مقادیر همراه snapshot همان package تولید می‌شوند.

سورس‌ها از manifest `component-manager://discovery/source` کشف می‌شوند و هر فایل URIای مانند `component-manager://source/components/componentInput/main` دارد. `read_source` محتوای کامل فایل snapshot همان نسخه را برمی‌گرداند؛ محتوا در زمان build از Repository کپی می‌شود و metadata آن به‌صورت خودکار همراه build تولید می‌شود. schema این manifest نیز از `component-manager://discovery/source/schema` در دسترس است. `search_sources` فقط metadata را جست‌وجو می‌کند و متن داخل فایل‌های سورس را جست‌وجو نمی‌کند.

## لینک‌های مرتبط در راهنماهای component

هر راهنمای component در `docs/consumers/components` یک بخش استاندارد با عنوان `لینک‌های مرتبط` دارد. این بخش سه نوع مسیر را کنار هم نگه می‌دارد:

- لینک Markdown برای مطالعهٔ راهنمای مصرف‌کننده و راهنمای discovery؛
- URI سند همان راهنما، مانند `component-manager://consumer-docs/consumer.components.fetch.inputs.v1.component-input`؛
- URIهای discovery و فایل‌های source snapshot همان نسخه، مانند `component-manager://source/components/componentInput/main`.

این URIها از manifest همان build تولید می‌شوند. برای دریافت source واقعی نسخهٔ نصب‌شده، ابتدا `search_sources` یا resource `component-manager://discovery/source` را بخوانید و سپس `read_source` را برای فایل موردنظر فراخوانی کنید. فیلد `sourcePath` در manifest مسیر نسبی فایل در Repository مبدأ را برای provenance ثبت می‌کند؛ خواندن محتوا از snapshot همراه همان بسته انجام می‌شود و به آن مسیر Repository دسترسی زنده ندارد.

## نمونهٔ پرس‌وجو

برای پیدا کردن مستندات `componentInputGroup`، host می‌تواند `search_consumer_docs` را با `query: "componentInputGroup"` فراخوانی کند و سپس id برگشتی را به `read_consumer_doc` بدهد. برای بررسی API آن کامپوننت، `search_components` و بعد `get_component` را اجرا کند.

برای قابلیت‌های داخل متن، مثلاً `query: "prop_customFormStepper finalize"` با `kind: "component-guide"`، راهنمای فرم مرحله‌ای پیدا می‌شود. تمام واژه‌های پرس‌وجو باید در عنوان، metadata یا متن یک سند وجود داشته باشند؛ جست‌وجو به بزرگی حروف حساس نیست. `limit` پیش‌فرض ۱۰ و حداکثر ۵۰ است. مقدار `kind` یکی از `index`, `install`, `guide`, `component-catalog`, `component-guide`, `icon-catalog`, `icon-guide` است.

برای تنظیمات و فرم اجرای گردش‌کار، `search_consumer_docs` را با `query: "prop_configs CONFIG_CONFIRM"` و `kind: "component-guide"` اجرا کنید. راهنمای Workflow قرارداد پیکربندی‌ها، callbackها و انتقال config انتخاب‌شده به فرم `render` را توضیح می‌دهد. برای بررسی پیاده‌سازی همان نسخه، `search_sources` را با `query: "componentWorkflow"` و `category: "components"` فراخوانی کنید و فایل موردنظر را با `read_source` بخوانید.

برای مشاهدهٔ تمام موارد موجود، resourceهای `component-manager://discovery/components` و `component-manager://discovery/icons` را بخوانید. مرجع خوانای همهٔ propها، مسیرها، callbackها و مثال‌های ثبت‌شده نیز در `component-manager://consumer-docs/consumer.api-reference` و [مرجع کامل API](../api-reference.md) در دسترس است. helper methodهای نمونه و توضیح رفتار در راهنمای اختصاصی هر کامپوننت آمده‌اند. پس از نصب نسخهٔ تازه، MCP host را دوباره متصل کنید تا server و فهرست‌ها از همان نسخه بارگذاری شوند.

## کشف راهنماهای عملکرد رندر

برای قرارداد API، `search_consumer_docs` را با `query: "Observable.App.batch"` اجرا کنید و راهنمای reactivity را بخوانید. برای دامنه و زمان‌های سنجیده‌شده از `query: "render performance"` یا resource `component-manager://consumer-docs/consumer.render-performance` استفاده کنید. تغییرات جدول و محاسبه‌گر قیمت نیز در راهنماهای اختصاصی آن‌ها و snapshot سورس همان نسخه قابل بررسی‌اند. این سنجش‌ها تضمین سرعت برنامهٔ مصرف‌کننده نیستند.

## کشف قابلیت‌های جدید نسخهٔ 0.0.41

برای کامپوننت‌های تازه، نام‌های `componentTitleBar`، `componentSelectionCard` و `componentMessagePosition` را با `search_components` جست‌وجو کنید و قرارداد ورودی‌ها را با `get_component` بخوانید. راهنماهای اختصاصی آن‌ها با همین نام‌ها در `search_consumer_docs` پیدا می‌شوند.

برای گروه‌بندی و جست‌وجوی مراحل Workflow از `query: "prop_stepGroups prop_stepTypes"` و برای مدل نتیجه‌ها و مسیرهای شرطی از `query: "WorkflowCondition"` با `kind: "component-guide"` استفاده کنید. API قبلی `prop_program` با `programs` هر عضو `prop_stepTypes` جایگزین شده است؛ نمونه‌های مهاجرت در راهنمای Workflow آمده‌اند. برای صفحه‌بندی جدول نیز `query: "prop_pageSize"` را جست‌وجو کنید.

## حریم دسترسی

این سرور فقط داده‌های مستندات و manifestهای همراه بسته را می‌خواند. ابزارهایی برای تغییر فایل‌های پروژه، انتشار بسته، اجرای کد کاربر یا دسترسی شبکه ارائه نمی‌کند. ارتباط stdio محلی است؛ برای دسترسی چندکاربره از راه دور باید transport و میزبانی HTTP جداگانه طراحی و پیکربندی شوند.
