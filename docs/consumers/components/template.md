# قالب مستند مصرف‌کنندهٔ کامپوننت

این فایل الگوی مستندسازی کامپوننت‌ها در `docs/consumers/components` است. هنگام ساخت مستند جدید، از بخش «قالب قابل‌کپی» استفاده کنید و جای‌نگهدارهای `{{...}}` را با اطلاعات واقعی همان کامپوننت جایگزین کنید. بخش «قواعد نگارش» فقط برای نویسنده است و نباید در مستند نهایی کامپوننت کپی شود.

## قواعد نگارش

1. مستند برای **مصرف‌کنندهٔ package** نوشته می‌شود؛ API عمومی را توضیح دهید، نه ساختار داخلی پیاده‌سازی را.
2. نمونه‌ها را بر پایهٔ API lazy بنویسید:
   - `import {Framework} from "component-manager/lazy/framework"`
   - مسیر واقعی کامپوننت در facade و متد `.load()` را از facade/manifest بررسی کنید؛ مسیر را حدس نزنید.
   - CSS عمومی را در برنامه فقط یک بار از `component-manager/styles.css` وارد کنید.
3. از import ریشهٔ synchronous، مسیرهای داخلی `src/...` یا import متمرکز component در مثال‌های مصرف‌کننده استفاده نکنید. اگر قابلیت موردنیاز در lazy API موجود نیست، آن را به‌عنوان محدودیت مستند کنید؛ API جایگزین را جعل نکنید.
4. برای بارگذاری یک نمونه از `await componentEntry.load(config, methods)` استفاده کنید. اگر چند نمونه لازم است، یک بار `await componentEntry.load()` را صدا بزنید و factory تایپ‌شدهٔ برگشتی را چند بار اجرا کنید.
5. `slug` شناسهٔ پایدار برای discovery و loader است؛ مسیر دسته‌بندی فقط مسیر دسترسی فعلی facade است و ممکن است alias داشته باشد یا تغییر کند. مقدارهای metadata را با manifest بررسی کنید.
6. دسته‌بندی را از درخت category ثبت‌شده در package بگیرید و همهٔ سطوح را به‌ترتیب بنویسید؛ در صورت امکان ID پایدار و عنوان نمایشی را هر دو درج کنید. مسیر دسته‌بندی ممکن است با مسیر دسترسی lazy facade متفاوت باشد؛ این دو را یکی فرض نکنید.
7. همهٔ مثال‌های ثبت‌شده در `Examples` کامپوننت را در انتهای مستند بیاورید. برای هر مثال یک زیرعنوان و code block جدا بسازید؛ مثال‌ها را در یک نمونهٔ بزرگ ادغام نکنید. کد هر مثال باید از دید مصرف‌کننده و با lazy API باشد. اگر یک مثال در برنامهٔ مصرف‌کننده آیکون لازم دارد، آن را جداگانه با lazy icon API بارگذاری کنید.
8. مقدارهای نمونه را از مثال واقعی کامپوننت بگیرید. اگر نام مثال با رفتاری که propها واقعاً ایجاد می‌کنند همخوان نیست، تفاوت را کوتاه و دقیق توضیح دهید؛ رفتار را از روی نام حدس نزنید.
9. جدول propها را از قرارداد عمومی استخراج و با runtime مقایسه کنید. نوع، مقدار پیش‌فرض و اثر واقعی هر prop را بنویسید. رفتار پیاده‌نشده، تفاوت مقدار پیش‌فرض با runtime یا محدودیت شناخته‌شده را پنهان نکنید.
10. فقط بخش‌های واقعاً مربوط را نگه دارید. اگر component رویداد، آیکون، به‌روزرسانی reactive یا نوع خاصی ندارد، زیرعنوان نامربوط را حذف کنید یا صریحاً بنویسید پشتیبانی نمی‌شود.
11. لینک‌های مستند نهایی باید به راهنماهای مصرف‌کننده، discovery و URIهای نسخه‌مند MCP اشاره کنند، نه فایل‌های داخلی سورس. پیش از تحویل، مسیر لینک‌ها، نام مثال‌ها، slug، دسته‌بندی، props، callbackها و URIهای سورس را دوباره بررسی کنید.

