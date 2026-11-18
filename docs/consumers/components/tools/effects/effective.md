# Effective (`componentEffective`)

قاب محتوایی را با نمایش/پنهان‌سازی انیمیشنی کنترل می‌کند. حالت نمایش و پنهان‌سازی و مدت هر کدام را جداگانه تنظیم کنید. تنظیم‌های ظاهری قاب از `componentBorder` به ارث می‌رسند.

## خلاصهٔ مصرف‌کننده

`component_effective` · slug: `effective` · نسخهٔ `v1.0.0`  
مسیر اصلی: `Framework.UI.Category.UI.Tools.Effects.Effective` · **Tools Components → Effects** (`tools → effects`). مسیر `Framework.UI.Category.UI.Effects.Effective` نیز alias است.

```json
{"componentId":"component_effective","name":"componentEffective","version":"v1.0.0","slug":"effective","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Tools.Effects.Effective","loadMethod":"load","methods":[]}
```

## دسته‌بندی

**Tools Components → Effects**
شناسه‌ها: `tools → effects`.

## استفادهٔ پایه

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const createEffective = await Framework.UI.Category.UI.Tools.Effects.Effective.load();
const panel = createEffective({
  prop_content: "This panel fades in and out.",
  prop_isVisible: true,
  prop_showMode: "fade",
  prop_hideMode: "fade",
  prop_borderClass: ["shadow-sm", "position-relative", "p-3"]
});
document.querySelector<HTMLElement>("#app")!.append(panel.getElement());
```

## Props

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_isVisible` | `boolean` | `true` | وضعیت قابل‌مشاهدهٔ محتوا؛ با `set("prop_isVisible", value)` تغییرش دهید. |
| `prop_showMode` / `prop_hideMode` | `"none" \| "fade" \| "slide" \| "scale"` | `"fade"` / `"fade"` | نوع transition برای ظاهر و پنهان‌شدن. |
| `prop_showDuration` / `prop_hideDuration` | `number` | `200` / `200` | مدت هر transition بر حسب میلی‌ثانیه. |
| `prop_easing` | `string` | `"ease"` | تابع easing CSS. |
| `prop_collapseSpaceWhenHidden` | `boolean` | `true` | حذف فضای قاب وقتی محتوا پنهان است. |
| `prop_content` و `prop_border*` | مطابق `componentBorder` | مقادیر پیش‌فرض Border | متن/عنصر داخلی و ظاهر قاب. فهرست و معنا در [مستند Border](../../contents/border/border.md) است. |

## مثال‌های ثبت‌شده

### Default (`effective_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const createEffective = await Framework.UI.Category.UI.Tools.Effects.Effective.load();
const panel = createEffective({
  prop_content: "A bordered panel with a fade transition.",
  prop_borderClass: ["shadow-sm", "position-relative", "p-3"],
  prop_borderColor: "var(--primaryColor1)",
  prop_contentBackgroundColor: "var(--shanColor1)"
});
document.querySelector<HTMLElement>("#app")!.append(panel.getElement());
```

### Separate show/hide modes (`effective_separate_show_hide_modes`)

این مثال هنگام ظاهرشدن scale و هنگام پنهان‌شدن slide اجرا می‌کند.

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const [createEffective, createButton] = await Promise.all([
  Framework.UI.Category.UI.Tools.Effects.Effective.load(),
  Framework.UI.Category.UI.Simples.Button.load()
]);
const panel = createEffective({
  prop_isVisible: true,
  prop_showMode: "scale",
  prop_hideMode: "slide",
  prop_showDuration: 280,
  prop_hideDuration: 220,
  prop_content: "The parent controls this panel's visibility and border appearance.",
  prop_borderClass: ["shadow-sm", "position-relative", "p-3"],
  prop_borderColor: "var(--secondaryColor1)",
  prop_contentBackgroundColor: "var(--shanColor1)",
  prop_width: "100%"
});
const toggle = createButton({prop_btnTitle: "Toggle visibility", prop_btnClass: ["mb-2"]}, {
  CLICK: () => panel.set("prop_isVisible", !panel.get("prop_isVisible"))
});
const host = document.createElement("div");
host.append(toggle.getElement(), panel.getElement());
document.querySelector<HTMLElement>("#app")!.append(host);
```

## منابع

- [راهنمای lazy framework](../../../README.md#lazy-loading) · [Component discovery برای MCP](../../../../mcp/component-discovery.md)
