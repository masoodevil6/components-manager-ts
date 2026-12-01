# Card View Info (`componentCardViewInfo`)

کارت اطلاعاتی با عنوان و محتوا نمایش می‌دهد و برخلاف نوع clickable رویداد کلیک عمومی ندارد.

## خلاصهٔ مصرف‌کننده

`component_card_view_info` · slug: `card-view-info` · نسخهٔ `v1.0.0` · مسیر: `Framework.UI.Category.UI.Contents.CardViewInfo` · **Content Components → Cards** (`contents → cards`).

```json
{"componentId":"component_card_view_info","name":"componentCardViewInfo","version":"v1.0.0","slug":"card-view-info","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Contents.CardViewInfo","loadMethod":"load","methods":[]}
```

## دسته‌بندی

**Content Components → Cards**
شناسه‌ها: `contents → cards`.

## Propها

| Prop | نوع | پیش‌فرض |
|---|---|---:|
| `prop_title` | `string` | `""` |
| `prop_content` | `string \| HTMLElement` | `""` |

## مثال ثبت‌شده: Default (`card_view_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createCard = await Framework.UI.Category.UI.Contents.CardViewInfo.load();
const card = createCard({classList: ["col-12", "col-md-6"], prop_title: "Card title", prop_content: "A simple card with a title and body content."});
document.querySelector<HTMLElement>("#app")!.append(card.getElement());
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
