# راهنمای انتشار component-manager

این سند جریان انتشار نسخه‌های کتابخانه را از تغییر کد تا ثبت بسته در NPM Package Registry گیتیا توضیح می‌دهد. انتشار سورس در مخزن Git و انتشار بستهٔ npm دو کار جدا هستند؛ push کردن branch یا tag، بستهٔ npm را منتشر نمی‌کند.

## معماری انتشار

هر release سه خروجی مرتبط دارد:

1. **مخزن Git**: سورس، commit و tag نسخه را نگه می‌دارد.
2. **بستهٔ npm**: خروجی buildشدهٔ dist/package را همراه manifestها و CSS در اختیار پروژهٔ مصرف‌کننده می‌گذارد.
3. **MCP داخل بسته**: فرمان component-manager-mcp را همراه مستندات، metadata و snapshot سورس همان نسخه منتشر می‌کند.

در زمان build، snapshot سورس از manifest تولیدشدهٔ componentها و فهرست iconها ساخته می‌شود. در نتیجه فایل source-manifest.json و فایل‌های سورس داخل بسته از وضعیت واقعی همان build می‌آیند و لازم نیست فیلد content را دستی در metadata وارد یا به‌روزرسانی کنید.
راهنماهای component نیز بخش استاندارد `لینک‌های مرتبط` دارند که URI سند، discovery و source snapshot همان نسخه را ثبت می‌کند. این بخش با migration و validator جداگانه کنترل می‌شود.

## پیش‌نیازها

- Node.js نسخهٔ ۲۰ یا بالاتر و npm.
- دسترسی نوشتن به registry npm گیتیا برای انتشار و دسترسی خواندن برای نصب و کنترل نسخه.
- working tree قابل بازبینی؛ تغییرات آزمایشی یا فایل‌های ناخواسته نباید وارد release شوند.
- هماهنگ بودن نسخهٔ package.json و package-lock.json.
- تنظیم token در محیط کاربر یا CI، بدون commit کردن آن در پروژه.

آدرس registry از نام مالک حساب یا سازمان گیتیا ساخته می‌شود و نام repository در آن نمی‌آید. نمونهٔ این پروژه:

~~~text
http://localhost:3000/api/packages/masoodevil6/npm/
~~~

localhost:3000 فقط برای registry محلی است. در محیط واقعی از host قابل دسترس و HTTPS استفاده کنید. جزئیات نصب و تنظیم registry در [راهنمای نصب مصرف‌کننده](./consumers/install.md) آمده است.

## تنظیم احراز هویت npm

برای registry خصوصی، token را در %USERPROFILE%\.npmrc یا secretهای CI تنظیم کنید:

~~~ini
//localhost:3000/api/packages/masoodevil6/npm/:_authToken=YOUR_GITEA_TOKEN
~~~

فایل .npmrc شامل token را داخل repository کپی یا commit نکنید. می‌توانید registry را فقط برای همان command مشخص کنید تا تنظیمات registryهای دیگر npm تغییر نکند.

## آماده‌سازی نسخه

ابتدا branch، remote و تغییرات فعلی را بررسی کنید:

~~~powershell
git status --short
git branch --show-current
git remote -v
~~~

سپس:

1. تغییرات release را کامل کنید و diff را بازبینی کنید.
2. CHANGELOG.md را با تغییرات قابل مشاهده برای مصرف‌کننده به‌روز کنید.
   مرجع کامل API را پس از تولید manifestهای lazy با `npm run generate:consumer-api` بازسازی کنید. `npm run check:consumer-api` پوشش راهنمای تمام کامپوننت‌ها و همگامی propها، مسیرها و آیکون‌ها را کنترل می‌کند.
3. شمارهٔ نسخه را با سیاست پروژه انتخاب کنید:
   - patch برای اصلاحات سازگار؛
   - minor برای قابلیت سازگار جدید؛
   - major برای تغییر ناسازگار در API.
4. نسخه را افزایش دهید و نتیجه را بازبینی کنید.

برای اینکه commit و tag به‌صورت خودکار ساخته نشوند، این روش کنترل‌شده را استفاده کنید:

~~~powershell
npm version patch --no-git-tag-version
~~~

برای نسخهٔ جدید سازگار یا ناسازگار، patch را با minor یا major جایگزین کنید. این command، package.json و package-lock.json را هماهنگ می‌کند. بعد از آن نسخه را بررسی کنید:

~~~powershell
node -p "require('./package.json').version"
node -p "require('./package-lock.json').packages[''].version"
~~~

اگر سیاست repository به ساخت خودکار commit و tag متکی است، می‌توانید به‌جای آن از npm version patch استفاده کنید؛ قبل و بعد از command، commit و tag تولیدشده را بازبینی کنید.

