# User Phone (`UserPhone`)

از آیکون `UserPhone` برای نمایش مفهوم **User Phone** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Icon for phone and user call

**دسته‌بندی:** Users → Phone  
**مسیر مستند:** `icons/users/phone/user-phone.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `userPhone` |
| نام عمومی | `UserPhone` |
| دسته‌بندی | `Users/Phone` |
| slug | `userPhone` |
| مسیر مستقیم package | `component-manager/icons/userPhone` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.UserPhone.load()` |
| ViewBox | 155 × 187 |

```json
{
  "id": "userPhone",
  "name": "UserPhone",
  "documentationCategory": "Users/Phone",
  "slug": "userPhone",
  "exportPath": "component-manager/icons/userPhone",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.UserPhone.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadUserPhoneIcon() {
  const iconEntry = Framework.Icons.UserPhone;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadUserPhoneIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
