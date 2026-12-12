# انتشار و نصب بسته از Gitea

این راهنما انتشار بستهٔ `component-manager` در NPM Package Registry گیتیا و نصب آن در پروژهٔ مصرف‌کننده را توضیح می‌دهد. مخزن Git و Package Registry دو بخش جدا هستند: push کردن سورس، بستهٔ npm را منتشر نمی‌کند.

## مقادیر این پروژه

در تنظیم فعلی پروژه، ریموت Gitea برای سورس این است:

```text
http://localhost:3000/masoodevil6/component_manager.git
```

آدرس NPM registry برای مالک `masoodevil6` این است:

```text
http://localhost:3000/api/packages/masoodevil6/npm/
```

در Gitea، registry بر اساس مالک حساب یا سازمان آدرس‌دهی می‌شود؛ نام مخزن Git بخشی از آدرس registry نیست. برای سرور واقعی، `localhost:3000` را با host قابل‌دسترسی Gitea جایگزین کنید و از HTTPS استفاده کنید. آدرس localhost فقط از همان کامپیوتری قابل دسترسی است که Gitea روی آن اجرا می‌شود.

## پیش‌نیازها

- نسخهٔ Gitea باید از Package Registry و NPM پشتیبانی کند؛ Package Registry از Gitea 1.17 به بعد موجود است.
- در Gitea یک Personal Access Token بسازید که مجوز `package` داشته باشد. برای انتشار دسترسی خواندن و نوشتن لازم است؛ برای نصب از بستهٔ خصوصی، دسترسی خواندن کافی است.
- پیش از انتشار، در صفحهٔ Packages مالک Gitea بررسی کنید که نام و نسخهٔ درج‌شده در `package.json` قبلاً ثبت نشده باشد. Gitea اجازهٔ انتشار دوبارهٔ همان نام و نسخه را نمی‌دهد؛ برای انتشار جدید، شمارهٔ نسخه را افزایش دهید.

