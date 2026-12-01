# Float Menu (`componentFloatMenu`)

یک selector می‌سازد که با hover یا click پنل شناور را در یکی از چهار جهت باز می‌کند. پنل می‌تواند در document body پورتال شود تا تحت تأثیر overflow والد قرار نگیرد.

## خلاصهٔ مصرف‌کننده

`component_float_menu` · slug: `float-menu` · نسخهٔ `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Basic.Position.FloatMenu` · **Basic Components → Position** (`basic → position`). در manifest، مسیر `Framework.UI.Category.UI.Positions.FloatMenu` نیز alias ثبت‌شده است.

```json
{"componentId":"component_float_menu","name":"componentFloatMenu","version":"v1.0.0","slug":"float-menu","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Basic.Position.FloatMenu","loadMethod":"load","methods":[]}
```

## دسته‌بندی

**Basic Components → Position**
شناسه‌ها: `basic → position`.

## استفادهٔ پایه

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const menu = await Framework.UI.Category.UI.Basic.Position.FloatMenu.load({
  prop_selectorContent: "Open menu",
  prop_floatContent: "Menu content",
  prop_selectorShowType: "click",
  prop_floatDirectionType: "bottom",
  prop_floatMinWidth: "230px",
  prop_floatUsePortal: true
});
document.querySelector<HTMLElement>("#app")!.append(menu.getElement());
```

## Propها

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_selectorContent`, `prop_floatContent` | محتوا | `""`, `""` | selector و بدنهٔ پنل. |
| `prop_selectorShowType` | `"click" \| "hover"` | `"click"` | trigger بازشدن. |
| `prop_floatDirectionType` | `"top" \| "right" \| "bottom" \| "left"` | `"top"` | جهت پنل نسبت به selector. |
| `prop_floatUsePortal` | `boolean` | `false` | انتقال پنل به portal در صفحه. |
| `prop_floatIsShow` | `boolean` | `false` | وضعیت نمایش اولیه. |
| `prop_floatWidth`, `prop_floatMinWidth`, `prop_floatPosition` | `string \| null` | `null` | عرض، حداقل عرض و position پنل. |
| `prop_floatDistance`, `prop_floatArrowWidth`, `prop_floatArrowPosition` | `number`, `number`, `string \| null` | `10`, `10`, `50%` | فاصله و تنظیمات فلش. |
| `prop_floatBorderWidth`, `prop_floatBorderRadius` | اندازه/عدد/`null` | `M`, `M` | خط و گوشه‌های پنل. |
| `prop_floatBorderColor`, `prop_floatBackground`, `prop_floatColor` | `string \| null` | رنگ secondary، رنگ secondary، `null` | رنگ‌های پنل. |
| `prop_floatBorderPadding` | `boolean` | `true` | افزودن padding استاندارد قاب پنل. |
| `prop_floatShowControlWithSelf` | `boolean` | `false` | رفتار کنترل نمایش پنل همراه selector. |
| `prop_selectorClass`, `prop_selectorStyles`, `prop_floatClass`, `prop_floatStyles` | کلاس و style | خالی؛ پنل `mt-2` | تنظیم ظاهر selector و پنل. |

## مثال‌های ثبت‌شده

### Default (`float_menu_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const menu = await Framework.UI.Category.UI.Basic.Position.FloatMenu.load({
  prop_selectorContent: "Selector",
  prop_selectorClass: ["text-center"],
  prop_floatContent: "Float Content",
  prop_selectorShowType: "hover",
  prop_floatDirectionType: "top",
  prop_floatArrowWidth: 10,
  prop_floatMinWidth: "230px"
});
document.querySelector<HTMLElement>("#app")!.append(menu.getElement());
```

## منابع

- [Lazy framework](../../../README.md#lazy-loading) · [Component discovery](../../../../mcp/component-discovery.md)

## EVENTS

callbackها با امضای `(event, dataArgs, componentArgs)` اجرا می‌شوند. `dataArgs` دادهٔ رخداد و `componentArgs` مقادیر propهایی است که در تنظیم callback تعریف شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| — | بدون رویداد عمومی | این کامپوننت callback عمومی در API مصرف‌کننده ثبت نمی‌کند. | — | — |

## Propهای تکمیلی

این جدول propهای مصرف‌کننده‌ای را فهرست می‌کند که در توضیحات و مثال‌های قبلی این راهنما نیامده‌اند.

| Prop | عنوان | نوع | توضیح |
|---|---|---|---|
| `selector` | سلکتور | string \| null | سلکتور عنصر هدف برای جای‌گذاری کامپوننت |
| `append` | افزودن به عنصر هدف | boolean | اگر فعال باشد، کامپوننت به عنصر هدف اضافه می‌شود؛ در غیر این صورت محتوای عنصر هدف را جایگزین می‌کند. |
| `classList` | کلاس‌های کامپوننت | string[] | فهرست کلاس‌های CSS اعمال‌شده روی عنصر اصلی کامپوننت. |
| `styles` | استایل‌های کامپوننت | Record<string, any> | استایل‌های CSS اعمال‌شده روی عنصر اصلی کامپوننت. |
| `prop_show` | نمایش | boolean | وضعیت نمایش یا مخفی‌بودن کامپوننت. |
| `prop_structureClass` | کلاس‌های ساختار | string[] | فهرست کلاس‌های CSS اعمال‌شده روی لایهٔ ساختاری کامپوننت. |
| `prop_structureStyles` | استایل‌های ساختار | Record<string, any> | استایل‌های CSS اعمال‌شده روی لایهٔ ساختاری کامپوننت. |
| `prop_workflowChildName` | نام فرزند workflow | string \| null | نام پایدار این نمونه در workflow والد؛ در slot نام‌دار می‌تواند از نام slot گرفته شود. |
