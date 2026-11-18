# Expand tree node (`TreeNodeExpand`)

از آیکون `TreeNodeExpand` برای نمایش مفهوم **Expand tree node** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Plus in a square for opening a tree node

**دسته‌بندی:** Symbols → Tree Nodes  
**مسیر مستند:** `icons/symbols/tree-nodes/tree-node-expand.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `treeNodeExpand` |
| نام عمومی | `TreeNodeExpand` |
| دسته‌بندی | `Symbols/Tree Nodes` |
| slug | `treeNodeExpand` |
| مسیر مستقیم package | `component-manager/icons/treeNodeExpand` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.TreeNodeExpand.load()` |
| ViewBox | 24 × 24 |

```json
{
  "id": "treeNodeExpand",
  "name": "TreeNodeExpand",
  "documentationCategory": "Symbols/Tree Nodes",
  "slug": "treeNodeExpand",
  "exportPath": "component-manager/icons/treeNodeExpand",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.TreeNodeExpand.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadTreeNodeExpandIcon() {
  const iconEntry = Framework.Icons.TreeNodeExpand;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadTreeNodeExpandIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
