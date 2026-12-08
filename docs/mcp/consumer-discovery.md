# کشف مستندات مصرف‌کننده از طریق MCP

فهرست ماشین‌خوان مستندات مصرف‌کننده در [`consumer-documents.json`](./consumer-documents.json) قرار دارد و قرارداد آن در [`consumer-documents.schema.json`](./consumer-documents.schema.json) تعریف شده است. نقطهٔ شروع همیشه [`docs/consumers/README.md`](../consumers/README.md) است؛ بقیهٔ ورودی‌ها، مسیر فایل، عنوان، خلاصه، کلیدواژه و URI پایدار هر سند را می‌دهند.

فرمان `component-manager-mcp` در بستهٔ npm این manifest را به resourceهای خواندنی تبدیل می‌کند: `uri` شناسهٔ پایدار، `path` مسیر متن Markdown نسبت به داده‌های همراه بسته، و `summary` و `keywords` اطلاعات جست‌وجو هستند. برای metadata کامپوننت یا آیکون، server manifest متناظر را از `discoverySources` می‌خواند و با ابزارهای جست‌وجوی کاتالوگ ارائه می‌کند. Schemaهای کامپوننت و آیکون همان قراردادهای موجود در این پوشه‌اند.

ابزار `search_consumer_docs` علاوه بر metadata، متن کامل Markdown همراه بسته را جست‌وجو می‌کند؛ propها، helper methodها و قابلیت‌های توضیح‌داده‌شده در بخش‌های میانی سند نیز قابل کشف هستند. [مرجع کامل API](../consumers/api-reference.md) از manifestها تولید می‌شود و با `npm run check:consumer-api` کنترل می‌شود؛ هر کامپوننت باید راهنمای مصرف‌کننده داشته باشد.

این manifest فقط مستندات مصرف‌کننده را کشف می‌کند؛ اجرای controller، page، component یا workflow از طریق آن انجام نمی‌شود. بستهٔ دارای MCP، راهنماها و manifestهای عمومی لازم را همراه CLI قرار می‌دهد. manifest سورس، فیلد `sourcePath` را به‌عنوان مسیر نسبی فایل در Repository مبدأ نگه می‌دارد؛ محتوای `read_source` از snapshot همراه package خوانده می‌شود و به Repository زنده دسترسی ندارد.

فایل manifest با اسکریپت `scripts/consumer-docs-manifest.mjs` از درخت مستندات ساخته می‌شود. پس از تغییر راهنماها، `node scripts/consumer-docs-manifest.mjs --write` را اجرا کنید؛ برای بررسی همگامی بدون تغییر فایل، `npm run check:mcp-consumer-docs` را اجرا کنید. الگوها و نقشه‌های راه داخلی از فهرست resourceهای مصرف‌کننده کنار گذاشته می‌شوند.
