# User Account Add (`UserAccountAdd`)

از آیکون `UserAccountAdd` برای نمایش مفهوم **User Account Add** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Icon for adding a new account

**دسته‌بندی:** Users → Account  
**مسیر مستند:** `icons/users/account/user-account-add.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `userAccountAdd` |
| نام عمومی | `UserAccountAdd` |
| دسته‌بندی | `Users/Account` |
| slug | `userAccountAdd` |
| مسیر مستقیم package | `component-manager/icons/userAccountAdd` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.UserAccountAdd.load()` |
| ViewBox | 300 × 300 |

```json
{
  "id": "userAccountAdd",
  "name": "UserAccountAdd",
  "documentationCategory": "Users/Account",
  "slug": "userAccountAdd",
  "exportPath": "component-manager/icons/userAccountAdd",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.UserAccountAdd.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadUserAccountAddIcon() {
  const iconEntry = Framework.Icons.UserAccountAdd;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadUserAccountAddIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
