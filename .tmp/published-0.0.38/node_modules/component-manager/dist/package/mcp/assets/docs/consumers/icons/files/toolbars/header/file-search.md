# File Search (`fileSearch`)

آیکون ذره‌بین برای نشان‌دادن جست‌وجو است. این آیکون با بارگذاری lazy در دسترس است و می‌توان آن را به‌عنوان `prop_icon` به کامپوننت‌هایی مثل `componentInput` داد.

**دسته‌بندی:** Files → Toolbars → Header  
**مسیر دسته‌بندی:** `icons/files/toolbars/header`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `fileSearch` |
| نام عمومی | `FileSearch` |
| دسته‌بندی | Files → Toolbars → Header |
| مسیر مستقیم package | `component-manager/icons/fileSearch` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.FileSearch.load()` |
| ViewBox | `24 × 24` |

```json
{
  "id": "fileSearch",
  "name": "FileSearch",
  "documentationCategory": "Files/Toolbars/Header",
  "slug": "fileSearch",
  "exportPath": "component-manager/icons/fileSearch",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.FileSearch.load()"
}
```

## بارگذاری آیکون

برای پروژه‌ای که فقط به آیکون‌ها نیاز دارد، ورودی کوچک‌تر `component-manager/lazy/icons` را وارد کنید:

```ts
import {Framework} from "component-manager/lazy/icons";

async function inspectFileSearchIcon() {
  const iconEntry = Framework.Icons.FileSearch;
  const icon = await iconEntry.load();

  console.log(iconEntry.info);
  console.log({
    accessibleLabel: icon.ariaLabel,
    width: icon.viewBoxX,
    height: icon.viewBoxY
  });
}

void inspectFileSearchIcon();
```

`load()` یک تعریف آیکون برمی‌گرداند. عنوان و توضیح از کلیدهای زبان framework می‌آیند و `ariaLabel` متن دسترس‌پذیر جایگزین را فراهم می‌کند. بارگذاری موفق برای همان آیکون cache می‌شود.

## استفاده در componentInput

اگر برنامه هم‌زمان از کامپوننت‌های UI استفاده می‌کند، کامپوننت و آیکون را از facade مشترک lazy بارگذاری کنید:

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountFileSearchInput() {
  const [createInput, fileSearch] = await Promise.all([
    Framework.UI.Category.UI.Fetch.Inputs.V1.Input.load(),
    Framework.Icons.FileSearch.load()
  ]);

  const input = createInput({
    prop_name: "search",
    prop_type: "search",
    prop_labelTitle: "Search files",
    prop_placeholder: "Search...",
    prop_icon: fileSearch
  });

  document.querySelector<HTMLElement>("#app")!.append(input.getElement());
}

void mountFileSearchInput();
```

برای این کاربرد لازم نیست آیکون را با `CreateIcon` به نمونهٔ جداگانه تبدیل کنید؛ تعریف lazy مستقیماً به `prop_icon` داده می‌شود.

## منابع

- [راهنمای Lazy Icons](../../../../README.md#lazy-loading) — مسیرهای facade، metadata و cache بارگذاری.
- [مستند componentInput](../../../../components/fetch/inputs/v1/input.md) — قرارداد `prop_icon` و نمونه‌های مصرف‌کننده.
