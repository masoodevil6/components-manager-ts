# قالب مستند مصرف‌کنندهٔ آیکون

این فایل الگوی مستندسازی آیکون‌های مصرف‌کننده است. از بخش «قالب قابل‌کپی» برای ساخت مستند هر آیکون استفاده کنید و جای‌نگهدارهای `{{...}}` را با داده‌های واقعی جایگزین کنید. هر مستند باید در پوشه‌ای مطابق دسته‌بندی واقعی آیکون قرار بگیرد؛ قواعد این فایل برای نویسنده‌اند و نباید در مستند نهایی آیکون کپی شوند. در لینک‌های منابع، `{{relativePathToConsumersRoot}}` را با مسیر نسبی از پوشهٔ فایل آیکون تا `docs/consumers` جایگزین کنید؛ برای نمونهٔ FileSearch این مقدار `../../../../` است.

## قواعد نگارش

1. دسته‌بندی را از درخت واقعی `src/framework/module_ui/module_categories/lists/icons` بردارید؛ دسته‌بندی آیکون را از روی نام یا slug حدس نزنید.
2. فایل را در ساختار پوشه‌ای متناظر با مسیر پوشه‌های درخت دسته‌بندی قرار دهید و هر بخش مسیر را به lowercase kebab-case تبدیل کنید؛ برای نمونه، `Files → Toolbars → Header` به مسیر `icons/files/toolbars/header/<icon>.md` تبدیل می‌شود. از شناسهٔ دسته به‌تنهایی برای ساخت مسیر استفاده نکنید، چون ممکن است در شاخه‌های دیگر تکرار شود.
3. دسته‌بندی را در ابتدای مستند و جدول خلاصهٔ مصرف‌کننده ثبت کنید و در `README.md` زیر همان دسته قرار دهید.
4. اگر آیکون در چند دسته استفاده شده است، یک مستند در دستهٔ اصلی نگه دارید، دسته‌های دیگر را در همان مستند ذکر کنید و از جدول‌های دسته‌های دیگر به همان فایل لینک دهید.
5. مستند را از دید پروژهٔ مصرف‌کننده بنویسید: آیکون چه معنایی دارد، چطور بارگذاری می‌شود و کجا قابل استفاده است.
6. اطلاعات آیکون را از manifest عمومی و lazy facade بررسی کنید؛ نام، شناسه، slug، مسیر package و مسیر facade را حدس نزنید.
7. مسیر facade هر آیکون فقط به شکل مستقیم نوشته می‌شود، مانند `Framework.Icons.FileSearch.load()`. از namespaceها یا مسیرهای جایگزین استفاده نکنید.
8. اگر برنامه فقط آیکون می‌خواهد، از `component-manager/lazy/icons` استفاده کنید. اگر همراه آیکون، کامپوننت‌های UI هم لازم‌اند، از `component-manager/lazy/framework` استفاده کنید تا هر دو از یک facade بارگذاری شوند.
9. ورودی `load()` یک تعریف lazy آیکون برمی‌گرداند. تنها وقتی آن را به prop یک کامپوننت بدهید که قرارداد و runtime همان کامپوننت این نوع را بپذیرد. پشتیبانی `CreateIcon` یا تبدیل خودکار تعریف به instance را فرض نکنید.
10. نمونه‌های کاربردی را مستقل بنویسید: هر سناریو یک زیرعنوان و یک code block کامل داشته باشد. بارگذاری آیکون و چند سناریوی متفاوت را در یک مثال بزرگ ادغام نکنید.
11. برای نمونه‌ها از API عمومی package استفاده کنید؛ مسیر داخلی `src/...` یا importهای داخلی framework را نشان ندهید.
12. در صورت اهمیت برای مصرف‌کننده، اندازهٔ viewBox، عنوان، توضیح و `ariaLabel` واقعی را مستند کنید. برای مقدارهای ترجمه‌شده، متن ثابت یا رفتار دسترس‌پذیری را از روی نام آیکون حدس نزنید.
13. بخش «استفاده در کامپوننت» را فقط برای کامپوننت‌هایی نگه دارید که پذیرش lazy icon definition در API عمومی آن‌ها تأیید شده است. اگر چنین نمونه‌ای وجود ندارد، این بخش را حذف کنید و محدودیت را کوتاه توضیح دهید.
14. پس از ساخت مستند، ردیف آیکون را در بخش دسته‌بندی درست در `README.md` اضافه کنید و لینک‌ها، metadata و مثال‌ها را بررسی کنید.

## قالب قابل‌کپی

جای‌نگهدارهای `{{...}}` را جایگزین کنید. یادداشت‌های داخل `<!-- ... -->` را از مستند نهایی حذف کنید.

````markdown
# {{DisplayName}} (`{{IconName}}`)

{{یک جمله دربارهٔ معنای بصری آیکون و کاربرد معمول آن برای مصرف‌کننده.}}

