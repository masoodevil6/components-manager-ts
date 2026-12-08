# Position Menu (`componentPositionMenu`)

یک منوی بازشونده با selector، body و دکمه‌های accept/reject می‌سازد. callback accept می‌تواند با بازگرداندن `true` منو را ببندد.

## خلاصهٔ مصرف‌کننده

`component_position_menu` · slug: `position-menu` · نسخهٔ `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Basic.Position.PositionMenu` · **Basic Components → Position** (`basic → position`). در manifest، مسیر `Framework.UI.Category.UI.Positions.PositionMenu` نیز alias ثبت‌شده است.

```json
{"componentId":"component_position_menu","name":"componentPositionMenu","version":"v1.0.0","slug":"position-menu","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Basic.Position.PositionMenu","loadMethod":"load","methods":["CLICK_OPEN","CLICK_ACCEPT","CLICK_REJECT"]}
```

## دسته‌بندی

**Basic Components → Position**
شناسه‌ها: `basic → position`.

## استفادهٔ پایه

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const menu = await Framework.UI.Category.UI.Basic.Position.PositionMenu.load({
  prop_menuSelector: "Open menu",
  prop_menuBody: "Choose whether to apply the change.",
  prop_menuBtnAcceptHas: true,
  prop_menuBtnRejectHas: true,
  prop_menuBtnAcceptTitle: "Apply",
  prop_menuBtnRejectTitle: "Cancel"
}, {
  CLICK_OPEN: (_event, _dataArgs, args) => console.log("Menu open", args?.IS_OPEN),
  CLICK_ACCEPT: () => {
    applyChange();
    return true;
  },
  CLICK_REJECT: () => console.info("Change rejected")
});
document.querySelector<HTMLElement>("#app")!.append(menu.getElement());
```

## HELPER METHODS

این جدول متدهای اختصاصی‌ای را نشان می‌دهد که مصرف‌کننده مستقیماً روی نمونه فراخوانی می‌کند. متدهای عمومی مشترک مانند `get`, `set`, `getElement`, `getReactiveElement` و `dispose` در اینجا تکرار نمی‌شوند؛ callbackها در بخش EVENTS مستند شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| `closeMenu()` | بستن منو | منوی شناور را می‌بندد و listener کلیک بیرون منو را پاک می‌کند. | — | `void` |

## EVENTS

callbackها با امضای `(event, dataArgs, componentArgs)` اجرا می‌شوند. `dataArgs` دادهٔ رخداد و `componentArgs` مقادیر propهایی است که در تنظیم callback تعریف شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| `CLICK_OPEN` | بازکردن منو | پس از کلیک برای باز یا بسته‌کردن منو فراخوانی می‌شود. | `componentArgs.IS_OPEN (وضعیت بازبودن)` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `CLICK_ACCEPT` | تأیید انتخاب | پس از تأیید انتخاب فراخوانی می‌شود. | `componentArgs.BODY (محتوای بدنه)` | `boolean`؛ `true` منو را می‌بندد، در غیر این صورت باز می‌ماند. |
| `CLICK_REJECT` | رد انتخاب | پس از رد انتخاب فراخوانی می‌شود. | `componentArgs.BODY (محتوای بدنه)` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |

## رویدادها و Propها

| رویداد | اطلاعات callback |
|---|---|
| `CLICK_OPEN` | `componentArgs.IS_OPEN` وضعیت بازشدن فعلی را می‌دهد. |
| `CLICK_ACCEPT` | `componentArgs.BODY` محتوای body را می‌دهد؛ بازگرداندن `true` منو را می‌بندد. |
| `CLICK_REJECT` | `componentArgs.BODY` محتوای body را می‌دهد. |

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_menuSelector`, `prop_menuBody` | محتوا | `""`, `""` | متن یا عنصرهای selector و body. |
| `prop_menuIsOpen` | `boolean` | `false` | وضعیت اولیهٔ منو. |
| `prop_menuBodyWidth`, `prop_menuBodyHeight` | `string \| null` | `null` | ابعاد body. |
| `prop_menuBorderWidth` | اندازه یا `number` | `S` | ضخامت قاب. |
| `prop_menuBackgroundColor` | `string \| null` | `ColorMain.PRIMARY / ColorGrade.GRADE_1` | رنگ پس‌زمینهٔ پنل اصلی منو. |
| `prop_menuBackgroundColor_body` | `string \| null` | `ColorMain.SHAN / ColorGrade.GRADE_1` | رنگ پس‌زمینهٔ محتوای بدنه که با `ComponentBorder` نمایش داده می‌شود. |
| `prop_menuBorderColor` | `string \| null` | `null` | رنگ حاشیهٔ پنل اصلی منو. |
| `prop_menuBorderColor_body` | `string \| null` | `null` | رنگ حاشیهٔ قاب محتوای بدنه. |
| `prop_menuBorderWidth_body` | اندازه، `number` یا `null` | `S` | ضخامت حاشیهٔ بدنه؛ عدد بر حسب پیکسل است و `null` یا صفر حاشیه را حذف می‌کند. |
| `prop_menuBorderRadiusTopLeft_body`, `prop_menuBorderRadiusBottomLeft_body`, `prop_menuBorderRadiusTopRight_body`, `prop_menuBorderRadiusBottomRight_body` | اندازه، `number` یا `null` | `null` | شعاع هر گوشه به‌صورت جداگانه؛ اندازه از گزینه‌های سیستم، عدد بر حسب پیکسل و `null` برابر اندازهٔ جاری config است. |
| `prop_menuBtnAcceptHas`, `prop_menuBtnRejectHas` | `boolean` | `true` | نمایش دکمه‌های accept/reject. |
| `prop_menuBtnAcceptTitle`, `prop_menuBtnRejectTitle` | `string \| null` | `null` | عنوان دکمه‌ها. |
| `prop_menuBtnAcceptIcon`, `prop_menuBtnRejectIcon` | آیکون یا `null` | `null` | آیکون دکمه‌ها. |

