# User Account (`UserAccount`)

از آیکون `UserAccount` برای نمایش مفهوم **User Account** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Account icon representing a user

**دسته‌بندی:** Users → Account  
**مسیر مستند:** `icons/users/account/user-account.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `userAccount` |
| نام عمومی | `UserAccount` |
| دسته‌بندی | `Users/Account` |
| slug | `userAccount` |
| مسیر مستقیم package | `component-manager/icons/userAccount` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.UserAccount.load()` |
| ViewBox | 300 × 300 |

```json
{
  "id": "userAccount",
  "name": "UserAccount",
  "documentationCategory": "Users/Account",
  "slug": "userAccount",
  "exportPath": "component-manager/icons/userAccount",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.UserAccount.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadUserAccountIcon() {
  const iconEntry = Framework.Icons.UserAccount;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadUserAccountIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
