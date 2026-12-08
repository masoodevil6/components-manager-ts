# کد QR

این دسته شامل چهار کامپوننت است: تولید کد QR، خواندن با دوربین، خواندن تصویر و خوانشگر ترکیبی دوربین/تصویر/ورود دستی. APIها زیر `UI.Contents.QrCode` در دسترس‌اند.

## تولید کد QR

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/bootstrap.css";
import "component-manager/styles.css";

const qrCode = Framework.UI.Contents.QrCode.QrCode({
    prop_labelTitle: "لینک",
    prop_value: "https://example.com",
    prop_size: 4,
    prop_version: 3,
});
document.body.appendChild(qrCode.getElement());
// در پایان عمر نمونه: qrCode.dispose();
```

`prop_value` با تغییرات برنامه‌ای دوباره کد را تولید می‌کند. اندازهٔ `prop_version` باید بین ۱ تا ۴۰ باشد و محتوای ورودی باید در نسخهٔ انتخابی جا شود.

## خواندن با دوربین

```ts
const cameraReader = Framework.UI.Contents.QrCode.CameraQrCodeReader(
    {prop_labelTitle: "اسکن با دوربین", prop_name: "cameraResult"},
    {
        SCAN_SUCCESS: (_event, dataArgs) => console.log(dataArgs?.TEXT),
        SCAN_ERROR: (_event, dataArgs) => console.error(dataArgs?.MESSAGE),
    },
);
document.body.appendChild(cameraReader.getElement());
```

اسکن دوربین با ساخت نمونه آغاز می‌شود و پس از خواندن موفق متوقف می‌شود. دسترسی دوربین مرورگر در محیط امن (HTTPS یا localhost) لازم است. با `dispose()` دوربین آزاد می‌شود.

## خواندن تصویر بارگذاری‌شده

```ts
const uploadReader = Framework.UI.Contents.QrCode.UploadQrCodeReader({}, {
    SCAN_SUCCESS: (_event, dataArgs) => console.log(dataArgs?.TEXT),
});
document.body.appendChild(uploadReader.getElement());
```

## خوانشگر ترکیبی

```ts
const reader = Framework.UI.Contents.QrCode.QrCodeReader(
    {prop_name: "qrResult", prop_placeholder: "نتیجهٔ خوانده‌شده"},
    {
        SCAN_SUCCESS: (_event, dataArgs) => console.log(dataArgs?.TEXT),
        SCAN_ERROR: (_event, dataArgs) => console.error(dataArgs?.MESSAGE),
    },
);
document.body.appendChild(reader.getElement());
```

خوانشگر ترکیبی زبانه‌های دوربین، فایل تصویر و ورود دستی دارد. مقدار خروجی در `prop_value` قرار می‌گیرد؛ عنوان زبانه‌ها و متن راهنما با props متناظر قابل تنظیم‌اند. هر چهار کامپوننت `get`, `set`, `getElement`, `getReactiveElement` و `dispose` را پشتیبانی می‌کنند.
