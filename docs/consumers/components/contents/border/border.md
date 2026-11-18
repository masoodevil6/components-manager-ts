# Border (`componentBorder`)

یک قاب قابل‌تنظیم برای متن یا محتوای دیگری می‌سازد. قاب می‌تواند حالت dashed و یک فلش در یکی از چهار جهت داشته باشد.

## خلاصهٔ مصرف‌کننده

`component_border` · slug: `border` · نسخهٔ `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Contents.Border` · **Content Components** (`contents`).

```json
{"componentId":"component_border","name":"componentBorder","version":"v1.0.0","slug":"border","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Contents.Border","loadMethod":"load","methods":["CLICK_BORDER","MOUSE_UP_BORDER","MOUSE_DOWN_BORDER","MOUSE_MOVE_BORDER"]}
```

## دسته‌بندی

**Content Components**
شناسه‌ها: `contents`.

## استفادهٔ پایه

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const border = await Framework.UI.Category.UI.Contents.Border.load({
  prop_content: "A bordered content area",
  prop_borderType: "solid",
  prop_width: "100%"
}, {
  CLICK_BORDER: (_event, _dataArgs, componentArgs) => console.log("Border clicked", componentArgs?.CONTENT)
});

document.querySelector<HTMLElement>("#app")!.append(border.getElement());
```

## رویدادها و Propها

| رویداد | زمان اجرا و اطلاعات |
|---|---|
| `CLICK_BORDER` | کلیک روی قاب؛ `componentArgs` شامل `CONTENT` و `BORDER_TYPE` است. |
| `MOUSE_UP_BORDER`, `MOUSE_DOWN_BORDER`, `MOUSE_MOVE_BORDER` | رویدادهای ماوس روی قاب؛ `componentArgs.CONTENT` محتوای فعلی است. |

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_content` | محتوا | `""` | متن یا عنصر داخل قاب. |
| `prop_contentSize` | اندازهٔ استاندارد | `M` | اندازهٔ متن. |
| `prop_borderType` | `"solid" \| "dashed"` | `"solid"` | نوع خط قاب. |
| `prop_borderArrowType` | `"top" \| "right" \| "bottom" \| "left" \| null` | `null` | افزودن فلش در جهت انتخاب‌شده. |
| `prop_borderArrowWidth`, `prop_borderArrowPosition` | `number`, `string \| null` | `10`, `50%` | اندازه و جایگاه فلش. |
| `prop_width`, `prop_minWidth` | `string \| null` | `null` | عرض و حداقل عرض. |
| `prop_borderClass`, `prop_borderStyles` | کلاس و style | `shadow-sm position-relative px-2`, `display: flow-root` | تنظیم قاب. |
| `prop_borderColor`, `prop_borderColor_hover` | `string \| null` | رنگ primary، `null` | رنگ خط و رنگ hover. |
| `prop_contentColor`, `prop_contentColor_hover`, `prop_contentBackgroundColor`, `prop_contentBackgroundColor_hover` | `string \| null` | رنگ متن خالی، پس‌زمینهٔ Shan grade 1 | رنگ محتوا و hover. |
| `prop_borderOpacity` | `number \| null` | `100` | شفافیت قاب. |
| `prop_borderTopHas`, `prop_borderRightHas`, `prop_borderBottomHas`, `prop_borderLeftHas` | `boolean` | `true` | نمایش هر ضلع قاب. |
| `prop_borderTopLeftRadiusHas`, `prop_borderTopRightRadiusHas`, `prop_borderBottomLeftRadiusHas`, `prop_borderBottomRightRadiusHas` | `boolean` | `true` | نمایش شعاع هر گوشه. |

## مثال‌های ثبت‌شده

### Default (`border_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const border = await Framework.UI.Category.UI.Contents.Border.load({
  prop_content: "Border Content",
  prop_borderType: "solid",
  prop_contentBackgroundColor_hover: "var(--primaryColor4)"
});
document.querySelector<HTMLElement>("#app")!.append(border.getElement());
```

### Arrow (`border_arrow`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const border = await Framework.UI.Category.UI.Contents.Border.load({
  prop_content: "Arrow Border",
  prop_borderArrowType: "top",
  prop_borderArrowWidth: 10,
  prop_borderType: "solid"
});
document.querySelector<HTMLElement>("#app")!.append(border.getElement());
```

## منابع

- [Lazy framework](../../../README.md#lazy-loading) · [Component discovery](../../../../mcp/component-discovery.md)
