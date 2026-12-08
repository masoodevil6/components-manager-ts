# Attachment (`FileAttachment`)

از آیکون `FileAttachment` برای نمایش مفهوم **Attachment** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Icon for paperclip and file attachment

**دسته‌بندی:** Files → Actions  
**مسیر مستند:** `icons/files/actions/file-attachment.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `fileAttachment` |
| نام عمومی | `FileAttachment` |
| دسته‌بندی | `Files/Actions` |
| slug | `fileAttachment` |
| مسیر مستقیم package | `component-manager/icons/fileAttachment` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.FileAttachment.load()` |
| ViewBox | 490 × 420 |

```json
{
  "id": "fileAttachment",
  "name": "FileAttachment",
  "documentationCategory": "Files/Actions",
  "slug": "fileAttachment",
  "exportPath": "component-manager/icons/fileAttachment",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.FileAttachment.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadFileAttachmentIcon() {
  const iconEntry = Framework.Icons.FileAttachment;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadFileAttachmentIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
