# User Email 1 (`UserEmail1`)

از آیکون `UserEmail1` برای نمایش مفهوم **User Email 1** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Icon for simple email and electronic mail

**دسته‌بندی:** Users → Emails  
**مسیر مستند:** `icons/users/emails/user-email1.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `userEmail1` |
| نام عمومی | `UserEmail1` |
| دسته‌بندی | `Users/Emails` |
| slug | `userEmail1` |
| مسیر مستقیم package | `component-manager/icons/userEmail1` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.UserEmail1.load()` |
| ViewBox | 24 × 24 |

```json
{
  "id": "userEmail1",
  "name": "UserEmail1",
  "documentationCategory": "Users/Emails",
  "slug": "userEmail1",
  "exportPath": "component-manager/icons/userEmail1",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.UserEmail1.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadUserEmail1Icon() {
  const iconEntry = Framework.Icons.UserEmail1;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadUserEmail1Icon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