## قالب قابل‌کپی

> جای‌نگهدارهای `{{...}}` را جایگزین کنید. راهنمای نویسنده و یادداشت‌های داخل `<!-- ... -->` را از مستند نهایی حذف کنید.

````markdown
# {{DisplayName}} (`{{componentName}}`)

{{یک یا دو جمله دربارهٔ کاربرد کامپوننت و آنچه مصرف‌کننده با آن می‌سازد. اگر بارگذاری یا استفاده نکتهٔ مهمی دارد، همین‌جا کوتاه بگویید.}}

## خلاصهٔ مصرف‌کننده

JSON زیر خلاصه‌ای برای جست‌وجو و استفادهٔ مصرف‌کننده است، نه schema manifest. قرارداد manifest در [راهنمای component discovery برای MCP](../../mcp/component-discovery.md) آمده است.

| فیلد | مقدار |
|---|---|
| Component ID | `{{componentId}}` |
| نام | `{{componentName}}` |
| نسخهٔ تعریف | `{{definitionVersion}}` |
| Slug | `{{stableSlug}}` |
| ورودی lazy | `component-manager/lazy/framework` |
| مسیر فعلی در facade | `{{Framework.UI....ComponentLeaf}}` |
| روش بارگذاری | `load()` |

```json
{
  "componentId": "{{componentId}}",
  "name": "{{componentName}}",
  "version": "{{definitionVersion}}",
  "slug": "{{stableSlug}}",
  "consumerEntryPoint": "component-manager/lazy/framework",
  "consumerAccessPath": "{{Framework.UI....ComponentLeaf}}",
  "loadMethod": "load",
  "methods": ["{{METHOD_NAME}}"]
}
```

## دسته‌بندی

جایگاه این کامپوننت در درخت دسته‌بندی package:

`{{Category title at root}} → {{Category title}} → {{Category title}}`

شناسه‌های دسته‌بندی به‌ترتیب: `{{rootCategoryId}} → {{categoryId}} → {{leafCategoryId}}`.

این مسیر، جایگاه component در category registry را نشان می‌دهد. مسیر دسترسی lazy facade در خلاصهٔ مصرف‌کننده ممکن است متفاوت یا alias باشد.

## استفادهٔ پایه با lazy loading

CSS را یک بار در ورودی برنامه وارد کنید. `load(config)` کد کامپوننت را هنگام نیاز بارگذاری می‌کند و نمونه را برمی‌گرداند:

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const component = await Framework.{{lazyFacadePath}}.load({
  {{minimumUsefulProps}}
});

document.querySelector<HTMLElement>("#app")!.append(component.getElement());
```

{{توضیح دهید load چه چیزی برمی‌گرداند، component چگونه mount می‌شود و کدام prop حداقلی برای این نمونه مهم است.}}

<!-- اگر ساخت چند نمونه از factory برای این کامپوننت کاربرد دارد، این قسمت را نگه دارید. -->
اگر چند نمونه می‌سازید، factory را یک بار بارگذاری کنید و برای هر نمونه آن را اجرا کنید:

```ts
const createComponent = await Framework.{{lazyFacadePath}}.load();
const first = createComponent({
  {{firstInstanceProps}}
});
const second = createComponent({
  {{secondInstanceProps}}
});