جزئیات رسمی در [راهنمای NPM Package Registry گیتیا](https://docs.gitea.com/usage/packages/npm/) آمده است.

## تنظیم توکن npm

توکن را در تنظیمات کاربر یا secretهای CI نگه دارید، نه در فایل‌های مخزن. برای تنظیمات کاربر ویندوز، فایل `%USERPROFILE%\.npmrc` را باز کنید و خط زیر را با host و مالک واقعی جایگزین کنید:

```ini
//localhost:3000/api/packages/masoodevil6/npm/:_authToken=YOUR_GITEA_TOKEN
```

این فایل را در پروژه کپی یا commit نکنید. اگر توکن فقط برای CI است، آن را در secretهای محیط CI ذخیره کنید و از همان‌جا به npm بدهید.

## بررسی و انتشار

از ریشهٔ پروژه، بسته و سناریوی مصرف واقعی را بررسی کنید:

```powershell
npm run verify:packed-consumer
npm pack --dry-run
```

`verify:packed-consumer` پروژه را build می‌کند، tarball واقعی می‌سازد و آن را در پروژهٔ مصرف‌کنندهٔ موقت آزمایش می‌کند. دستور `npm pack --dry-run` فهرست و اندازهٔ محتویات قابل انتشار را نشان می‌دهد.

این دو فرمان فقط بررسی محلی انجام می‌دهند. انتشار در registry فقط با `npm publish` انجام می‌شود؛ بنابراین آدرس registry را همان‌جا صریح مشخص کنید و آن را برای کل npm به‌صورت سراسری تغییر ندهید.

سپس بسته را در registry گیتیا منتشر کنید:

```powershell
npm publish --registry=http://localhost:3000/api/packages/masoodevil6/npm/
```

اسکریپت `prepack` در `package.json` هنگام انتشار build را اجرا می‌کند. پس از انتشار، وجود نسخه را بررسی کنید:

```powershell
$version = node -p "require('./package.json').version"
npm view "component-manager@$version" --registry=http://localhost:3000/api/packages/masoodevil6/npm/
```

انتشار یک نسخه در registry اقدامی جدا از بررسی محلی است؛ پس از انتشار، همان نام و نسخه را نمی‌توان دوباره منتشر کرد.

## انتشار نسخهٔ جدید

هر انتشار باید شمارهٔ نسخهٔ تازه‌ای داشته باشد. برای انتخاب نوع افزایش نسخه، سیاست پروژه را دنبال کنید: `patch` برای اصلاحات سازگار، `minor` برای قابلیت جدید سازگار و `major` برای تغییر ناسازگار.

پیش از شروع، تغییرات را بازبینی کنید، یادداشت‌های انتشار را در `CHANGELOG.md` به‌روز کنید و مطمئن شوید working tree آمادهٔ ساخت release است. سپس از ریشهٔ پروژه نوع افزایش نسخه را اجرا کنید. فرمان زیر نسخهٔ patch را افزایش می‌دهد و `package.json` و `package-lock.json` را به‌روز می‌کند:

```powershell
npm version patch --no-git-tag-version
```

برای افزایش نوع دیگر، `patch` را با `minor` یا `major` جایگزین کنید. گزینهٔ `--no-git-tag-version` فقط `package.json` و `package-lock.json` را هماهنگ می‌کند و commit یا tag نمی‌سازد؛ تغییرات نسخه را همراه تغییرات release بازبینی کنید.

`npm version` در حالت عادی روی working tree ناپاک متوقف می‌شود. بنابراین تغییرات release را ابتدا کامل و بازبینی کنید؛ برای عبور اجباری از این بررسی از `--force` استفاده نکنید، چون ممکن است تغییرات منتشرنشده وارد release شوند.

پس از تغییر نسخه، آزمون بسته را دوباره اجرا و نسخهٔ تازه را در Gitea منتشر کنید:

```powershell
npm run verify:packed-consumer
npm pack --dry-run --ignore-scripts
npm publish --registry=http://localhost:3000/api/packages/masoodevil6/npm/
```

`npm publish` اسکریپت `prepack` پروژه را اجرا می‌کند و خروجی buildشده را منتشر می‌کند. نسخهٔ منتشرشده را با شمارهٔ جدید بررسی کنید:

```powershell
$version = node -p "require('./package.json').version"
npm view "component-manager@$version" --registry=http://localhost:3000/api/packages/masoodevil6/npm/
```

در صورت push سورس به Gitea، commit و tag مربوط به همان نسخه را نیز جداگانه push کنید. این کار انتشار npm package را جایگزین نمی‌کند؛ `npm publish` همچنان لازم است.

### چک‌لیست release

پیش از اعلام آماده‌بودن نسخه، این ترتیب را اجرا کنید:

1. `git status --short` را بررسی و تغییرات موردنظر برای انتشار را بازبینی کنید.
2. نسخهٔ منتشرشده را با `npm view component-manager version --registry=<gitea-npm-registry-url>` بررسی کنید. اگر نسخهٔ محلی قبلاً برای همین release افزایش یافته و هنوز منتشر نشده، آن را دوباره افزایش ندهید؛ در غیر این صورت از `npm version patch --no-git-tag-version` استفاده کنید.
3. `CHANGELOG.md`، نسخهٔ `package.json` و `package-lock.json` و مثال نصب نسخه‌دار در راهنمای MCP را هماهنگ کنید. سپس `npm run generate:consumer-api` و `node scripts/consumer-docs-manifest.mjs --write` را اجرا کنید.
4. `npm run verify:packed-consumer` و سپس `npm pack --dry-run --ignore-scripts` را اجرا کنید. بررسی باید روی شمارهٔ نسخهٔ نهایی انجام شود تا snapshot سورس MCP نیز هم‌نسخه باشد.
5. تغییرات نهایی release و نتایج بررسی‌ها را بازبینی کنید و در صورت استفاده از Git، commit و tag متناظر را بسازید.
6. بستهٔ بررسی‌شده، شمارهٔ نسخه و registry مقصد را برای تأیید انتشار ارائه کنید.
7. پس از تأیید انتشار، `npm publish --registry=<gitea-npm-registry-url>` را اجرا کنید.
8. با `npm view component-manager@<new-version> --registry=<gitea-npm-registry-url>` نسخهٔ منتشرشده را بررسی کنید.
9. در صورت استفاده از مخزن Git، branch و tag release را به Gitea push کنید.

اگر یکی از بررسی‌های مرحلهٔ ۴ شکست خورد، انتشار را متوقف کنید و علت را اصلاح کنید. تا زمانی که نسخه در registry منتشر نشده، می‌توانید تغییرات همان release را اصلاح کنید؛ پس از انتشار، برای اصلاحات بعدی شمارهٔ نسخهٔ جدید بسازید.

## نصب در پروژهٔ مصرف‌کننده

نام بسته unscoped است؛ registry را برای هر فرمان لازم، از جمله install و publish، جداگانه مشخص کنید تا تنظیم سراسری npm و دریافت وابستگی‌های دیگر تغییر نکند:

```powershell
npm install component-manager --registry=http://localhost:3000/api/packages/masoodevil6/npm/
```

اگر پروژه هم‌زمان از registryهای متفاوت استفاده می‌کند، آدرس registry را برای فرمان نصب همین بسته جداگانه مشخص کنید و تنظیمات وابستگی‌های دیگر را مطابق registry خودشان نگه دارید. برای package خصوصی، مصرف‌کننده نیز به توکن دارای مجوز خواندن نیاز دارد.

## ارسال سورس به مخزن Gitea

ارسال سورس به مخزن Git، انتشار npm package را انجام نمی‌دهد. ریموت `local` این پروژه از قبل به مخزن Gitea اشاره می‌کند. ابتدا تغییرات و branch جاری را بازبینی و commit کنید، سپس branch مورد نظر را push کنید:

```powershell
git status --short
git remote -v
$branch = git branch --show-current
git push local "HEAD:refs/heads/$branch"
```

این فرمان‌ها در این راهنما صرفاً نمونه‌اند؛ انتشار بسته با `npm publish` مرحله‌ای مستقل است.
