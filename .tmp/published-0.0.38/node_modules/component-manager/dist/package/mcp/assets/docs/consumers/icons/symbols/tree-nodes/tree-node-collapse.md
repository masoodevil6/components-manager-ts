# Collapse tree node (`TreeNodeCollapse`)

از آیکون `TreeNodeCollapse` برای نمایش مفهوم **Collapse tree node** در رابط کاربری استفاده کنید. شرح ثبت‌شده در تعریف کتابخانه: Minus in a square for closing a tree node

**دسته‌بندی:** Symbols → Tree Nodes  
**مسیر مستند:** `icons/symbols/tree-nodes/tree-node-collapse.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `treeNodeCollapse` |
| نام عمومی | `TreeNodeCollapse` |
| دسته‌بندی | `Symbols/Tree Nodes` |
| slug | `treeNodeCollapse` |
| مسیر مستقیم package | `component-manager/icons/treeNodeCollapse` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.TreeNodeCollapse.load()` |
| ViewBox | 24 × 24 |

```json
{
  "id": "treeNodeCollapse",
  "name": "TreeNodeCollapse",
  "documentationCategory": "Symbols/Tree Nodes",
  "slug": "treeNodeCollapse",
  "exportPath": "component-manager/icons/treeNodeCollapse",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.TreeNodeCollapse.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadTreeNodeCollapseIcon() {
  const iconEntry = Framework.Icons.TreeNodeCollapse;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadTreeNodeCollapseIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
