# Camera QR Code Reader (`componentCameraQrCodeReader`)

کد QR را به‌صورت زنده از دوربین دستگاه می‌خواند، مقدار نهایی را در `prop_value` قرار می‌دهد و پس از خواندن موفق اسکن را متوقف می‌کند.

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| Component ID | `component_camera_qr_code_reader` |
| نام | `componentCameraQrCodeReader` |
| نسخه | `v1.0.0` |
| Slug | `camera-qr-code-reader` |
| مسیر facade | `Framework.UI.Contents.QrCode.CameraQrCodeReader` |

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const reader = await Framework.UI.Contents.QrCode.CameraQrCodeReader.load(
    {prop_name: "cameraResult"},
    {SCAN_SUCCESS: (_event, data) => console.log(data?.TEXT)},
);
document.body.appendChild(reader.getElement());
// در پایان عمر نمونه، reader.dispose() را صدا بزنید تا دوربین آزاد شود.
```

## دسته‌بندی

Content components → QR Code (`UI → Contents → QrCode → CameraQrCodeReader`).

## Props

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---|---|
| `prop_name` | `string` | `"camera_qr_code"` | نام فیلد خروجی |
| `prop_value` | `string` | `""` | آخرین مقدار خوانده‌شده |
| `prop_placeholder` | `string` | `""` | متن راهنمای فیلد نتیجه در حالت خالی |
| `prop_showInput` | `boolean` | `true` | نمایش فیلد فقط‌خواندنی نتیجه |
| `prop_fps` | `number` | `10` | نرخ اسکن دوربین |
| `prop_qrbox` | `number` | `250` | اندازهٔ ناحیهٔ اسکن |
| `prop_formMinHeight` | `string` | `"150px"` | حداقل ارتفاع پنل |
| `prop_titleErrorNoCamera` | `string` | ترجمه‌شده | پیام نبود دوربین |
| `prop_titleErrorCameraPermission` | `string` | ترجمه‌شده | پیام رد مجوز |
| `prop_titleBtnRetry` | `string` | ترجمه‌شده | عنوان تلاش دوباره |

دسترسی دوربین فقط در محیط امن مرورگر، مانند HTTPS یا localhost، فعال است. `SCAN_SUCCESS` دادهٔ `TEXT` و `SCAN_ERROR` دادهٔ `MESSAGE` می‌گیرد.

## HELPER METHODS و EVENTS

متد کمکی اختصاصی ندارد. رویدادها: `SCAN_SUCCESS` و `SCAN_ERROR`.

## مثال ثبت‌شده

### Default

```ts
const reader = await Framework.UI.Contents.QrCode.CameraQrCodeReader.load({
    prop_labelTitle: "Scan with camera",
});
```

## لینک‌های مرتبط

این بخش مسیرهای قابل استفاده برای مطالعهٔ مستندات و دریافت metadata یا source نسخهٔ منتشرشده را نگه می‌دارد.

### مستندات مصرف‌کننده

- [راهنمای lazy framework](../../../README.md#lazy-loading) — بارگذاری component و metadata مسیر.
- [فهرست کامپوننت‌ها](../../README.md) — پیدا کردن راهنماهای مرتبط.
- [راهنمای component discovery برای MCP](../../../../mcp/component-discovery.md) — قرارداد manifest و discovery.

### منابع MCP

- سند همین component: `component-manager://consumer-docs/consumer.components.contents.qr-code.camera-reader`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentCameraQrCodeReader/props` |
| `methods` | `component-manager://source/components/componentCameraQrCodeReader/methods` |
| `schemas` | `component-manager://source/components/componentCameraQrCodeReader/schemas` |
| `main` | `component-manager://source/components/componentCameraQrCodeReader/main` |
| `definition` | `component-manager://source/components/componentCameraQrCodeReader/definition` |
