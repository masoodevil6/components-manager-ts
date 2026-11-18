# User Email 2 (`UserEmail2`)

از آیکون `UserEmail2` برای نمایش مفهوم **User Email 2** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Icon for envelope email and electronic mail

**دسته‌بندی:** Users → Emails  
**مسیر مستند:** `icons/users/emails/user-email2.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `userEmail2` |
| نام عمومی | `UserEmail2` |
| دسته‌بندی | `Users/Emails` |
| slug | `userEmail2` |
| مسیر مستقیم package | `component-manager/icons/userEmail2` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.UserEmail2.load()` |
| ViewBox | 235 × 140 |

```json
{
  "id": "userEmail2",
  "name": "UserEmail2",
  "documentationCategory": "Users/Emails",
  "slug": "userEmail2",
  "exportPath": "component-manager/icons/userEmail2",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.UserEmail2.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadUserEmail2Icon() {
  const iconEntry = Framework.Icons.UserEmail2;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadUserEmail2Icon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
