# Tooltip (`componentTooltip`)

با hover روی آیکون راهنما، توضیح کوتاهی را در بالا یا پایین آن نشان می‌دهد. اگر آیکون سفارشی نیاز دارید، تعریف آن را از lazy icon API در `prop_tooltipIcon` قرار دهید.

## خلاصهٔ مصرف‌کننده

`component_tooltip` · slug: `tooltip` · نسخهٔ `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Basic.Position.Tooltip` · **Basic Components → Position** (`basic → position`). در manifest، مسیر `Framework.UI.Category.UI.Positions.Tooltip` نیز alias ثبت‌شده است.

```json
{"componentId":"component_tooltip","name":"componentTooltip","version":"v1.0.0","slug":"tooltip","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Basic.Position.Tooltip","loadMethod":"load","methods":[]}
```

## دسته‌بندی

**Basic Components → Position**
شناسه‌ها: `basic → position`.

## استفادهٔ پایه

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const tooltip = await Framework.UI.Category.UI.Basic.Position.Tooltip.load({
  prop_tooltipDescription: "This is a description tooltip",
  prop_tooltipDirection: "bottom"
});
document.querySelector<HTMLElement>("#app")!.append(tooltip.getElement());
```

## Propها

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_tooltipIcon` | icon definition یا `null` | آیکون information | آیکون فعال‌کننده. |
| `prop_tooltipIconTitle` | `string` | `""` | عنوان آیکون. |
| `prop_tooltipIconClass`, `prop_tooltipIconStyles` | کلاس و style | `position-relative`, `{}` | ظاهر آیکون. |
| `prop_tooltipIconPosition` | مقدار اندازه | `2.5%` | جایگاه icon در قاب. |
| `prop_tooltipDescription` | `string \| null` | `null` | متن tooltip؛ `null` محتوای توضیحی نمی‌سازد. |
| `prop_tooltipDirection` | `"top" \| "bottom"` | `"top"` | محل نمایش توضیح نسبت به آیکون. |
| `prop_tooltipBackground`, `prop_tooltipColor` | `string \| null` | رنگ secondary | پس‌زمینه و متن tooltip. |

## مثال‌های ثبت‌شده

### Default (`tooltip_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const tooltip = await Framework.UI.Category.UI.Basic.Position.Tooltip.load({
  prop_tooltipDescription: "This is a description tooltip",
  prop_tooltipDirection: "bottom"
});
document.querySelector<HTMLElement>("#app")!.append(tooltip.getElement());
```

## منابع

- [Lazy framework](../../../README.md#lazy-loading) · [Lazy icons](../../../README.md#lazy-loading) · [Component discovery](../../../../mcp/component-discovery.md)
