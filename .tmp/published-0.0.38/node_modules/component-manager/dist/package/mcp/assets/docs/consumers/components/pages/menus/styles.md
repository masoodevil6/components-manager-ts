# Styles (`componentStyles`)

یک ویرایشگر برای مجموعه‌ای از styleهای استاندارد می‌سازد. با `prop_styleGroups` مشخص می‌کنید کدام propertyها قابل تنظیم باشند و مقدار اولیه را در `prop_value` می‌دهید.

## خلاصهٔ مصرف‌کننده

`component_styles` · slug: `styles` · نسخهٔ `v1.0.0`  
مسیر مورد استفاده در این گروه: `Framework.UI.Category.UI.Pages.Menus.Styles` · **Pages Components → Menus** (`pages → menus`). مسیرهای `Basic.Styles` و `UI.Menus.Styles` نیز alias هستند.

```json
{"componentId":"component_styles","name":"componentStyles","version":"v1.0.0","slug":"styles","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Pages.Menus.Styles","loadMethod":"load","methods":[]}
```

## دسته‌بندی

**Pages Components → Menus**
شناسه‌ها: `pages → menus`.

## استفادهٔ پایه

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const createStyles = await Framework.UI.Category.UI.Pages.Menus.Styles.load();
const editor = createStyles({
  prop_styleGroups: ["margin-top", "padding-left", "width", "text-align", "color"],
  prop_value: {
    "margin-top": "1rem",
    "padding-left": "0.5rem",
    width: "100%",
    "text-align": "start",
    color: "#222222"
  }
});
document.querySelector<HTMLElement>("#app")!.append(editor.getElement());
```

`prop_styleGroups` نام propertyهای CSS استاندارد را می‌گیرد؛ کامپوننت آن‌ها را در گروه‌های Margin، Border، Padding، Element size، Border radius، Colors و Text نمایش می‌دهد. کلیدهای `prop_value` همان نام propertyها هستند.

Propertyهای شناخته‌شده:

- Margin و Padding: `*-top`, `*-right`, `*-bottom`, `*-left`.
- Border: `border-*-width`, `border-*-color`, `border-*-style` برای چهار جهت.
- Border radius: `border-top-left-radius`, `border-top-right-radius`, `border-bottom-right-radius`, `border-bottom-left-radius`.
- Element size: `height`, `width`.
- Colors: `background-color`, `color`.
- Text: `font-size`, `line-height`, `text-align`, `font-weight`, `text-decoration`, `text-transform`.

## HELPER METHODS

این جدول متدهای اختصاصی‌ای را نشان می‌دهد که مصرف‌کننده مستقیماً روی نمونه فراخوانی می‌کند. متدهای عمومی مشترک مانند `get`, `set`, `getElement`, `getReactiveElement` و `dispose` در اینجا تکرار نمی‌شوند؛ callbackها در بخش EVENTS مستند شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| — | بدون متد کمکی اختصاصی | این کامپوننت متد helper اختصاصی برای فراخوانی مستقیم ندارد. | — | — |

## EVENTS

callbackها با امضای `(event, dataArgs, componentArgs)` اجرا می‌شوند. `dataArgs` دادهٔ رخداد و `componentArgs` مقادیر propهایی است که در تنظیم callback تعریف شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| — | بدون رویداد عمومی | این کامپوننت callback عمومی در API مصرف‌کننده ثبت نمی‌کند. | — | — |

## Props

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_styleGroups` | `string[]` | `[]` | propertyهای استانداردی که editor نشان می‌دهد. |
| `prop_value` | `Record<string, string \| number \| null \| undefined>` | `{}` | مقدار اولیهٔ propertyها. |

## مثال ثبت‌شده

### Default (`component_styles_default`)

این مثال همهٔ گروه‌های پشتیبانی‌شده را با مقادیر اولیه فعال می‌کند.

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const createStyles = await Framework.UI.Category.UI.Pages.Menus.Styles.load();
const editor = createStyles({
  prop_styleGroups: [
    "margin-top", "margin-right", "margin-bottom", "margin-left",
    "padding-top", "padding-right", "padding-bottom", "padding-left",
    "border-top-left-radius", "border-top-right-radius", "border-bottom-right-radius", "border-bottom-left-radius",
    "height", "width", "font-size", "line-height", "text-align", "font-weight", "text-decoration", "text-transform",
    "background-color", "color",
    "border-top-width", "border-right-width", "border-bottom-width", "border-left-width",
    "border-top-color", "border-right-color", "border-bottom-color", "border-left-color",
    "border-top-style", "border-right-style", "border-bottom-style", "border-left-style"
  ],
  prop_value: {
    "margin-top": "0.5rem", "margin-right": "1rem", "margin-bottom": "1.5rem", "margin-left": "2rem",
    "padding-top": "0.25rem", "padding-right": "0.5rem", "padding-bottom": "1rem", "padding-left": "1.5rem",
    "border-top-left-radius": "0.25rem", "border-top-right-radius": "0.5rem",
    "border-bottom-right-radius": "1rem", "border-bottom-left-radius": "1.5rem",
    height: "2rem", width: "100%",
    "font-size": "1.5rem", "line-height": "1.25", "text-align": "center",
    "font-weight": "600", "text-decoration": "underline", "text-transform": "none",
    "background-color": "#f8f9fa", color: "#212529",
    "border-top-width": "1px", "border-right-width": "2px", "border-bottom-width": "3px", "border-left-width": "4px",
    "border-top-color": "#dc3545", "border-right-color": "#198754", "border-bottom-color": "#0d6efd", "border-left-color": "#ffc107",
    "border-top-style": "dashed", "border-right-style": "dotted", "border-bottom-style": "double", "border-left-style": "solid"
  }
});
document.querySelector<HTMLElement>("#app")!.append(editor.getElement());
```

## نکتهٔ runtime

این component method callback مجزایی برای تغییر style تعریف نکرده است. برای همگام‌سازی تغییرات با مدل برنامه، به قرارداد عمومی `prop_value` در نسخهٔ بستهٔ مورد استفاده تکیه کنید؛ به internals یا importهای `src/...` وابسته نشوید.

## منابع

- [راهنمای lazy framework](../../../README.md#lazy-loading) · [Component discovery برای MCP](../../../../mcp/component-discovery.md)

## Propهای تکمیلی

این جدول propهای مصرف‌کننده‌ای را فهرست می‌کند که در توضیحات و مثال‌های قبلی این راهنما نیامده‌اند.

| Prop | عنوان | نوع | توضیح |
|---|---|---|---|
| `selector` | سلکتور | string \| null | سلکتور عنصر هدف برای جای‌گذاری کامپوننت |
| `append` | افزودن به عنصر هدف | boolean | اگر فعال باشد، کامپوننت به عنصر هدف اضافه می‌شود؛ در غیر این صورت محتوای عنصر هدف را جایگزین می‌کند. |
| `classList` | کلاس‌های کامپوننت | string[] | فهرست کلاس‌های CSS اعمال‌شده روی عنصر اصلی کامپوننت. |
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

- سند همین component: `component-manager://consumer-docs/consumer.components.pages.menus.styles`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentStyles/props` |
| `schemas` | `component-manager://source/components/componentStyles/schemas` |
| `main` | `component-manager://source/components/componentStyles/main` |
| `definition` | `component-manager://source/components/componentStyles/definition` |