document.querySelector<HTMLElement>("#app")!.append(
  first.getElement(),
  second.getElement()
);
```

## HELPER METHODS

این جدول متدهای عمومی و اختصاصی‌ای را ثبت می‌کند که مصرف‌کننده مستقیماً روی نمونهٔ کامپوننت فراخوانی می‌کند. متدهای مشترک زیرساختی مانند `get`, `set`, `getElement` و `dispose` را تکرار نکنید؛ callbackها هم فقط در بخش [EVENTS](#events) می‌آیند. اگر کامپوننت helper اختصاصی ندارد، ردیف «بدون متد کمکی اختصاصی» را نگه دارید.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| `{{helperMethod}}` | {{عنوان کوتاه}} | {{رفتار قابل مشاهده و زمان استفاده}} | `{{argument}}` یا `—` | `{{return type}}` و اثر آن |
| — | بدون متد کمکی اختصاصی | این کامپوننت متد helper اختصاصی برای فراخوانی مستقیم ندارد. | — | — |

نمونهٔ استفاده را فقط وقتی اضافه کنید که برای روشن‌شدن ترتیب یا نتیجهٔ فراخوانی لازم باشد:

```ts
const result = await component.{{helperMethod}}({{arguments}});
```

## EVENTS

<!-- این جدول را برای هر کامپوننت نگه دارید. اگر کامپوننت callback عمومی ندارد، یک ردیف «بدون رویداد عمومی» قرار دهید. -->
callbackها در آرگومان دوم factory تنظیم می‌شوند. مقدار ستون `Method` کلید callback است. handler امضای `(event, dataArgs, componentArgs)` دارد؛ `args` باید فیلدهای قابل‌دسترسی در دو آرگومان آخر را با نام کامل نشان دهد. در ستون `Return` مقدار واقعی مورد انتظار یا اثر مقدار برگشتی را بنویسید؛ اگر نتیجه نادیده گرفته می‌شود، `void` درج کنید.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| `{{METHOD_NAME}}` | {{عنوان کوتاه و قابل‌فهم}} | {{زمان اجرا و رفتار callback}} | `dataArgs.{{...}}`; `componentArgs.{{...}}` | `void` یا {{نوع و اثر مقدار برگشتی}} |

```ts
const component = await Framework.{{lazyFacadePath}}.load(
  {
    {{componentProps}}
  },
  {
    {{METHOD_NAME}}: (event, dataArgs, componentArgs) => {
      {{consumerAction}}
    }
  }
);
```

{{نکته‌های رفتاری مهم callback را بگویید؛ مثلاً preventDefault، زمان اجرا یا محدودیت submit.}}

## Propها

{{معنی null یا مقدارهای ویژه را در صورت نیاز توضیح دهید. جدول‌ها را بر اساس کاربرد propها گروه‌بندی کنید.}}

### {{PropGroupName}}

| Prop | نوع مصرف‌کننده | پیش‌فرض | کاربرد و رفتار واقعی |
|---|---|---:|---|
| `{{prop_name}}` | `{{type}}` | `{{default}}` | {{رفتار قابل مشاهده برای مصرف‌کننده}} |

<!-- همهٔ کلیدهای عمومی propsSchema.properties را در همین راهنما پوشش دهید؛ propهای مشترک و propهای عبوری را هم ثبت کنید. برای هر prop نام دقیق، نوع و رفتار را بنویسید. فقط مواردی را API معرفی کنید که در schema مصرف‌کننده وجود دارند. -->

## به‌روزرسانی پس از ساخت

<!-- اگر نمونه از set یا روش عمومی دیگری پشتیبانی می‌کند، آن را با مثال بیاورید؛ در غیر این صورت این بخش را حذف کنید. -->

```ts
component.set("{{prop_name}}", {{newValue}});
```

## TypeScript و مسیر دسته‌بندی

{{توضیح دهید typeهای public از lazy declaration چگونه inference می‌شوند. اگر برای مقدارهای رشته‌ای cast یا import خاصی لازم نیست، این را روشن بگویید؛ typeهای داخلی را بی‌دلیل معرفی نکنید.}}

```ts
const componentEntry = Framework.{{lazyFacadePath}};
console.log(componentEntry.info); // slug, componentId, name, version, categoryPath
```

`slug` شناسهٔ پایدار discovery است. مسیر دسته‌بندی در facade برای دسترسی فعلی به کار می‌رود و ممکن است تغییر کند یا alias داشته باشد.

## مثال‌های ثبت‌شده برای {{DisplayName}}

هر مثال ثبت‌شده در `Examples` کامپوننت را در یک بخش مستقل مستند کنید. هر code block باید فقط همان مثال را پیاده کند و با API عمومی مصرف‌کننده و lazy loading نوشته شود.

### {{ExampleTitle}} (`{{exampleId}}`)

{{رفتار این مثال را از دید مصرف‌کننده توضیح دهید و هر تفاوت نام مثال با propهای واقعاً استفاده‌شده را روشن کنید.}}

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mount{{ExampleFunctionName}}() {
  const createComponent = await Framework.{{lazyFacadePath}}.load();
  {{اگر لازم است آیکون یا dependency دیگری را با lazy API بگیرید.}}

  const component = createComponent({
    {{propsFromThisComponentExample}}
  }, {
    {{callbacksFromThisComponentExample}}
  });

  document.querySelector<HTMLElement>("#app")!.append(component.getElement());
}

void mount{{ExampleFunctionName}}();
```

