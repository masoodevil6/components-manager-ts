# Input Color (`componentInputColor`)

انتخاب‌گر رنگ با نمایش مقدار رنگ و سه حالت selector: کامل، انتخاب رنگ، یا انتخاب رنگ به‌همراه متن.

## خلاصهٔ مصرف‌کننده

`component_input_color` · slug: `input-color` · نسخه: `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Fetch.Inputs.V1.InputColor` · **Fetch Components → Inputs → V1** (`fetch → inputs → v1`).

```json
{"componentId":"component_input_color","name":"componentInputColor","version":"v1.0.0","slug":"input-color","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Fetch.Inputs.V1.InputColor","loadMethod":"load","methods":["CHANGE"]}
```

## دسته‌بندی

**Fetch Components → Inputs → V1**
شناسه‌ها: `fetch → inputs → v1`.

## استفاده

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createColor = await Framework.UI.Category.UI.Fetch.Inputs.V1.InputColor.load();
const color = createColor({prop_name: "brandColor", prop_labelTitle: "Brand color", prop_value: "#4f46e5", prop_colorSelector: "color"}, {
  CHANGE: (_event, _dataArgs, args) => console.log("Selected hex:", args?.COLOR)
});
document.querySelector<HTMLElement>("#app")!.append(color.getElement());
```

## Propهای مهم

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_name` | `string \| null` | `null` | نام فیلد. |
| `prop_value` | `string \| null` | `null` | رنگ اولیه به شکل رشته، مانند hex. |
| `prop_colorSelector` | `"full" \| "color" \| "color_text"` | `"full"` | امکانات انتخاب‌گر. |
| `prop_colorSelected` | `string \| null` | `null` | رنگ انتخاب‌شده در بخش chooser. |
| `prop_showTitleFront` | `boolean` | `true` | نمایش عنوان/مقدار در جلوی انتخاب‌گر. |
| `prop_isDisable` | `boolean` | `false` | غیرفعال‌سازی انتخاب. |
| `prop_optionHeight` / `prop_optionWidth` | `number` | `500` / `400` | اندازهٔ پنجرهٔ انتخاب رنگ. |

## مثال‌های ثبت‌شده

### Default (`input_color_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createColor = await Framework.UI.Category.UI.Fetch.Inputs.V1.InputColor.load();
const color = createColor({prop_labelTitle: "Color", prop_value: "#ff0000", prop_title: "Color", prop_showTitleFront: true}, {
  CHANGE: (_event, _dataArgs, args) => console.log("Color:", args?.COLOR)
});
document.querySelector<HTMLElement>("#app")!.append(color.getElement());
```

### Color only (`input_color_selector_color`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createColor = await Framework.UI.Category.UI.Fetch.Inputs.V1.InputColor.load();
const color = createColor({prop_labelTitle: "Color", prop_value: "#4f46e5", prop_colorSelector: "color"});
document.querySelector<HTMLElement>("#app")!.append(color.getElement());
```

### Color and text (`input_color_selector_color_text`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createColor = await Framework.UI.Category.UI.Fetch.Inputs.V1.InputColor.load();
const color = createColor({prop_labelTitle: "Color", prop_value: "#16a34a", prop_colorSelector: "color_text"});
document.querySelector<HTMLElement>("#app")!.append(color.getElement());
```

## منابع

- [Lazy framework](../../../../README.md#lazy-loading) · [Component discovery](../../../../../mcp/component-discovery.md)
