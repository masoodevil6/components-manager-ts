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
