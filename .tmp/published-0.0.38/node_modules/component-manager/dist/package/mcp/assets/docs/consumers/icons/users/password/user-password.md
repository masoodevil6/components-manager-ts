# Password (`UserPassword`)

از آیکون `UserPassword` برای نمایش مفهوم **Password** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Icon for user password and lock

**دسته‌بندی:** Users → Password  
**مسیر مستند:** `icons/users/password/user-password.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `userPassword` |
| نام عمومی | `UserPassword` |
| دسته‌بندی | `Users/Password` |
| slug | `userPassword` |
| مسیر مستقیم package | `component-manager/icons/userPassword` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.UserPassword.load()` |
| ViewBox | 24 × 24 |

```json
{
  "id": "userPassword",
  "name": "UserPassword",
  "documentationCategory": "Users/Password",
  "slug": "userPassword",
  "exportPath": "component-manager/icons/userPassword",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.UserPassword.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadUserPasswordIcon() {
  const iconEntry = Framework.Icons.UserPassword;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadUserPasswordIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
