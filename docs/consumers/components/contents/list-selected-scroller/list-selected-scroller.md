# List Selected Scroller (`componentListSelectedScroller`)

لیستی از آیتم‌های انتخاب‌شده را در نوار قابل‌اسکرول نشان می‌دهد. با بستن آیتم، `DELETE_ITEM` اجرا می‌شود تا برنامه بتواند انتخاب را از state خودش نیز حذف کند.

## خلاصهٔ مصرف‌کننده

`component_list_selected_scroller` · slug: `list-selected-scroller` · نسخهٔ `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Contents.ListSelectedScroller` · **Content Components** (`contents`).

```json
{"componentId":"component_list_selected_scroller","name":"componentListSelectedScroller","version":"v1.0.0","slug":"list-selected-scroller","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Contents.ListSelectedScroller","loadMethod":"load","methods":["DELETE_ITEM"]}
```

## دسته‌بندی

**Content Components**
شناسه‌ها: `contents`.

## استفادهٔ پایه

`prop_list` جزئیات آیتم‌ها را دارد و `prop_value` شناسه‌های انتخاب‌شده را نگه می‌دارد. اگر کاربر اجازهٔ حذف ندارد، `canDelete: false` روی آن آیتم بگذارید.

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const selected = await Framework.UI.Category.UI.Contents.ListSelectedScroller.load({
  prop_name: "recipients",
  prop_list: [
    {id: "user-1", title: "Ava", canDelete: true},
    {id: "user-2", title: "Noah", canDelete: true},
    {id: "user-3", title: "Mia", canDelete: false}
  ],
  prop_value: ["user-1", "user-2", "user-3"],
  prop_listType: "active"
}, {
  DELETE_ITEM: (_event, dataArgs) => {
    console.log("Remove selected id", dataArgs?.ID);
  }
});

document.querySelector<HTMLElement>("#app")!.append(selected.getElement());
```

## رویدادها و Propها

`DELETE_ITEM` هنگام حذف یک آیتم قابل‌حذف اجرا می‌شود. `dataArgs.ID` شناسهٔ همان آیتم است و `componentArgs.LIST` و `componentArgs.VALUE` مقادیر فعلی لیست و انتخاب را در callback می‌دهند.

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_name` | `string` | `""` | نام فیلد انتخاب. |
| `prop_list` | `{id: string \| number; title?: string \| null; canDelete?: boolean}[]` | `[]` | فهرست برچسب‌ها. |
| `prop_value` | مقدار انتخاب | `[]` | شناسه‌های انتخاب‌شده. |
| `prop_listType` | `"active" \| "freeze"` | `"active"` | نوع نمایش لیست. |
| `prop_listMaxShow` | `number \| null` | `null` | محدودکردن تعداد آیتم‌های قابل‌نمایش. |
| `prop_listFreezeSeparator` | `string` | `"/"` | جداکنندهٔ نمایش آیتم‌های freeze. |
| `prop_borderBackgroundColor`, `prop_borderColor`, `prop_borderWidth`, `prop_borderRadius` | رنگ، رنگ، اندازه/عدد، اندازه/عدد | رنگ‌های theme، `S`, `M` | قاب بیرونی. |
| `prop_listBorderBackgroundColor`, `prop_listBorderColor`, `prop_listBorderWidth`, `prop_listBorderRadius` | رنگ، رنگ، اندازه/عدد، اندازه/عدد | رنگ‌های theme، `XS`, `S` | قاب آیتم‌ها. |
| `prop_borderClass`, `prop_borderStyles`, `prop_listBorderClass`, `prop_listBorderStyles` | کلاس و style | کلاس‌ها/استایل‌های پیش‌فرض | تنظیم قاب بیرونی و هر آیتم. |
| `prop_listTitleColor`, `prop_listTitleClass`, `prop_listTitleStyles` | رنگ، کلاس، style | رنگ primary، خالی، خالی | ظاهر عنوان هر آیتم. |
| `prop_listIconCloseClass`, `prop_listIconCloseStyles` | کلاس و style | خالی | ظاهر آیکون حذف. |
| `prop_borderTopLeftRadiusHas`, `prop_borderTopRightRadiusHas`, `prop_borderBottomLeftRadiusHas`, `prop_borderBottomRightRadiusHas` | `boolean` | `true` | کنترل جداگانهٔ گوشه‌های قاب بیرونی. |

## مثال‌های ثبت‌شده

### Default (`list_selected_scroller_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const selected = await Framework.UI.Category.UI.Contents.ListSelectedScroller.load({
  prop_list: Array.from({length: 12}, (_, index) => ({id: index + 1, title: `Item ${index + 1}`})),
  prop_value: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
  prop_listType: "active"
}, {
  DELETE_ITEM: (_event, dataArgs) => console.log("[ListSelectedScrollerExample] delete item", dataArgs)
});
document.querySelector<HTMLElement>("#app")!.append(selected.getElement());
```

## منابع

- [Lazy framework](../../../README.md#lazy-loading) · [Component discovery](../../../../mcp/component-discovery.md)