### هماهنگ‌سازی لینک‌های مرتبط

پس از تغییر مسیر یا محتوای راهنماهای component، بخش استاندارد لینک‌ها را از روی source manifest آخرین build بازسازی کنید:

~~~powershell
npm run build
npm run generate:consumer-api
npm run migrate:consumer-related-links
node scripts/consumer-docs-manifest.mjs --write
~~~

برای release، بعد از این مرحله `npm run verify:packed-consumer` را اجرا کنید؛ این فرمان build را دوباره اجرا می‌کند تا مرجع API، `consumer-documents.json` و source snapshot داخل خروجی package از یک وضعیت واحد ساخته شوند. validator نیز URIها، کامل بودن فایل‌های source و نبودن لینک مستقیم به `src/...` را بررسی می‌کند.

## ساخت خروجی انتشار

فرمان کامل build را از ریشهٔ پروژه اجرا کنید:

~~~powershell
npm run build
~~~

این pipeline به‌ترتیب manifestهای lazy component و icon را تولید می‌کند، bundleهای package را می‌سازد، declarationها را تولید می‌کند، icon package را بررسی می‌کند و در پایان npm run build:mcp را اجرا می‌کند.

در بخش MCP، این موارد ساخته می‌شوند:

- dist/package/mcp/cli.mjs برای اجرای component-manager-mcp؛
- مستندات و manifestهای مصرف‌کننده؛
- dist/package/mcp/assets/source-manifest.json؛
- snapshot فایل‌های سورس componentها و iconها؛
- schema مربوط به source manifest.

اگر فقط snapshot سورس MCP را برای بررسی محلی می‌خواهید، می‌توانید از command مستقل استفاده کنید:

~~~powershell
npm run build:mcp:source
~~~

این command به manifest تولیدشدهٔ src/consumer/ui/manifest.json نیاز دارد. برای release همیشه npm run build را اجرا کنید تا همهٔ خروجی‌ها از یک وضعیت یکسان ساخته شوند.

### قرارداد سورس MCP

فهرست سورس از resource زیر قابل کشف است:

~~~text
component-manager://discovery/source
~~~

برای هر فایل، URIای با این شکل ثبت می‌شود:

~~~text
component-manager://source/{category}/{item}/{file}
~~~

نمونه:

~~~text
component-manager://source/components/componentInput/main
~~~

مصرف‌کننده می‌تواند ابتدا search_sources را فراخوانی کند و سپس با read_source محتوای snapshot همان نسخه را بخواند. source-manifest.json شامل مسیر منبع، مسیر snapshot، hash و اندازهٔ فایل است؛ محتوای کامل فایل فقط هنگام خواندن سورس برگردانده می‌شود. راهنمای ابزارها در [راهنمای MCP مصرف‌کنندگان](./consumers/mcp/README.md) قرار دارد.

## بررسی قبل از انتشار

برای بررسی کامل بسته و سناریوی مصرف واقعی، command اصلی پروژه را اجرا کنید:

~~~powershell
npm run verify:packed-consumer
~~~

این جریان manifest مستندات را بررسی می‌کند، build کامل را اجرا می‌کند، بسته را در یک پروژهٔ مصرف‌کنندهٔ موقت نصب و smoke test می‌کند، و APIهای package، lazy component، icon و MCP را بررسی می‌کند.

برای دیدن فایل‌هایی که در tarball قرار می‌گیرند، بدون انتشار:

~~~powershell
npm pack --dry-run --ignore-scripts
~~~

در فهرست خروجی باید dist/package/mcp/cli.mjs، dist/package/mcp/assets/source-manifest.json و پوشهٔ snapshot سورس دیده شوند. --ignore-scripts در این مرحله از اجرای دوبارهٔ prepack جلوگیری می‌کند؛ build باید پیش‌تر با npm run build انجام شده باشد.

بررسی‌های مستقل و سبک‌تر نیز در دسترس هستند:

~~~powershell
npm run check:mcp-consumer-docs
npm run check:consumer-api
npm run check:consumer-related-links
npm run check:lazy-manifest
npm run check:package-icons
~~~

اگر هر بررسی شکست خورد، انتشار را متوقف کنید و پس از اصلاح، build و بررسی‌ها را دوباره اجرا کنید.

## ثبت commit و tag در Git

بعد از اینکه build و بررسی‌های محلی موفق شدند، تغییرات release را commit و tag کنید:

~~~powershell
$version = node -p "require('./package.json').version"
git status --short
git add package.json package-lock.json CHANGELOG.md docs scripts src
git commit -m "release: v$version"
git tag -a "v$version" -m "component-manager v$version"
~~~