**دسته‌بندی:** `{{CategoryPath}}`  
**مسیر مستند:** `icons/{{categoryFolderPath}}/{{iconSlug}}.md`
<!-- اگر آیکون در دسته‌های دیگر هم قرار دارد، این خط را نگه دارید و مسیرهای دیگر را فهرست کنید؛ در غیر این صورت حذفش کنید. -->
**دسته‌بندی‌های دیگر:** `{{AdditionalCategoryPaths}}`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `{{id}}` |
| نام عمومی | `{{IconName}}` |
| دسته‌بندی | `{{CategoryPath}}` |
| slug | `{{slug}}` |
| مسیر مستقیم package | `component-manager/icons/{{slug}}` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.{{IconName}}.load()` |
| ViewBox | `{{viewBoxX}} × {{viewBoxY}}` |

```json
{
  "id": "{{id}}",
  "name": "{{IconName}}",
  "documentationCategory": "{{CategoryPath}}",
  "slug": "{{slug}}",
  "exportPath": "component-manager/icons/{{slug}}",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.{{IconName}}.load()"
}
```

## بارگذاری آیکون

برای برنامه‌ای که فقط به آیکون نیاز دارد، از ورودی lazy آیکون استفاده کنید:

```ts
import {Framework} from "component-manager/lazy/icons";

async function load{{FunctionName}}() {
  const iconEntry = Framework.Icons.{{IconName}};
  const icon = await iconEntry.load();

  console.log(iconEntry.info);
  console.log({
    accessibleLabel: icon.ariaLabel,
    width: icon.viewBoxX,
    height: icon.viewBoxY
  });

  return icon;
}

void load{{FunctionName}}();
```

`load()` یک تعریف آیکون برمی‌گرداند. {{رفتار واقعی title، description، ariaLabel، cache یا retry را در صورت نیاز توضیح دهید.}}

## استفاده در {{ComponentName}}

<!-- این بخش را فقط وقتی نگه دارید که prop عمومی کامپوننت، LazyIconDefinition را می‌پذیرد و نمونه با package آزمایش شده است. -->

اگر برنامه به آیکون و کامپوننت UI نیاز دارد، هر دو را از facade مشترک بارگذاری کنید:

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mount{{ExampleName}}() {
  const [createComponent, icon] = await Promise.all([
    Framework.UI.{{ComponentPath}}.load(),
    Framework.Icons.{{IconName}}.load()
  ]);

  const component = createComponent({
    prop_{{iconProp}}: icon,
    {{componentProps}}
  });

  document.querySelector<HTMLElement>("#app")!.append(component.getElement());
}

void mount{{ExampleName}}();
```

<!-- این بخش را برای هر سناریوی جداگانه تکرار کنید. اگر تعریف lazy با prop سازگار نیست، مثال نسازید و محدودیت را در بخش بعد توضیح دهید. -->

## دسترس‌پذیری و نمایش

{{فقط رفتار تأییدشده را توضیح دهید: ariaLabel، عنوان ترجمه‌شده، رنگ‌پذیری یا اندازه. اگر این موارد باید از طریق کامپوننت میزبان تنظیم شوند، نام prop عمومی همان کامپوننت را مشخص کنید.}}

## محدودیت‌ها و نکته‌های مصرف

<!-- اگر موردی وجود ندارد، این بخش را حذف کنید. محدودیت API عمومی را روشن بنویسید و راهکار پشتیبانی‌نشده پیشنهاد نکنید. -->

- `{{محدودیت}}`: {{اثر آن برای مصرف‌کننده و مسیر پشتیبانی‌شده، اگر وجود دارد.}}

## منابع

- [راهنمای Lazy Icons]({{relativePathToConsumersRoot}}/README.md#lazy-loading) — ورودی lazy، مسیر مستقیم، metadata و cache بارگذاری.
- [راهنمای component discovery برای MCP]({{relativePathToConsumersRoot}}/../mcp/component-discovery.md) — قرارداد manifest، اگر برای ابزار discovery لازم است.
- [مستند {{ComponentName}}]({{relativePathToConsumersRoot}}/components/{{componentDocPath}}) — فقط اگر آیکون در آن کامپوننت استفاده شده است.
````

## چک‌لیست پیش از انتشار

- [ ] نام، شناسه، slug، مسیر package و مسیر facade با manifest تطبیق دارند.
- [ ] دسته‌بندی از درخت واقعی آیکون‌ها گرفته شده و مستند در پوشهٔ متناظر قرار دارد.
- [ ] فقط مسیر مستقیم `Framework.Icons.<IconName>.load()` در نمونه‌ها استفاده شده است.
- [ ] ورودی lazy متناسب با نیاز مثال انتخاب شده است.
- [ ] مثال‌ها جدا، کامل و از دید مصرف‌کننده نوشته شده‌اند.
- [ ] سازگاری نوع خروجی آیکون با prop کامپوننت از API عمومی و runtime تأیید شده است.
- [ ] اندازه، عنوان، توضیح و رفتار دسترس‌پذیری با definition واقعی بررسی شده‌اند.
- [ ] هیچ مسیر داخلی framework یا API فرضی در مثال‌ها وجود ندارد.
- [ ] لینک مستند در بخش دسته‌بندی درست در `README.md` ثبت شده و resolve می‌شود.
