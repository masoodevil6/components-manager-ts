# Sidebar (`componentSidebar`)

یک نوار کناری با محتوای دلخواه می‌سازد که می‌تواند از چهار جهت وارد صفحه شود. وضعیت شروع، جهت، عرض و سرعت انیمیشن با props کنترل می‌شوند.

## خلاصهٔ مصرف‌کننده

`component_sidebar` · slug: `sidebar` · نسخهٔ `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Contents.Sidebar` · **Content Components** (`contents`).

```json
{"componentId":"component_sidebar","name":"componentSidebar","version":"v1.0.0","slug":"sidebar","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Contents.Sidebar","loadMethod":"load","methods":["TOGGLE"]}
```

## دسته‌بندی

**Content Components**
شناسه‌ها: `contents`.

## استفادهٔ پایه

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const body = document.createElement("div");
body.textContent = "Sidebar content";
body.style.padding = "1rem";

const sidebar = await Framework.UI.Category.UI.Contents.Sidebar.load({
  prop_sidebarDirection: "left_to_right",
  prop_sidebarWidth: 240,
  prop_sidebarIsOpen: true,
  prop_sidebarContent: body,
  prop_sidebarDuration: 300
}, {
  TOGGLE: (_event, _dataArgs, args) => console.log("Sidebar state", args?.IS_OPEN, args?.DIRECTION)
});

document.querySelector<HTMLElement>("#app")!.append(sidebar.getElement());
```

## رویدادها و Propها

`TOGGLE` با کلیک روی دکمهٔ sidebar اجرا می‌شود. `componentArgs` شامل `IS_OPEN` و `DIRECTION` است.

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_sidebarContent` | محتوای قابل‌رندر | `""` | محتوای داخل sidebar. |
| `prop_sidebarDirection` | `"right_to_left" \| "left_to_right" \| "top_to_bottom" \| "bottom_to_top"` | `"left_to_right"` | جهت ورود sidebar. |
| `prop_sidebarIsOpen` | `boolean` | `true` | وضعیت اولیه. |
| `prop_sidebarWidth` | `number`، اندازهٔ CSS یا `null` | `120` | اندازهٔ sidebar در محور حرکت. |
| `prop_sidebarDuration` | `number` | `500` | زمان انیمیشن برحسب میلی‌ثانیه. |
| `prop_delayOpen`, `prop_delayClose` | `number` | `150`, `150` | تأخیر پیش از بازشدن یا بسته‌شدن. |
| `prop_sidebarPositionStart`, `prop_sidebarPositionEnd` | `string \| number \| null` | `null` | فاصله از لبه‌های صفحه. |
| `prop_sidebarMargin` | `string \| null` | `null` | فاصلهٔ بیرونی. |
| `prop_sidebarBorderRadius` | اندازه/عدد/`null` | `null` | گردی گوشه‌ها. |
| `prop_blurHas`, `prop_blurBackground` | `boolean`, `string \| null` | `true`, رنگ shadow | نمایش و رنگ لایهٔ پشت sidebar. |
| `prop_sidebarBackground`, `prop_sidebarOpacity` | رنگ، `number \| null` | رنگ primary، مقدار پیش‌فرض سیستم | پس‌زمینه و شفافیت sidebar. |
| `prop_sidebarBtnOpenHas`, `prop_sidebarBtnOpenAtStart`, `prop_sidebarBtnOpenSize`, `prop_sidebarBtnColor` | boolean، boolean، عدد، رنگ | `true`, مقدار پیش‌فرض سیستم، `null`, `null` | نمایش و ظاهر دکمهٔ باز/بسته. |

## مثال‌های ثبت‌شده

### Default (`sidebar_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const content = document.createElement("div");
content.textContent = "Sidebar Content";
content.style.padding = "16px";
content.style.color = "white";
const sidebar = await Framework.UI.Category.UI.Contents.Sidebar.load({
  prop_sidebarDirection: "left_to_right",
  prop_sidebarWidth: 200,
  prop_sidebarIsOpen: true,
  prop_sidebarContent: content,
  prop_structureStyles: {position: "relative", width: "100%", height: "300px", overflow: "hidden"}
});
document.querySelector<HTMLElement>("#app")!.append(sidebar.getElement());
```

## منابع

- [Lazy framework](../../../README.md#lazy-loading) · [Component discovery](../../../../mcp/component-discovery.md)
