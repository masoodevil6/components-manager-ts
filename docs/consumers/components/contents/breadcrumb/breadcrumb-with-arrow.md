# Breadcrumb With Arrow (`componentBreadcrumbWithArrow`)

مراحل را به‌شکل نوار پیکانی پیوسته نمایش می‌دهد و امکان انتخاب مرحله را می‌دهد. اندازه و فاصلهٔ پیکان‌ها قابل تنظیم است.

## خلاصهٔ مصرف‌کننده

`component_breadcrumb_with_arrow` · slug: `breadcrumb-with-arrow` · نسخه: `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Contents.Breadcrumb.BreadcrumbWithArrow`  
دسته‌بندی: **Content Components → Breadcrumb** (`contents → breadcrumb`). مسیر alias قدیمی `Framework.UI.Category.UI.Breadcrumb.BreadcrumbWithArrow` نیز وجود دارد.

```json
{"componentId":"component_breadcrumb_with_arrow","name":"componentBreadcrumbWithArrow","version":"v1.0.0","slug":"breadcrumb-with-arrow","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Contents.Breadcrumb.BreadcrumbWithArrow","loadMethod":"load","methods":["SELECT_BREADCRUMB"]}
```

## دسته‌بندی

**Content Components → Breadcrumb**
شناسه‌ها: `contents → breadcrumb`.

## Propها و رویداد

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_breadcrumbs` | `{title: string; ...}[]` | `[]` | مراحل پیکانی. |
| `prop_stepSelected` | `number` | `1` | مرحلهٔ فعال. |
| `prop_side` | `number` | `20` | عمق لبهٔ پیکان. |
| `prop_length` | `number` | `120` | طول پایهٔ هر بخش. |
| `prop_gap` | `number` | `6` | فاصلهٔ بین مراحل. |
| `prop_height` | `number` | `25` | ارتفاع نوار. |
| `prop_marginMinPerent` | `number` | `10` | حداقل حاشیهٔ responsive به درصد. |

`SELECT_BREADCRUMB` آیتم کلیک‌شده را در `dataArgs.ITEM` برمی‌گرداند.

## مثال‌های ثبت‌شده

### Default (`breadcrumb_with_arrow_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createBreadcrumb = await Framework.UI.Category.UI.Contents.Breadcrumb.BreadcrumbWithArrow.load();
const breadcrumb = createBreadcrumb({prop_stepSelected: 1, prop_breadcrumbs: [{title: "Account"}, {title: "Profile"}, {title: "Review"}, {title: "Complete"}]}, {
  SELECT_BREADCRUMB: (_event, dataArgs) => console.log("step selected", dataArgs.ITEM)
});
document.querySelector<HTMLElement>("#app")!.append(breadcrumb.getElement());
```

### Responsive (`breadcrumb_with_arrow_responsive`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createBreadcrumb = await Framework.UI.Category.UI.Contents.Breadcrumb.BreadcrumbWithArrow.load();
const breadcrumb = createBreadcrumb({prop_stepSelected: 2, prop_breadcrumbs: [{title: "Home"}, {title: "Products"}, {title: "Details"}, {title: "Payment"}]});
document.querySelector<HTMLElement>("#app")!.append(breadcrumb.getElement());
```

## منابع

- [Lazy framework](../../../README.md#lazy-loading) · [Component discovery](../../../../mcp/component-discovery.md)