<!-- همین بخش را برای هر Example ثبت‌شده، جداگانه تکرار کنید؛ مثال‌ها را با هم ترکیب نکنید. -->

## محدودیت‌ها و نکته‌های runtime

<!-- فقط محدودیت‌های تأییدشده و مهم برای مصرف‌کننده را فهرست کنید؛ اگر موردی نیست، این بخش را حذف کنید. -->

- `{{prop_or_behavior}}`: {{محدودیت یا تفاوت مستندشده و اثرش بر مصرف‌کننده}}

## لینک‌های مرتبط

این بخش باید آخرین بخش عمومی راهنما باشد و دو نوع ارجاع را کنار هم نگه دارد:

- لینک نسبی Markdown برای مصرف‌کننده‌ای که مستندات را در repository یا package می‌خواند.
- URI با scheme `component-manager://` برای MCP host. این URIها باید از manifest همان نسخه گرفته شوند و به مسیرهای داخلی `src/...` تبدیل نشوند.

### مستندات مصرف‌کننده

- [راهنمای lazy framework](../README.md#lazy-loading) — بارگذاری component و metadata مسیر.
- [راهنمای lazy icons](../README.md#lazy-loading) — فقط اگر component از آیکون استفاده می‌کند.
- [راهنمای component discovery برای MCP](../../mcp/component-discovery.md) — slug و manifest ماشین‌خوان.
- [{{عنوان مستند مرتبط}}]({{مسیر نسبی مستند مرتبط}}) — {{دلیل ارتباط}}.

### منابع MCP

- سند همین component: `component-manager://consumer-docs/{{consumerDocumentId}}`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

برای هر فایل واقعی موجود در `source-manifest.json` یک ردیف اضافه کنید. نام فایل و `fileId` را حدس نزنید؛ آن‌ها را از manifest همان build بگیرید.

| فایل | URI سورس |
|---|---|
| `{{sourceFileId}}` | `component-manager://source/components/{{componentName}}/{{sourceFileId}}` |

<!-- برای نمونه، fileIdهای رایج عبارت‌اند از main، definition، props، methods و schemas؛ فقط فایل‌های موجود در manifest را درج کنید. -->
````

## چک‌لیست پیش از انتشار مستند

- [ ] نام نمایشی، نام component، ID، نسخه و slug با Definition و manifest تطبیق دارند.
- [ ] مسیر facade واقعی است و نمونه با `.load()` نوشته شده است.
- [ ] دسته‌بندی از category registry واقعی گرفته شده و تمام سطوح و IDها درست هستند.
- [ ] جایگاه category registry از مسیر دسترسی lazy facade تفکیک شده است.
- [ ] هیچ مثال مصرف‌کننده‌ای به `UiCategory`، import داخلی `src/...` یا entry متمرکز synchronous وابسته نیست.
- [ ] همهٔ propها، مقدارهای پیش‌فرض و callbackهای عمومی با قرارداد و runtime بررسی شده‌اند.
- [ ] همهٔ مثال‌های واقعی component آمده‌اند و هرکدام code block جدا و قابل‌کپی دارند.
- [ ] آیکون‌های موردنیاز در مثال‌ها lazy بارگذاری می‌شوند.
- [ ] محدودیت‌های runtime و تفاوت‌های مهم صریح هستند.
- [ ] لینک‌های مستند از مسیر فایل جدید درست resolve می‌شوند.
- [ ] بخش `لینک‌های مرتبط` وجود دارد و URI سند با `consumer-documents.json` برابر است.
- [ ] URIهای discovery و source با manifest همان نسخه تطبیق دارند.
- [ ] برای همهٔ فایل‌های واقعی source snapshot ردیف وجود دارد.
- [ ] هیچ لینک عمومی مستقیماً به مسیر داخلی `src/...` اشاره نمی‌کند.
