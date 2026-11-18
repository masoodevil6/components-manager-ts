# User Account Reference (`UserAccountReference`)

از آیکون `UserAccountReference` برای نمایش مفهوم **User Account Reference** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Icon for referencing an account

**دسته‌بندی:** Users → Account  
**مسیر مستند:** `icons/users/account/user-account-reference.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `userAccountReference` |
| نام عمومی | `UserAccountReference` |
| دسته‌بندی | `Users/Account` |
| slug | `userAccountReference` |
| مسیر مستقیم package | `component-manager/icons/userAccountReference` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.UserAccountReference.load()` |
| ViewBox | 305 × 300 |

```json
{
  "id": "userAccountReference",
  "name": "UserAccountReference",
  "documentationCategory": "Users/Account",
  "slug": "userAccountReference",
  "exportPath": "component-manager/icons/userAccountReference",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.UserAccountReference.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadUserAccountReferenceIcon() {
  const iconEntry = Framework.Icons.UserAccountReference;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadUserAccountReferenceIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
