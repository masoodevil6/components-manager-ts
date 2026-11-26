# فهرست کشف MCP

این پوشه قراردادهای metadata و discovery را نگه می‌دارد تا adapterهای MCP بتوانند اطلاعات را از منبع درست پیدا کنند. این فایل‌ها به‌تنهایی MCP server ایجاد نمی‌کنند.

| منبع | Manifest | Schema | قرارداد |
| --- | --- | --- | --- |
| راهنماهای مصرف‌کننده | [consumer-documents.json](./consumer-documents.json) | [consumer-documents.schema.json](./consumer-documents.schema.json) | [کشف مستندات مصرف‌کننده](./consumer-discovery.md) |
| کامپوننت‌های lazy | [manifest تولیدشده](../../src/consumer/ui/manifest.json) | [component-manifest.schema.json](./component-manifest.schema.json) | [کشف کامپوننت](./component-discovery.md) |
| آیکون‌ها | [manifest تولیدشده](../../src/consumer/icons/manifest.json) | [icon-manifest.schema.json](./icon-manifest.schema.json) | [کشف کامپوننت و آیکون](./component-discovery.md) |

برای راهنمای شروع مصرف‌کننده‌ها، نقطهٔ ورود [docs/consumers/README.md](../consumers/README.md) است. فهرست مستندات مصرف‌کننده با `npm run check:mcp-consumer-docs` اعتبارسنجی می‌شود.



اگر حس می‌کنید پست‌تان دیده نمی‌شود، می‌توانید با بوست کردن آن بازدید را سریع بالا ببرید.

برای بوست کردن پست‌تان این کار را انجام دهید:

در دسکتاپ روی آیکن «Me» در بالای صفحه کلیک کنید.
روی «View Profile» بزنید و به بخش Activity بروید.
پایین Activity روی «Show all posts» کلیک کنید.
روی پستی که مهم است، دکمه «Boost» در بالا سمت راست را انتخاب کنید.
هدف (مثلاً بازدید بیشتر پروفایل یا وب‌سایت)، بودجه، و مخاطب هدف را تنظیم کنید.
جزئیات پرداخت را وارد و روی «Boost» کلیک کنید.
اگر دوست دارید، لینک پست را بفرستید تا درباره متن، تصویر و هدف‌گیری‌اش هم بهینه‌سازی‌تان کنم.


#Java #BackendDevelopment #SoftwareArchitecture #Callback #InversionOfControl