سپس branch و tag را به remote پروژه push کنید. نام remote را از git remote -v بردارید؛ در این پروژه ممکن است local باشد:

~~~powershell
$remote = "local"
$branch = git branch --show-current
git push $remote "HEAD:refs/heads/$branch"
git push $remote "v$version"
~~~

داشتن commit و tag جایگزین انتشار npm نمی‌شود. اگر سیاست repository انتشار npm را قبل از push Git می‌خواهد، همین دو مرحله را بعد از publish انجام دهید و نتیجه را ثبت کنید.

## انتشار در registry گیتیا

آدرس registry را برای همان command مشخص کنید:

~~~powershell
$registry = "http://localhost:3000/api/packages/masoodevil6/npm/"
$version = node -p "require('./package.json').version"
npm publish --registry=$registry
~~~

prepack در package.json هنگام npm publish اجرا می‌شود و build کامل را دوباره انجام می‌دهد. بنابراین اگر نسخه یا سورس بعد از آخرین build تغییر کرده باشد، tarball نهایی با وضعیت جدید ساخته می‌شود.

انتشار نام و نسخهٔ تکراری معمولاً با خطای registry رد می‌شود. پس از انتشار، نسخهٔ ثبت‌شده را کنترل کنید:

~~~powershell
npm view component-manager@$version version dist.tarball --registry=$registry
npm view component-manager versions --json --registry=$registry
~~~

برای نصب آزمایشی همان نسخه در پروژهٔ جداگانه:

~~~powershell
npm install component-manager@$version --registry=$registry
~~~

اگر بسته private است، محیط نصب نیز به token دارای دسترسی خواندن نیاز دارد.

## چک‌لیست release

این ترتیب را برای هر نسخه اجرا کنید:

1. git status --short و diff را بررسی کنید.
2. CHANGELOG.md را به‌روز کنید.
3. نسخه را با npm version patch|minor|major --no-git-tag-version افزایش دهید.
4. برابر بودن نسخهٔ package.json و package-lock.json را کنترل کنید.
5. npm run verify:packed-consumer را اجرا کنید.
6. npm pack --dry-run --ignore-scripts را اجرا و محتوای tarball را بررسی کنید.
7. وجود MCP CLI و source-manifest.json را در خروجی بسته کنترل کنید.
8. commit و tag نسخه را بسازید و به remote Git push کنید.
9. npm publish --registry=<registry-url> را اجرا کنید.
10. نسخه را با npm view از همان registry بررسی کنید.
11. نصب نسخهٔ منتشرشده را در یک پروژهٔ مصرف‌کنندهٔ تمیز بررسی کنید.

پس از انتشار، همان نام و نسخه را دوباره منتشر نکنید. اصلاحات بعدی باید با افزایش نسخه و انتشار release جدید انجام شوند.

## خطاهای متداول

### خطای ۴۰۱ یا ۴۰۳ هنگام publish

احراز هویت npm، آدرس registry و مجوز package توکن را بررسی کنید. token را در command یا فایل commit‌شده وارد نکنید.

### خطای نسخهٔ تکراری

registry معمولاً اجازهٔ انتشار دوبارهٔ همان name@version را نمی‌دهد. نسخه را افزایش دهید، build را دوباره اجرا کنید و tarball جدید بسازید.

### نبودن source-manifest.json یا خطای mismatch نسخهٔ MCP

نسخه بعد از build تغییر کرده یا MCP با assets قدیمی اجرا می‌شود. از ریشهٔ پروژه اجرا کنید:

~~~powershell
npm run build
~~~

سپس مطمئن شوید source-manifest.json با همان نسخهٔ package.json ساخته شده است.

### نبودن فایل‌های سورس در tarball

ابتدا npm run build:mcp:source و سپس npm run build:mcp را اجرا کنید. همچنین بررسی کنید package.json همچنان files شامل dist/package است و build کامل با خطا متوقف نشده است.

### موفق بودن push ولی نبودن package در registry

push فقط سورس Git را ارسال می‌کند. برای ثبت بسته، npm publish --registry=... را جداگانه اجرا کنید.

## تفاوت release محلی و انتشار واقعی

اجرای npm run build، npm pack --dry-run و npm run verify:packed-consumer فقط روی ماشین محلی بررسی انجام می‌دهد. هیچ‌کدام package را در registry ثبت نمی‌کنند. اثر خارجی انتشار فقط با npm publish ایجاد می‌شود؛ بنابراین پیش از آن command، نسخه، محتوای tarball و registry مقصد را دوباره کنترل کنید.
