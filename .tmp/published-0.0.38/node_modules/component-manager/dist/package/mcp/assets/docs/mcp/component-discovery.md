# کشف کامپوننت، آیکون و سورس از طریق MCP

این قرارداد به MCP منتشرشده در بستهٔ `component-manager` مربوط است. سرور محلی `component-manager-mcp` از transport نوع stdio استفاده می‌کند و فقط manifestها، مستندات و فایل‌های snapshot همراه همان بسته را می‌خواند؛ factory کامپوننت یا کد مصرف‌کننده را اجرا نمی‌کند.

## منابع discovery

| داده | Resource MCP | schema |
| --- | --- | --- |
| مستندات مصرف‌کننده | `component-manager://discovery/consumer-documents` | `docs/mcp/consumer-documents.schema.json` |
| کامپوننت‌ها | `component-manager://discovery/components` | `component-manager://discovery/components/schema` |
| آیکون‌ها | `component-manager://discovery/icons` | `component-manager://discovery/icons/schema` |
| فهرست snapshot سورس | `component-manager://discovery/source` | `component-manager://discovery/source/schema` |

manifest کامپوننت از registry lazy تولید می‌شود و شناسه، slug، export، مسیرهای دسته‌بندی، prop schema، methodها، eventها و exampleها را توصیف می‌کند. manifest آیکون مسیرهای export عمومی و مسیرهای Framework را نگه می‌دارد. این metadata برای کشف و ساخت کد مصرف‌کننده است؛ جای اجرای factory در runtime برنامه را نمی‌گیرد.

## ابزارهای مرتبط

- `search_components` نام، id، slug، export، مسیر دسته‌بندی، نام propها و exampleها را در metadata جست‌وجو می‌کند. جست‌وجو lexical است و متن سورس یا مقدارهای method و event را نمی‌گردد.
- `get_component` metadata کامل و prop schema یک کامپوننت را با نام، id یا slug برمی‌گرداند.
- `search_icons` نام، export path و Framework path آیکون‌ها را جست‌وجو می‌کند.
- `search_sources` نام کامپوننت یا آیکون، دسته و شناسهٔ فایل را در manifest سورس جست‌وجو می‌کند؛ محتوای فایل را جست‌وجو نمی‌کند.
- `read_source` محتوای کامل فایل انتخاب‌شده را از snapshot همان package برمی‌گرداند.

برای مستندات کاربردی از `search_consumer_docs` و `read_consumer_doc` استفاده کنید؛ قرارداد آن در [کشف مستندات مصرف‌کننده](./consumer-discovery.md) آمده است.

## قرارداد snapshot سورس

هر فایل سورس URIای مانند `component-manager://source/components/componentInput/main` دارد و schema آن در `source-manifest.schema.json` تعریف شده است. `scripts/mcp-source-snapshot.mjs` فایل‌ها را در زمان build از مسیرهای manifest تولیدشده کپی می‌کند، اندازه و SHA-256 آن‌ها را ثبت می‌کند و فهرست را با `packageVersion` می‌سازد. MCP هنگام startup ناسازگاری `packageVersion` با نسخهٔ سرور را رد می‌کند.

فیلد `sourcePath` مسیر نسبی فایل در Repository مبدأ و برای provenance است؛ `read_source` محتوا را از مسیر snapshot داخل package می‌خواند. `sourceRevision` می‌تواند `null` باشد، اگر build با شناسهٔ revision ساخته نشده باشد. نسخهٔ manifest و `apiVersion` مستقل از نسخهٔ package هستند؛ مصرف‌کننده باید فیلدهای ناشناختهٔ اختیاری را نادیده بگیرد و schema نسخهٔ پشتیبانی‌نشده را نپذیرد.

manifestها و پاسخ‌های کامل سورس می‌توانند بزرگ باشند. برای کشف یک فایل، ابزار `search_sources` را با `category` مناسب و `limit` کوچک اجرا کنید و فقط سپس `read_source` را برای فایل لازم صدا بزنید.
