# User Account Reference (`UserAccountReffrence`)

از آیکون `UserAccountReffrence` برای نمایش مفهوم **User Account Reference** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Icon for referencing a user account to a destination

**دسته‌بندی:** Users → Account  
**مسیر مستند:** `icons/users/account/user-account-reffrence.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `userAccountReffrence` |
| نام عمومی | `UserAccountReffrence` |
| دسته‌بندی | `Users/Account` |
| slug | `userAccountReffrence` |
| مسیر مستقیم package | `component-manager/icons/userAccountReffrence` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.UserAccountReffrence.load()` |
| ViewBox | 305 × 300 |

```json
{
  "id": "userAccountReffrence",
  "name": "UserAccountReffrence",
  "documentationCategory": "Users/Account",
  "slug": "userAccountReffrence",
  "exportPath": "component-manager/icons/userAccountReffrence",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.UserAccountReffrence.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadUserAccountReffrenceIcon() {
  const iconEntry = Framework.Icons.UserAccountReffrence;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadUserAccountReffrenceIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
