# QR Code Reader (`componentQrCodeReader`)

خوانشگر ترکیبی کد QR با سه روش دوربین، بارگذاری تصویر و ورود دستی؛ مقدار خروجی در `prop_value` در دسترس است.

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| Component ID | `component_qr_code_reader` |
| نام | `componentQrCodeReader` |
| نسخه | `v1.0.0` |
| Slug | `qr-code-reader` |
| مسیر facade | `Framework.UI.Contents.QrCode.QrCodeReader` |

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const reader = await Framework.UI.Contents.QrCode.QrCodeReader.load(
    {prop_name: "qrResult", prop_placeholder: "نتیجه"},
    {SCAN_SUCCESS: (_event, data) => console.log(data?.TEXT)},
);
document.body.appendChild(reader.getElement());
```

## دسته‌بندی

Content components → QR Code (`UI → Contents → QrCode → QrCodeReader`).

## Props

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---|---|
| `prop_name` | `string` | `""` | نام فیلد نتیجه |
| `prop_value` | `string` | `""` | مقدار خروجی یا متن ورود دستی |
| `prop_placeholder` | `string` | `""` | متن راهنمای فیلد خروجی |
| `prop_fps` | `number` | `10` | نرخ اسکن دوربین |
| `prop_qrbox` | `number` | `250` | اندازهٔ ناحیهٔ اسکن |
| `prop_formMinHeight` | `string` | `"180px"` | حداقل ارتفاع پنل اسکن |
| `prop_titleTabCamera` | `string` | ترجمه‌شده | عنوان زبانهٔ دوربین |
| `prop_titleTabFile` | `string` | ترجمه‌شده | عنوان زبانهٔ تصویر |
| `prop_titleTabInput` | `string` | ترجمه‌شده | عنوان زبانهٔ ورود دستی |

در زبانهٔ دستی، ورود مقدار با رویداد `input` به‌روز می‌شود و callback موفق هنگام خروج از فیلد اجرا می‌شود. برای اسکن دوربین HTTPS یا localhost لازم است. `SCAN_SUCCESS` دادهٔ `TEXT` و `SCAN_ERROR` دادهٔ `MESSAGE` می‌گیرد.

## HELPER METHODS و EVENTS

متد کمکی اختصاصی ندارد. رویدادها: `SCAN_SUCCESS` و `SCAN_ERROR`.

## مثال ثبت‌شده

### Default

```ts
const reader = await Framework.UI.Contents.QrCode.QrCodeReader.load();
```

## لینک‌های مرتبط

این بخش مسیرهای قابل استفاده برای مطالعهٔ مستندات و دریافت metadata یا source نسخهٔ منتشرشده را نگه می‌دارد.

### مستندات مصرف‌کننده

- [راهنمای lazy framework](../../../README.md#lazy-loading) — بارگذاری component و metadata مسیر.
- [فهرست کامپوننت‌ها](../../README.md) — پیدا کردن راهنماهای مرتبط.
- [راهنمای component discovery برای MCP](../../../../mcp/component-discovery.md) — قرارداد manifest و discovery.

### منابع MCP

- سند همین component: `component-manager://consumer-docs/consumer.components.contents.qr-code.reader`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentQrCodeReader/props` |
| `methods` | `component-manager://source/components/componentQrCodeReader/methods` |
| `schemas` | `component-manager://source/components/componentQrCodeReader/schemas` |
| `main` | `component-manager://source/components/componentQrCodeReader/main` |
| `definition` | `component-manager://source/components/componentQrCodeReader/definition` |
