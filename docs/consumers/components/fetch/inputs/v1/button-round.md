# Round Button (`componentButtonRound`)

دکمه‌ای عمودی با آیکون درون دایره و عنوان زیر آن است. از API lazy بارگذاری می‌شود و با callback `CLICK` به تعامل کاربر پاسخ می‌دهد.

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| Component ID | `component_button_round` |
| نام | `componentButtonRound` |
| نسخهٔ تعریف | `v1.0.0` |
| Slug | `button-round` |
| ورودی lazy | `component-manager/lazy/framework` |
| مسیر فعلی در facade | `Framework.UI.Category.UI.Fetch.Inputs.V1.ButtonRound` |
| روش بارگذاری | `load()` |

```json
{
  "componentId": "component_button_round",
  "name": "componentButtonRound",
  "version": "v1.0.0",
  "slug": "button-round",
  "consumerEntryPoint": "component-manager/lazy/framework",
  "consumerAccessPath": "Framework.UI.Category.UI.Fetch.Inputs.V1.ButtonRound",
  "loadMethod": "load",
  "methods": ["CLICK"]
}
```

## دسته‌بندی

**Fetch Components → Inputs → V1**  
شناسه‌ها: `fetch → inputs → v1`.

## استفادهٔ پایه با lazy loading

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountRoundButton() {
  const [createButtonRound, fileSettingIcon] = await Promise.all([
    Framework.UI.Category.UI.Fetch.Inputs.V1.ButtonRound.load(),
    Framework.Icons.FileSetting.load()
  ]);

  const button = createButtonRound({
    prop_btnTitle: "Set up",
    prop_btnIcon: fileSettingIcon
  }, {
    CLICK: (_event, _dataArgs, componentArgs) => {
      console.log("Clicked:", componentArgs?.TITLE);
    }
  });

  document.querySelector<HTMLElement>("#app")!.append(button.getElement());
}

void mountRoundButton();
```

دایرهٔ آیکون از `ComponentBorder` ساخته می‌شود و `ComponentIcon` را دربر می‌گیرد. عنوان زیر آن نمایش داده می‌شود. اندازه با تنظیم اندازهٔ پروژه هماهنگ است و شعاع دایره ۱۰۰٪ باقی می‌ماند.

حاشیهٔ دایره در حالت عادی از `primary` درجهٔ ۳ استفاده می‌کند و هنگام hover به `primary` درجهٔ ۱ تغییر می‌کند. رنگ پس‌زمینهٔ دایره همچنان با propهای پس‌زمینه قابل تنظیم است.

عنوان به‌صورت پیش‌فرض `primary` درجهٔ ۳ است و با hover روی دکمه به `primary` درجهٔ ۱ تغییر می‌کند؛ با خروج اشاره‌گر رنگ عادی برمی‌گردد.

## رویدادها

| Method | زمان اجرا | مقدار در `componentArgs` |
|---|---|---|
| `CLICK` | کلیک معتبر روی دکمه یا بخش دایره‌ای آیکون | `TITLE` عنوان جاری و `DISABLED` وضعیت غیرفعال را می‌دهد. |

وقتی `prop_btnDisabled` برابر `true` باشد callback اجرا نمی‌شود.

## Propهای پرکاربرد

| Prop | نوع | پیش‌فرض | رفتار |
|---|---|---:|---|
| `prop_btnTitle` | `string` | `""` | عنوان پررنگ زیر دایره. |
| `prop_btnAriaLabel` | `string \| null` | `null` | نام دسترس‌پذیر جایگزین برای حالت عنوان خالی. |
| `prop_btnIcon` | تعریف آیکون یا `null` | `null` | آیکونی که در مرکز دایره قرار می‌گیرد؛ از `Framework.Icons...load()` استفاده کنید. |
| `prop_btnDisabled` | `boolean` | `false` | کلیک ماوس و صفحه‌کلید را غیرفعال می‌کند. |
| `prop_buttonPadding` | مقدار اندازهٔ CSS | `10px` | فاصلهٔ داخلی ظرف دایره‌ای آیکون؛ با utility اندازهٔ مصرف‌کننده یا مقدار واحددار دیگری تنظیمش کنید. |
| `prop_btnIconBackgroundColor` | `string \| null` | رنگ primary در theme | پس‌زمینهٔ دایره. |
| `prop_btnIconBackgroundColor_hover` | `string \| null` | رنگ primary در theme | پس‌زمینهٔ دایره هنگام هاور؛ `null` رنگ عادی را حفظ می‌کند. |
| `prop_btnIconColor` | `string \| null` | رنگ روشن theme | رنگ اصلی آیکون. |
| `prop_btnTitleColor` | `string \| null` | `primary` درجهٔ ۳ | رنگ عادی عنوان؛ هنگام hover رنگ عنوان به `primary` درجهٔ ۱ می‌رود. |
| `prop_btnClass` / `prop_btnStyles` | `string[]` / `Record<string, string>` | `[]` / `{}` | کلاس و استایل ریشهٔ دکمه. |
| `prop_btnIconContainerClass` / `prop_btnIconContainerStyles` | `string[]` / `Record<string, string>` | `[]` / `{}` | کلاس و استایل سفارشی `ComponentBorder` دایره‌ای؛ شعاع ۱۰۰٪ و ابعاد مساوی حفظ می‌شوند. |
| `prop_btnIconClass` / `prop_btnIconStyles` | `string[]` / `Record<string, string>` | `[]` / `{}` | کلاس و استایل آیکون. |

برای تنظیم دستی padding از utility مصرف‌کننده استفاده کنید:

```ts
import {Consts, Styles} from "component-manager/util";

