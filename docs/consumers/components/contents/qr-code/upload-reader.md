# Upload QR Code Reader (`componentUploadQrCodeReader`)

یک تصویر انتخابی را برای یافتن و خواندن کد QR پردازش می‌کند.

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| Component ID | `component_upload_qr_code_reader` |
| نام | `componentUploadQrCodeReader` |
| نسخه | `v1.0.0` |
| Slug | `upload-qr-code-reader` |
| مسیر facade | `Framework.UI.Contents.QrCode.UploadQrCodeReader` |

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const reader = await Framework.UI.Contents.QrCode.UploadQrCodeReader.load({}, {
    SCAN_SUCCESS: (_event, data) => console.log(data?.TEXT),
    SCAN_ERROR: (_event, data) => console.error(data?.MESSAGE),
});
document.body.appendChild(reader.getElement());
```

## دسته‌بندی

Content components → QR Code (`UI → Contents → QrCode → UploadQrCodeReader`).

## Props

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---|---|
| `prop_name` | `string` | `"upload_qr_code"` | نام فیلد خروجی |
| `prop_value` | `string` | `""` | آخرین مقدار خوانده‌شده |
| `prop_placeholder` | `string` | `""` | متن راهنمای فیلد نتیجه در حالت خالی |
| `prop_showInput` | `boolean` | `true` | نمایش فیلد فقط‌خواندنی نتیجه |
| `prop_formHeight` | `number` | `150` | ارتفاع بخش انتخاب فایل به پیکسل |
| `prop_titleUpload` | `string` | ترجمه‌شده | عنوان انتخاب تصویر |
| `prop_titleErrorScan` | `string` | ترجمه‌شده | متن خطای اسکن |

`SCAN_SUCCESS` دادهٔ `TEXT` و `SCAN_ERROR` دادهٔ `MESSAGE` می‌گیرد. نتیجهٔ اسکن در `prop_value` نیز قرار می‌گیرد.

## HELPER METHODS و EVENTS

متد کمکی اختصاصی ندارد. رویدادها: `SCAN_SUCCESS` و `SCAN_ERROR`.

## مثال ثبت‌شده

### Default

```ts
const reader = await Framework.UI.Contents.QrCode.UploadQrCodeReader.load();
```

## لینک‌های مرتبط

این بخش مسیرهای قابل استفاده برای مطالعهٔ مستندات و دریافت metadata یا source نسخهٔ منتشرشده را نگه می‌دارد.

### مستندات مصرف‌کننده

- [راهنمای lazy framework](../../../README.md#lazy-loading) — بارگذاری component و metadata مسیر.
- [فهرست کامپوننت‌ها](../../README.md) — پیدا کردن راهنماهای مرتبط.
- [راهنمای component discovery برای MCP](../../../../mcp/component-discovery.md) — قرارداد manifest و discovery.

### منابع MCP

- سند همین component: `component-manager://consumer-docs/consumer.components.contents.qr-code.upload-reader`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentUploadQrCodeReader/props` |
| `methods` | `component-manager://source/components/componentUploadQrCodeReader/methods` |
| `schemas` | `component-manager://source/components/componentUploadQrCodeReader/schemas` |
| `main` | `component-manager://source/components/componentUploadQrCodeReader/main` |
| `definition` | `component-manager://source/components/componentUploadQrCodeReader/definition` |
