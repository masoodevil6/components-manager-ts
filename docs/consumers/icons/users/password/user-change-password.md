# Change Password (`UserChangePassword`)

از آیکون `UserChangePassword` برای نمایش مفهوم **Change Password** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Icon for changing user password

**دسته‌بندی:** Users → Password  
**مسیر مستند:** `icons/users/password/user-change-password.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `userChangePassword` |
| نام عمومی | `UserChangePassword` |
| دسته‌بندی | `Users/Password` |
| slug | `userChangePassword` |
| مسیر مستقیم package | `component-manager/icons/userChangePassword` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.UserChangePassword.load()` |
| ViewBox | 357 × 362 |

```json
{
  "id": "userChangePassword",
  "name": "UserChangePassword",
  "documentationCategory": "Users/Password",
  "slug": "userChangePassword",
  "exportPath": "component-manager/icons/userChangePassword",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.UserChangePassword.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadUserChangePasswordIcon() {
  const iconEntry = Framework.Icons.UserChangePassword;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadUserChangePasswordIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
