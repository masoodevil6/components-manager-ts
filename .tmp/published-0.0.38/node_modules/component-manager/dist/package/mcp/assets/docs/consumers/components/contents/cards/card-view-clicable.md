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

## HELPER METHODS

این جدول متدهای اختصاصی‌ای را نشان می‌دهد که مصرف‌کننده مستقیماً روی نمونه فراخوانی می‌کند. متدهای عمومی مشترک مانند `get`, `set`, `getElement`, `getReactiveElement` و `dispose` در اینجا تکرار نمی‌شوند؛ callbackها در بخش EVENTS مستند شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| — | بدون متد کمکی اختصاصی | این کامپوننت متد helper اختصاصی برای فراخوانی مستقیم ندارد. | — | — |

## EVENTS

callbackها با امضای `(event, dataArgs, componentArgs)` اجرا می‌شوند. `dataArgs` دادهٔ رخداد و `componentArgs` مقادیر propهایی است که در تنظیم callback تعریف شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| `CLICK` | کلیک | پس از کلیک کاربر روی عنصر تعاملی کامپوننت فراخوانی می‌شود. | `componentArgs.TITLE (عنوان)` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |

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

- سند همین component: `component-manager://consumer-docs/consumer.components.contents.cards.card-view-clicable`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentCardViewClicable/props` |
| `methods` | `component-manager://source/components/componentCardViewClicable/methods` |
| `schemas` | `component-manager://source/components/componentCardViewClicable/schemas` |
| `main` | `component-manager://source/components/componentCardViewClicable/main` |
| `definition` | `component-manager://source/components/componentCardViewClicable/definition` |
