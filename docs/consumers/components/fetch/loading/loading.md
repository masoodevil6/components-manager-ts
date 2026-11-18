# Loading (`componentLoading`)

پوشانندهٔ loading دایره‌ای را روی محتوای والد نمایش می‌دهد و می‌تواند پس از تأخیر تعیین‌شده دکمهٔ لغو نشان دهد.

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| Component ID | `component_loading` |
| نام | `componentLoading` |
| نسخه | `v1.0.0` |
| Slug | `loading` |
| Lazy path فعلی | `Framework.UI.Category.UI.Contents.Loading` |
| Loader | `load()` |

```json
{"componentId":"component_loading","name":"componentLoading","version":"v1.0.0","slug":"loading","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Contents.Loading","loadMethod":"load","methods":["CANCEL"]}
```

## دسته‌بندی

جایگاه فعلی در category registry: **Fetch Components → Loading** (`fetch → loading`). مسیر facade هنوز alias قدیمی زیر `Contents` است؛ از همان مسیر facade بالا بارگذاری کنید.

## استفاده

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createLoading = await Framework.UI.Category.UI.Contents.Loading.load();
const loading = createLoading({
  classList: ["col-12", "position-relative"],
  prop_structureStyles: {position: "relative", minHeight: "200px"},
  prop_loadingWidth: 60,
  prop_loadingHeight: 60,
  prop_showCancel: true,
  prop_cancelDelay: 2000
}, {
  CANCEL: () => console.log("Loading cancelled")
});
document.querySelector<HTMLElement>("#app")!.append(loading.getElement());
```

## Propها

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_type` | `LoadingType` | `CIRCLE` | نوع animation؛ در حال حاضر circle ثبت شده است. |
| `prop_icon` | icon definition یا `null` | `null` | آیکون loading سفارشی. |
| `prop_backgroundLoading` | `string` | رنگ primary grade 1 | رنگ loading. |
| `prop_backgroundShadow` | `string` | رنگ shadow grade 4 | رنگ لایهٔ سایه. |
| `prop_loadingWidth` / `prop_loadingHeight` | `number` | `80` / `80` | اندازهٔ نشانگر. |
| `prop_showCancel` | `boolean` | `false` | نمایش دکمهٔ لغو. |
| `prop_cancelDelay` | `number` | `2000` | تأخیر نمایش دکمه بر حسب ms. |

## مثال ثبت‌شده

### Default (`loading_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createLoading = await Framework.UI.Category.UI.Contents.Loading.load();
const loading = createLoading({
  classList: ["col-12", "border", "rounded", "p-2"],
  styles: {minHeight: "200px"},
  prop_structureStyles: {position: "relative", minHeight: "200px"},
  prop_loadingWidth: 60,
  prop_loadingHeight: 60,
  prop_showCancel: true,
  prop_cancelDelay: 2000
}, {CANCEL: () => console.log("Loading cancelled!")});
document.querySelector<HTMLElement>("#app")!.append(loading.getElement());
```

## منابع

- [Lazy framework](../../../README.md#lazy-loading) · [Component discovery](../../../../mcp/component-discovery.md)
