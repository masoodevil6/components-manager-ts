# Input File (`componentInputFile`)

بارگذاری فایل با محدودیت نوع، تعداد و اندازه را مدیریت می‌کند؛ فهرست فایل‌ها و حذف فایل نیز قابل تنظیم است.

## خلاصهٔ مصرف‌کننده

`component_input_file` · slug: `input-file` · نسخه: `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Fetch.Inputs.V1.InputFile` · **Fetch Components → Inputs → V1** (`fetch → inputs → v1`).

```json
{"componentId":"component_input_file","name":"componentInputFile","version":"v1.0.0","slug":"input-file","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Fetch.Inputs.V1.InputFile","loadMethod":"load","methods":["CHANGE_FILES","DELETE_FILE"]}
```

## دسته‌بندی

**Fetch Components → Inputs → V1**
شناسه‌ها: `fetch → inputs → v1`.

## استفاده و callbackها

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createFileInput = await Framework.UI.Category.UI.Fetch.Inputs.V1.InputFile.load();
const fileInput = createFileInput({prop_labelTitle: "Attachments", prop_accept: ".pdf,image/*", prop_maxCount: 5, prop_maxSize: 10240}, {
  CHANGE_FILES: (_event, dataArgs) => console.log("Files", dataArgs.FILES, "valid", dataArgs.VALID_FILES, "invalid", dataArgs.INVALID_FILES),
  DELETE_FILE: (_event, dataArgs) => console.log("Deleted", dataArgs.FILE_NAME)
});
document.querySelector<HTMLElement>("#app")!.append(fileInput.getElement());
```

`prop_maxSize` بر حسب ۱۰۰۰ بایت (KB ده‌دهی) سنجیده می‌شود؛ مقدار `10240` حدود 10 MB را نشان می‌دهد. `prop_accept` از الگوی HTML `accept` مانند `.pdf,image/*` پیروی می‌کند.

## HELPER METHODS

این جدول متدهای اختصاصی‌ای را نشان می‌دهد که مصرف‌کننده مستقیماً روی نمونه فراخوانی می‌کند. متدهای عمومی مشترک مانند `get`, `set`, `getElement`, `getReactiveElement` و `dispose` در اینجا تکرار نمی‌شوند؛ callbackها در بخش EVENTS مستند شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| `call_getFiles()` | فایل‌های پذیرفته‌شده | کپی آرایهٔ فایل‌های معتبر فعلی. | — | `File[]` |
| `fn_setFiles(files, event?)` | تغییر برنامه‌ای فایل‌ها | جایگزینی از مسیر اعتبارسنجی انتخاب فایل و اجرای `CHANGE_FILES`؛ همگام‌سازی FileList نیازمند پشتیبانی مرورگر از DataTransfer است. | `File[]` و `Event` اختیاری | `void` |

## EVENTS

callbackها با امضای `(event, dataArgs, componentArgs)` اجرا می‌شوند. `dataArgs` دادهٔ رخداد و `componentArgs` مقادیر propهایی است که در تنظیم callback تعریف شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| `CHANGE_FILES` | تغییر فایل‌ها | پس از انتخاب یا تغییر فایل‌های ورودی فراخوانی می‌شود. | `dataArgs.FILES (فایل‌ها)`<br>`dataArgs.VALID_FILES`<br>`dataArgs.INVALID_FILES` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `DELETE_FILE` | حذف فایل | پس از حذف فایل انتخاب‌شده فراخوانی می‌شود. | `dataArgs.FILE_NAME` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |

## Propهای اصلی

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_name` | `string \| null` | `"NAME"` | نام فیلد. |
| `prop_accept` | `string` | `"*"` | پسوند یا MIMEهای مجاز. |
| `prop_maxCount` | `number \| null` | `null` | سقف تعداد فایل. |
| `prop_maxSize` | `number \| null` | `null` | بیشینهٔ اندازه به واحد ۱۰۰۰ بایتی. |
| `prop_isDisable` | `boolean` | `false` | غیرفعال‌سازی ورودی. |
| `prop_showListFiles` | `boolean` | `true` | نمایش فهرست فایل‌ها. |
| `prop_borderHeight` | `string` | `"150px"` | ارتفاع سطح drop. |
| `prop_text` | `string` | متن پیش‌فرض ترجمه‌شده | راهنمای drop/upload. |

## مثال‌های ثبت‌شده

### Default (`input_file_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createFileInput = await Framework.UI.Category.UI.Fetch.Inputs.V1.InputFile.load();
const fileInput = createFileInput({prop_labelTitle: "Upload file", prop_maxCount: 1, prop_maxSize: 5120, prop_accept: "image/*,.pdf"}, {
  CHANGE_FILES: (_event, dataArgs) => console.log("Received files", dataArgs.FILES, dataArgs.VALID_FILES, dataArgs.INVALID_FILES),
  DELETE_FILE: (_event, dataArgs) => console.log("Deleted file", dataArgs.FILE_NAME)
});
document.querySelector<HTMLElement>("#app")!.append(fileInput.getElement());
```

### Multiple files (`input_file_multiple`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createFileInput = await Framework.UI.Category.UI.Fetch.Inputs.V1.InputFile.load();
const fileInput = createFileInput({prop_labelTitle: "Attachments", prop_maxCount: 5, prop_maxSize: 10240, prop_accept: ".pdf,image/*"});
document.querySelector<HTMLElement>("#app")!.append(fileInput.getElement());
```

## منابع

- [Lazy framework](../../../../README.md#lazy-loading) · [Component discovery](../../../../../mcp/component-discovery.md)

## Propهای تکمیلی

این جدول propهای مصرف‌کننده‌ای را فهرست می‌کند که در توضیحات و مثال‌های قبلی این راهنما نیامده‌اند.

| Prop | عنوان | نوع | توضیح |
|---|---|---|---|
| `selector` | سلکتور | string \| null | سلکتور عنصر هدف برای جای‌گذاری کامپوننت |
| `append` | افزودن به عنصر هدف | boolean | اگر فعال باشد، کامپوننت به عنصر هدف اضافه می‌شود؛ در غیر این صورت محتوای عنصر هدف را جایگزین می‌کند. |
| `classList` | کلاس‌های کامپوننت | string[] | فهرست کلاس‌های CSS اعمال‌شده روی عنصر اصلی کامپوننت. |
| `styles` | استایل‌های کامپوننت | Record<string, any> | استایل‌های CSS اعمال‌شده روی عنصر اصلی کامپوننت. |
| `prop_show` | نمایش | boolean | وضعیت نمایش یا مخفی‌بودن کامپوننت. |
| `prop_structureClass` | کلاس‌های ساختار | string[] | فهرست کلاس‌های CSS اعمال‌شده روی لایهٔ ساختاری کامپوننت. |
| `prop_structureStyles` | استایل‌های ساختار | Record<string, any> | استایل‌های CSS اعمال‌شده روی لایهٔ ساختاری کامپوننت. |
| `prop_workflowChildName` | نام فرزند workflow | string \| null | نام پایدار این نمونه در workflow والد؛ در slot نام‌دار می‌تواند از نام slot گرفته شود. |
| `prop_title` | عنوان اعتبارسنجی | string \| null | عنوانی که در پیام‌های اعتبارسنجی استفاده می‌شود |
| `prop_textValidateSize` | File size validation text | string | Message shown when a file is too large |
| `prop_textValidateAccept` | File type validation text | string | Message shown for an unsupported file type |
| `prop_borderColor` | Drop zone border color | string \| null | Default drop zone border color |
| `prop_borderColorHover` | Drop zone hover color | string \| null | Drop zone border color while dragging files |
| `prop_textColor` | Drop zone text color | string \| null | Color of the drop zone hint |
| `prop_deleteBody` | Delete confirmation message | string | Message shown before deleting a file |
| `prop_deleteBtnCancel` | Cancel button text | string | Text on the cancel button |
| `prop_deleteBtnAccept` | Delete button text | string | Text on the delete button |
| `prop_backgroundColor_itemFile` | Accepted file background | string \| null | Background of accepted file rows |
| `prop_backgroundColor_itemFile_invalid` | Rejected file background | string \| null | Background of rejected file rows |
| `prop_color_itemFile` | File text color | string \| null | Text color of accepted file rows |
| `prop_color_itemFile_icons` | File action icon color | string \| null | Color of file action icons |
| `prop_hasRules` | اعتبارسنجی | boolean | اعتبارسنجی ورودی را فعال می‌کند |
| `prop_isAbsoluteRule` | اعتبارسنجی شناور | boolean | پیام‌های اعتبارسنجی را به‌صورت شناور نمایش می‌دهد |
| `prop_listRules` | قواعد اعتبارسنجی | ValidatorRule[] | فهرست قواعد اعتبارسنجی ورودی |
| `prop_msgRules` | پیام‌های اعتبارسنجی | Record<string, string> \| null | پیام‌های سفارشی قواعد اعتبارسنجی |

## لینک‌های مرتبط

این بخش مسیرهای قابل استفاده برای مطالعهٔ مستندات و دریافت metadata یا source نسخهٔ منتشرشده را نگه می‌دارد.

### مستندات مصرف‌کننده

- [راهنمای lazy framework](../../../../README.md#lazy-loading) — بارگذاری component و metadata مسیر.
- [فهرست کامپوننت‌ها](../../../README.md) — پیدا کردن راهنماهای مرتبط.
- [راهنمای component discovery برای MCP](../../../../../mcp/component-discovery.md) — قرارداد manifest و discovery.

### منابع MCP

- سند همین component: `component-manager://consumer-docs/consumer.components.fetch.inputs.v1.input-file`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentInputFile/props` |
| `methods` | `component-manager://source/components/componentInputFile/methods` |
| `schemas` | `component-manager://source/components/componentInputFile/schemas` |
| `main` | `component-manager://source/components/componentInputFile/main` |
| `definition` | `component-manager://source/components/componentInputFile/definition` |
