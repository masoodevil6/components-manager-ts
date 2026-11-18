# کشف مستندات مصرف‌کننده از طریق MCP

فهرست ماشین‌خوان مستندات مصرف‌کننده در [`consumer-documents.json`](./consumer-documents.json) قرار دارد و قرارداد آن در [`consumer-documents.schema.json`](./consumer-documents.schema.json) تعریف شده است. نقطهٔ شروع همیشه [`docs/consumers/README.md`](../consumers/README.md) است؛ بقیهٔ ورودی‌ها، مسیر فایل، عنوان، خلاصه، کلیدواژه و URI پایدار هر سند را می‌دهند.

یک MCP adapter می‌تواند هر عضو `documents` را به‌صورت resource خواندنی منتشر کند: `uri` شناسهٔ resource است، `path` مسیر متن Markdown نسبت به ریشهٔ مخزن است و `summary` و `keywords` برای جست‌وجو و انتخاب سند به کار می‌روند. اگر پرسش دربارهٔ کامپوننت یا آیکون باشد، adapter باید ابتدا manifest متناظر را از `discoverySources` بخواند و سپس از `documentationIndexPath` یا سند جزئیات مرتبط استفاده کند. Schemaهای کامپوننت و آیکون همان قراردادهای موجود در این پوشه‌اند.

این manifest فقط مستندات مصرف‌کننده را کشف می‌کند؛ اجرای controller، page، component یا workflow از طریق آن انجام نمی‌شود. فایل‌های راهنما در مخزن باقی می‌مانند و بخشی از tarball npm نیستند. Adapter باید مخزن مستندات را به‌عنوان منبع دسترسی داشته باشد و نباید مسیرهای محلی را به کاربر نهایی افشا کند.

فایل manifest با اسکریپت `scripts/consumer-docs-manifest.mjs` از درخت مستندات ساخته می‌شود. پس از تغییر راهنماها، `node scripts/consumer-docs-manifest.mjs --write` را اجرا کنید؛ برای بررسی همگامی بدون تغییر فایل، `npm run check:mcp-consumer-docs` را اجرا کنید. الگوها و نقشه‌های راه داخلی از فهرست resourceهای مصرف‌کننده کنار گذاشته می‌شوند.
