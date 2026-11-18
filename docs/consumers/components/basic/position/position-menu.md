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
| `prop_menuBackgroundColor`, `prop_menuBorderColor` | `string \| null` | `null` | رنگ‌های منو. |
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
