# User Account Group Add (`UserAccountGroupAdd`)

از آیکون `UserAccountGroupAdd` برای نمایش مفهوم **User Account Group Add** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Icon for adding a group of users

**دسته‌بندی:** Users → Account  
**مسیر مستند:** `icons/users/account/user-account-group-add.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `userAccountGroupAdd` |
| نام عمومی | `UserAccountGroupAdd` |
| دسته‌بندی | `Users/Account` |
| slug | `userAccountGroupAdd` |
| مسیر مستقیم package | `component-manager/icons/userAccountGroupAdd` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.UserAccountGroupAdd.load()` |
| ViewBox | 410 × 412 |

```json
{
  "id": "userAccountGroupAdd",
  "name": "UserAccountGroupAdd",
  "documentationCategory": "Users/Account",
  "slug": "userAccountGroupAdd",
  "exportPath": "component-manager/icons/userAccountGroupAdd",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.UserAccountGroupAdd.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadUserAccountGroupAddIcon() {
  const iconEntry = Framework.Icons.UserAccountGroupAdd;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadUserAccountGroupAddIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
