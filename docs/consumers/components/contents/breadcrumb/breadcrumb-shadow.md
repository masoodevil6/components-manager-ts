# Breadcrumb Shadow (`componentBreadcrumbShadow`)

سرصفحهٔ صفحه را با عنوان، مسیر navigation و دکمهٔ برگشت نمایش می‌دهد. مسیر navigation و divider برای نمایش مسیر جاری قابل تنظیم‌اند.

## خلاصهٔ مصرف‌کننده

`component_breadcrumb_shadow` · slug: `breadcrumb-shadow` · نسخه: `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Contents.Breadcrumb.BreadcrumbShadow`  
دسته‌بندی: **Content Components → Breadcrumb** (`contents → breadcrumb`). alias فعلی دیگر زیر `Framework.UI.Category.UI.Breadcrumb.BreadcrumbShadow` قرار دارد.

```json
{"componentId":"component_breadcrumb_shadow","name":"componentBreadcrumbShadow","version":"v1.0.0","slug":"breadcrumb-shadow","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Contents.Breadcrumb.BreadcrumbShadow","loadMethod":"load","methods":["SELECT_ITEM"]}
```

## دسته‌بندی

**Content Components → Breadcrumb**
شناسه‌ها: `contents → breadcrumb`.

## Propهای اصلی

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_pageTitle` | `string` | `""` | عنوان صفحه. |
| `prop_pageNav` | `{name: string; title: string}[]` | `[]` | لینک‌ها/آیتم‌های navigation. |
| `prop_hasBtnBack` | `boolean` | `true` | نمایش دکمهٔ برگشت. |
| `prop_hasDivider` | `boolean` | `true` | نمایش جداکنندهٔ عنوان و مسیر. |
| `prop_widthTitle` | `string` | `"60%"` | عرض بخش عنوان. |
| `prop_hideNavigationBelow` | `number` | `768` | breakpoint پنهان‌کردن navigation بر حسب px. |
| `prop_size` | `UtilConst.Sizes \| null` | `null` | اندازهٔ مبتنی بر config سیستم. |

`SELECT_ITEM` آیتم انتخاب‌شده را در `dataArgs.NAME` و `dataArgs.ITEM` گزارش می‌کند.

## مثال‌های ثبت‌شده

### Default (`breadcrumb_shadow_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createHeader = await Framework.UI.Category.UI.Contents.Breadcrumb.BreadcrumbShadow.load();
const header = createHeader({prop_pageTitle: "Page Title Sample"});
document.querySelector<HTMLElement>("#app")!.append(header.getElement());
```

### Navigation (`breadcrumb_shadow_navigation`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createHeader = await Framework.UI.Category.UI.Contents.Breadcrumb.BreadcrumbShadow.load();
const header = createHeader({prop_pageTitle: "Page Title Sample", prop_pageNav: [{name: "b", title: "b1"}, {name: "a", title: "a1"}], prop_hasDivider: true}, {
  SELECT_ITEM: (_event, dataArgs) => console.log("navigation selected", dataArgs.NAME, dataArgs.ITEM)
});
document.querySelector<HTMLElement>("#app")!.append(header.getElement());
```

### Without back button (`breadcrumb_shadow_without_back_button`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createHeader = await Framework.UI.Category.UI.Contents.Breadcrumb.BreadcrumbShadow.load();
const header = createHeader({prop_pageTitle: "Page Title Sample", prop_pageNav: [{name: "b", title: "b1"}, {name: "a", title: "a1"}], prop_hasBtnBack: false});
document.querySelector<HTMLElement>("#app")!.append(header.getElement());
```

## منابع

- [Lazy framework](../../../README.md#lazy-loading) · [Component discovery](../../../../mcp/component-discovery.md)
