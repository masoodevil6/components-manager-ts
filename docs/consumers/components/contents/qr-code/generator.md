# QR Code Generator (`componentQrCode`)

متن ورودی را به کد QR برداری تبدیل می‌کند. مقدار و نسخهٔ کد به‌صورت reactive قابل تغییرند.

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| Component ID | `component_qr_code` |
| نام | `componentQrCode` |
| نسخه | `v1.0.0` |
| Slug | `qr-code` |
| مسیر facade | `Framework.UI.Contents.QrCode.QrCode` |

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const qrCode = await Framework.UI.Contents.QrCode.QrCode.load({
    prop_labelTitle: "لینک",
    prop_value: "https://example.com",
});
document.body.appendChild(qrCode.getElement());
```

## دسته‌بندی

Content components → QR Code (`UI → Contents → QrCode → QrCode`).

## Props

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---|---|
| `prop_value` | `string` | `""` | متن کدشده؛ با تغییر مقدار QR دوباره ساخته می‌شود |
| `prop_size` | `number` | `4` | اندازهٔ هر ماژول به پیکسل |
| `prop_version` | `number` | `3` | نسخهٔ QR، عدد صحیح ۱ تا ۴۰ |
| `prop_formClass` | `string[]` | قاب پیش‌فرض | کلاس‌های قاب |
| `prop_formStyles` | `Record<string,string>` | `{}` | استایل‌های قاب |

نسخهٔ ثابت باید برای متن ورودی ظرفیت کافی داشته باشد. خطای ورودی یا تولید در پیام دسترس‌پذیر اعلام می‌شود.

## HELPER METHODS و EVENTS

متد کمکی یا callback اختصاصی ندارد؛ متدهای عمومی کامپوننت قابل استفاده‌اند.

## مثال ثبت‌شده

### Default

```ts
const qrCode = await Framework.UI.Contents.QrCode.QrCode.load({
    prop_labelTitle: "QR code",
    prop_value: "https://example.com",
});
```

## لینک‌های مرتبط

این بخش مسیرهای قابل استفاده برای مطالعهٔ مستندات و دریافت metadata یا source نسخهٔ منتشرشده را نگه می‌دارد.

### مستندات مصرف‌کننده

- [راهنمای lazy framework](../../../README.md#lazy-loading) — بارگذاری component و metadata مسیر.
- [فهرست کامپوننت‌ها](../../README.md) — پیدا کردن راهنماهای مرتبط.
- [راهنمای component discovery برای MCP](../../../../mcp/component-discovery.md) — قرارداد manifest و discovery.

### منابع MCP

- سند همین component: `component-manager://consumer-docs/consumer.components.contents.qr-code.generator`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentQrCode/props` |
| `methods` | `component-manager://source/components/componentQrCode/methods` |
| `schemas` | `component-manager://source/components/componentQrCode/schemas` |
| `main` | `component-manager://source/components/componentQrCode/main` |
| `definition` | `component-manager://source/components/componentQrCode/definition` |
