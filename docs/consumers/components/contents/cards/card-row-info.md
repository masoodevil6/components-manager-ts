# Card Row Info (`componentCardRowInfo`)

کارت اطلاعات را به شکل ردیف‌های عنوان/محتوا می‌سازد و می‌تواند منوی گزینه‌ها را روی کارت نمایش دهد.

## خلاصهٔ مصرف‌کننده

`component_card_row_info` · slug: `card-row-info` · نسخهٔ `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Contents.CardRowInfo` · دسته‌بندی: **Content Components → Cards** (`contents → cards`).

```json
{"componentId":"component_card_row_info","name":"componentCardRowInfo","version":"v1.0.0","slug":"card-row-info","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Contents.CardRowInfo","loadMethod":"load","methods":["SELECT_OPTION"]}
```

## دسته‌بندی

**Content Components → Cards**
شناسه‌ها: `contents → cards`.

## Propها و رویداد

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_rows` | `{id; title?; icon?; iconColor?; iconSize?; content?}[]` | `[]` | ردیف‌های کارت. |
| `prop_titleWidth` | `string` | `"120px"` | عرض ستون عنوان. |
| `prop_options` | `MenuMoreEntry[]` | `[]` | گزینه‌های منو. |
| `prop_optionsOpacity` | `number` | `45` | opacity اولیهٔ منو. |
| `prop_menuBackgroundColor` | `string` | رنگ primary grade 1 | پس‌زمینهٔ منو. |
| `prop_borderClass` | `string[]` | `border rounded shadow-sm` | کلاس قاب کارت. |

`SELECT_OPTION` گزینهٔ انتخاب‌شده را در `dataArgs.ITEM` می‌دهد. آیکون‌های row و menu را با lazy icon API بارگذاری کنید.

## مثال‌های ثبت‌شده

### Default (`card_row_info_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const [createCard, file, email, account] = await Promise.all([
  Framework.UI.Category.UI.Contents.CardRowInfo.load(), Framework.Icons.FileApplication.load(),
  Framework.Icons.UserEmail1.load(), Framework.Icons.UserAccount.load()
]);
const card = createCard({classList: ["col-12", "col-md-6"], prop_rows: [
  {id: "summary", title: "Summary", icon: file, content: "A simple content card without an action menu."},
  {id: "email", title: "Email", icon: email, content: "hello@example.com"},
  {id: "profile", title: "Profile", icon: account, content: "Profile details are ready to review."}
]});
document.querySelector<HTMLElement>("#app")!.append(card.getElement());
```

### Custom content (`card_row_info_custom_content`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const [createCard, email, account] = await Promise.all([Framework.UI.Category.UI.Contents.CardRowInfo.load(), Framework.Icons.UserEmail1.load(), Framework.Icons.UserAccount.load()]);
const card = createCard({classList: ["col-12", "col-md-6"], prop_rows: [
  {id: "email", title: "Email", icon: email, content: "hello@example.com"},
  {id: "profile", title: "Profile", icon: account, content: "Profile details are ready to review."}
]});
document.querySelector<HTMLElement>("#app")!.append(card.getElement());
```

### With options (`card_row_info_with_options`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const [createCard, note, email, account, edit, copy] = await Promise.all([
  Framework.UI.Category.UI.Contents.CardRowInfo.load(), Framework.Icons.SymbolExclumationSquare.load(),
  Framework.Icons.UserEmail1.load(), Framework.Icons.UserAccount.load(),
  Framework.Icons.FilesEdit.load(), Framework.Icons.FileCopy.load()
]);
const card = createCard({classList: ["col-12", "col-md-6"], prop_rows: [
  {id: "description", title: "Description", icon: note, content: "Options are provided by the menu."},
  {id: "email", title: "Email", icon: email, content: "hello@example.com"},
  {id: "profile", title: "Profile", icon: account, content: "Profile details are ready to review."}
], prop_options: [
  {id: "edit", title: "Edit", icon: edit, action: "edit"},
  {id: "copy", title: "Copy", icon: copy, action: "copy"},
  {id: "more", title: "More", children: [{id: "details", title: "View details", action: "details"}]}
]}, {SELECT_OPTION: (_event, dataArgs) => console.log("Card option", dataArgs.ITEM)});
document.querySelector<HTMLElement>("#app")!.append(card.getElement());
```

## منابع

- [Lazy framework](../../../README.md#lazy-loading) · [Lazy icons](../../../README.md#lazy-loading) · [Component discovery](../../../../mcp/component-discovery.md)
