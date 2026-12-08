# قراردادهای discovery برای MCP

فرمان `component-manager-mcp` در package، یک MCP server محلی و فقط‌خواندنی از نوع stdio اجرا می‌کند. server manifestها و snapshotهای تولیدشده را به resourceها و ابزارهای جست‌وجو و خواندن تبدیل می‌کند؛ factoryهای UI را اجرا نمی‌کند.

| داده | Manifest یا schema | قرارداد و نحوهٔ استفاده |
| --- | --- | --- |
| مستندات مصرف‌کننده | [consumer-documents.json](./consumer-documents.json) و [schema](./consumer-documents.schema.json) | [کشف مستندات مصرف‌کننده](./consumer-discovery.md) |
| metadata کامپوننت‌ها | [manifest تولیدشده](../../src/consumer/ui/manifest.json) و [schema](./component-manifest.schema.json) | [کشف کامپوننت و رفتار MCP](./component-discovery.md) |
| metadata آیکون‌ها | [manifest تولیدشده](../../src/consumer/icons/manifest.json) و [schema](./icon-manifest.schema.json) | [کشف کامپوننت و رفتار MCP](./component-discovery.md) |
| snapshot سورس | `dist/package/mcp/assets/source-manifest.json` و [schema](./source-manifest.schema.json) | URIهای `component-manager://source/{category}/{item}/{file}` |

نقطهٔ شروع راهنماهای مصرف‌کننده [docs/consumers/README.md](../consumers/README.md) است. پس از تغییر مستندات، `npm run check:mcp-consumer-docs` همگامی manifest مستندات را بررسی می‌کند. `npm run check:consumer-related-links` لینک‌های سند، discovery و فایل‌های snapshot را با نسخهٔ ساخته‌شده تطبیق می‌دهد.

MCP شامل راهنماهای مصرف‌کننده، مرجع کامل API تولیدشده، manifestهای کامپوننت و آیکون و source snapshot همان build است. جست‌وجوی راهنماها متن کامل را نیز بررسی می‌کند. تعداد آیتم‌ها و فایل‌های سورس را از resource `component-manager://discovery/source` دریافت کنید تا با رشد package، این سند قدیمی نشود.
