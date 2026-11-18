# Card View Clicable (`componentCardViewClicable`)

کارت عنوان/محتوا می‌سازد که کل آن قابل کلیک است.

## خلاصهٔ مصرف‌کننده

`component_card_view_clicable` · slug: `card-view-clicable` · نسخهٔ `v1.0.0` · مسیر: `Framework.UI.Category.UI.Contents.CardViewClicable` · **Content Components → Cards** (`contents → cards`).

```json
{"componentId":"component_card_view_clicable","name":"componentCardViewClicable","version":"v1.0.0","slug":"card-view-clicable","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Contents.CardViewClicable","loadMethod":"load","methods":["CLICK"]}
```

## دسته‌بندی

**Content Components → Cards**
شناسه‌ها: `contents → cards`.

## Propها و رویداد

`prop_title` و `prop_content` هر دو رشته و پیش‌فرضشان خالی است؛ `prop_imageSrc` رشتهٔ آدرس تصویر و پیش‌فرضش `""` است. callback `CLICK` هنگام کلیک روی کارت اجرا می‌شود.

## مثال ثبت‌شده: Default (`card_view_clicable_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createCard = await Framework.UI.Category.UI.Contents.CardViewClicable.load();
const card = createCard({classList: ["col-12", "col-md-6"], prop_title: "Card title", prop_content: "A simple card with a title and body content."}, {
  CLICK: () => console.log("Card clicked")
});
document.querySelector<HTMLElement>("#app")!.append(card.getElement());
```

## منابع

- [Lazy framework](../../../README.md#lazy-loading) · [Component discovery](../../../../mcp/component-discovery.md)