## مثال‌های ثبت‌شده

### Default (`position_menu_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const menu = await Framework.UI.Category.UI.Basic.Position.PositionMenu.load({
  prop_menuSelector: "Open Menu",
  prop_menuBody: "Menu body content goes here...",
  prop_menuBtnAcceptHas: true,
  prop_menuBtnRejectHas: true,
  prop_menuBtnAcceptTitle: "Accept",
  prop_menuBtnRejectTitle: "Reject"
}, {
  CLICK_OPEN: (_event, _dataArgs, args) => console.log("[PositionMenu Example] CLICK_OPEN", args?.IS_OPEN),
  CLICK_ACCEPT: () => {
    console.log("[PositionMenu Example] CLICK_ACCEPT");
    return true;
  },
  CLICK_REJECT: () => console.log("[PositionMenu Example] CLICK_REJECT")
});
document.querySelector<HTMLElement>("#app")!.append(menu.getElement());
```

## منابع

- [Lazy framework](../../../README.md#lazy-loading) · [Component discovery](../../../../mcp/component-discovery.md)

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

## لینک‌های مرتبط

این بخش مسیرهای قابل استفاده برای مطالعهٔ مستندات و دریافت metadata یا source نسخهٔ منتشرشده را نگه می‌دارد.

### مستندات مصرف‌کننده

- [راهنمای lazy framework](../../../README.md#lazy-loading) — بارگذاری component و metadata مسیر.
- [فهرست کامپوننت‌ها](../../README.md) — پیدا کردن راهنماهای مرتبط.
- [راهنمای component discovery برای MCP](../../../../mcp/component-discovery.md) — قرارداد manifest و discovery.

### منابع MCP

- سند همین component: `component-manager://consumer-docs/consumer.components.basic.position.position-menu`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentPositionMenu/props` |
| `methods` | `component-manager://source/components/componentPositionMenu/methods` |
| `schemas` | `component-manager://source/components/componentPositionMenu/schemas` |
| `main` | `component-manager://source/components/componentPositionMenu/main` |
| `definition` | `component-manager://source/components/componentPositionMenu/definition` |