button.set("prop_buttonPadding", Styles.Css_SizeUnit(30, Consts.Units.PEXEL));
```
| `prop_btnTitleClass` / `prop_btnTitleStyles` | `string[]` / `Record<string, string>` | `[]` / `{}` | کلاس و استایل عنوان. |

## به‌روزرسانی پس از ساخت

```ts
button.set("prop_btnTitle", "Open settings");
button.set("prop_btnDisabled", true);
```

## مثال‌های ثبت‌شده

### Default (`button_round_default`)

این نمونه آیکون تنظیمات را با عنوان `Set up` نشان می‌دهد و عنوان را در callback کلیک دریافت می‌کند.

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountDefaultRoundButton() {
  const [createButtonRound, icon] = await Promise.all([
    Framework.UI.Category.UI.Fetch.Inputs.V1.ButtonRound.load(),
    Framework.Icons.FileSetting.load()
  ]);
  const button = createButtonRound({
    prop_btnTitle: "Set up",
    prop_btnIcon: icon
  }, {
    CLICK: (_event, _dataArgs, componentArgs) => console.log("Set up:", componentArgs?.TITLE)
  });
  document.querySelector<HTMLElement>("#app")!.append(button.getElement());
}

void mountDefaultRoundButton();
```

### Disabled (`button_round_disabled`)

ظاهر و چیدمان دکمه حفظ می‌شود اما کنترل قابل فعال‌سازی نیست.

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountDisabledRoundButton() {
  const [createButtonRound, icon] = await Promise.all([
    Framework.UI.Category.UI.Fetch.Inputs.V1.ButtonRound.load(),
    Framework.Icons.FileSetting.load()
  ]);
  const button = createButtonRound({
    prop_btnTitle: "Set up",
    prop_btnIcon: icon,
    prop_btnDisabled: true
  });
  document.querySelector<HTMLElement>("#app")!.append(button.getElement());
}

void mountDisabledRoundButton();
```

### Custom colors (`button_round_custom_colors`)

این نمونه رنگ دایره، آیکون و عنوان را با رنگ‌های theme تنظیم می‌کند.

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountCustomColorRoundButton() {
  const [createButtonRound, icon] = await Promise.all([
    Framework.UI.Category.UI.Fetch.Inputs.V1.ButtonRound.load(),
    Framework.Icons.Site.load()
  ]);
  const button = createButtonRound({
    prop_btnTitle: "Open site",
    prop_btnIcon: icon,
    prop_btnIconBackgroundColor: "var(--secondaryColor1)",
    prop_btnIconBackgroundColor_hover: "var(--secondaryColor3)",
    prop_btnIconColor: "var(--shanColor1)",
    prop_btnTitleColor: "var(--secondaryColor5)"
  });
  document.querySelector<HTMLElement>("#app")!.append(button.getElement());
}

void mountCustomColorRoundButton();
```

## TypeScript و مسیر دسته‌بندی

در `component-manager/lazy/framework` مسیر دسته‌بندی type مربوط به factory و متد `CLICK` را ارائه می‌کند. آیکون را از همان lazy facade بگیرید؛ استفاده از import داخلی package لازم نیست.

## منابع مصرف‌کننده

- [راهنمای مصرف‌کنندگان](../../../../README.md#lazy-loading) — بارگذاری کامپوننت و آیکون.
- [فهرست کامپوننت‌ها](../../../README.md) — دسته‌بندی و لینک راهنمای سایر کامپوننت‌ها.
- [فهرست آیکون‌ها](../../../../icons/README.md) — انتخاب آیکون‌های قابل بارگذاری.
