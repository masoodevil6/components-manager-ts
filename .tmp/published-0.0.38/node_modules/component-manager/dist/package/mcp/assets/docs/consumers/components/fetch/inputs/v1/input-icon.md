# Input Icon (`componentInputIcon`)

انتخاب آیکون همراه اندازه و دو رنگ، با پیش‌نمایش در حالت بسته و داخل منو و امکان بازکردن منو با دکمهٔ دلخواه (`prop_menuSelector`). این کامپوننت در مسیر **Fetch → Inputs → V1 → InputIcon** قرار دارد.

```ts
import {Framework} from "component-manager/lazy/framework";

const InputIcon = await Framework.UI.Category.UI.Fetch.Inputs.V1.InputIcon.load();
const input = InputIcon({
    prop_name: "icon",
    prop_labelTitle: "آیکون",
    prop_value: {icon: "statusSun", size: 32, primaryColor: "#3b82f6", secondaryColor: "#ffffff"},
}, {
    CHANGE: (_event, dataArgs, componentArgs) => {
        console.log(componentArgs.VALUE, dataArgs.PREVIOUS_VALUE);
    },
});
document.body.appendChild(input.getElement());
// پایان عمر نمونه: input.dispose();
```

`prop_value` یک `{icon: string; size: number; primaryColor: string | null; secondaryColor: string | null}` یا `null` است. شناسهٔ آیکون همان نام پوشهٔ آیکون در فریم‌ورک است؛ مانند `statusSun` یا `statusMoon`. اندازه برحسب پیکسل و بین ۸ تا ۱۲۸ است. رنگ اصلی و دوم با دو نمونهٔ مستقل از `componentInputColorSimple` انتخاب می‌شوند؛ `null` برای هرکدام یعنی رنگ متناظر تم. مقدار خالی کل ورودی نیز `null` است. مقادیر قدیمی دارای `color` همچنان خوانده می‌شوند و رنگ آن‌ها به‌عنوان رنگ اصلی استفاده می‌شود؛ انتخاب جدید با `primaryColor` و `secondaryColor` ثبت می‌شود.

منو با `componentTabs` دو تب دارد: «انتخاب آیکون» فقط جست‌وجو و شبکه را نمایش می‌دهد؛ «ظاهر» پیش‌نمایش، `componentInputSize` و دو کنترل رنگ را نمایش می‌دهد. ورودی خالی با تب انتخاب باز می‌شود؛ اگر آیکونی از قبل انتخاب شده باشد، منو مستقیم تب ظاهر را باز می‌کند. جابه‌جایی تب‌ها تغییرات موقت را حفظ می‌کند. دکمه‌های ادامه، بازگشت و پاک‌کردن آیکون حذف شده‌اند؛ تأیید و انصراف فقط از دکمه‌های پیش‌فرض `componentPositionMenu` انجام می‌شود و در هر دو تب در دسترس است.

شبکهٔ آیکون‌ها قابل جست‌وجو با شناسه و نام ترجمه‌شده است. آیکون‌های شبکه اندازهٔ ثابت دارند؛ پیش‌نمایش مرحلهٔ ظاهر اندازه و هر دو رنگ انتخابی را نمایش می‌دهد و پس‌زمینهٔ جداگانه ندارد. پیش‌نمایش حالت بسته هر دو رنگ را با کوچک‌ترین سایز فریم‌ورک (`XS`) نمایش می‌دهد. فاصلهٔ بالای محتوای تب‌ها با `Css_Margin` و تنظیم `SizeName` هماهنگ است.

انتخاب آیکون، اندازه و رنگ داخل منو موقت است. تأیید همه را یکجا ثبت می‌کند؛ انصراف، Escape و کلیک بیرون تغییرات موقت را کنار می‌گذارند. انتخاب رنگ، منوی داخلی رنگ را می‌بندد و پیش‌نمایش موقت را به‌روز می‌کند. Escape در زمان بازبودن پالت رنگ فقط همان پالت را می‌بندد. برای پاک‌کردن کل انتخاب از `set("prop_value", null)` استفاده کنید.

| Prop | پیش‌فرض | کاربرد |
|---|---|---|
| `prop_value` | `null` | انتخاب ثبت‌شده؛ مقدار خام یا Observable |
| `prop_name` | `null` | نام فیلد مخفی فرم با مقدار JSON |
| `prop_isDisable` | `false` | غیرفعال و حذف از FormData |
| `prop_placeholder` | متن ترجمه‌شده | متن حالت خالی |
| `prop_menuSelector` | `null` | المنت DOM یا `CoreReactive.App` دلخواه به‌جای فیلد پیش‌فرض |
| `prop_allowClear` | `true` | فقط برای سازگاری؛ دکمهٔ پاک‌کردن آیکون نمایش داده نمی‌شود |

Props برچسب و ساختار استاندارد پروژه نیز پشتیبانی می‌شوند. رویداد `CHANGE` فقط هنگام تغییر مقدار با تأیید کاربر اجرا می‌شود؛ `componentArgs.VALUE` مقدار جدید و `dataArgs.PREVIOUS_VALUE` مقدار قبلی است. تغییر برنامه‌ای و تأیید مجدد مقدار یکسان رویداد تولید نمی‌کنند.

## بازکردن منو با المنت دلخواه

برای استفاده از منوی انتخاب با دکمه یا المنت خودتان، هنگام ساخت `prop_menuSelector` را بدهید. فیلد و پیش‌نمایش بستهٔ پیش‌فرض ساخته نمی‌شوند؛ محتوای selector را خودتان مدیریت می‌کنید. المنت به‌عنوان selector داخل کامپوننت قرار می‌گیرد؛ اگر از قبل در DOM باشد، به محل جدید منتقل می‌شود. تنها ریشهٔ کامپوننت را در محل موردنظر قرار دهید.

```ts
const selector = document.createElement("button");
selector.type = "button";
selector.textContent = "انتخاب آیکون";

const picker = InputIcon({
    prop_menuSelector: selector,
    prop_labelShow: false,
}, {
    CHANGE: (_event, _data, args) => {
        console.log(args.VALUE); // icon, size, primaryColor, secondaryColor
    },
});
document.body.appendChild(picker.getElement());
```

کلیک روی selector منو را باز می‌کند؛ تأیید و انصراف، تنظیم دو رنگ و اندازه و مقدار فرم مثل حالت معمول باقی می‌مانند. selector می‌تواند خروجی `getReactiveElement()` یک کامپوننت دیگر هم باشد. مالکیت و dispose کامپوننت خارجی با فراخواننده است.

### مثال با دکمهٔ کتابخانه

مثال «بازکردن با دکمه» با شناسهٔ `input_icon_custom_selector` در فهرست مثال‌های کامپوننت همین روش را با `ComponentButton` نشان می‌دهد:

```ts
const Button = await Framework.UI.Category.UI.Simples.Button.load();
const button = Button({prop_btnTitle: "انتخاب آیکون"});
const pickerWithButton = InputIcon({
    prop_labelShow: false,
    prop_menuSelector: button.getReactiveElement(),
}, {
    CHANGE: (_event, _data, args) => console.log(args.VALUE),
});
document.body.appendChild(pickerWithButton.getElement());

// پایان عمر نمونه؛ selector خارجی نیز باید آزاد شود:
// pickerWithButton.dispose();
// button.dispose();
```

با کلیک روی دکمه، منوی انتخاب باز می‌شود؛ نیازی به اتصال دستی رویداد کلیک نیست. دکمه جایگزین فیلد پیش‌فرض می‌شود و متن یا پیش‌نمایش آن با انتخاب آیکون خودکار تغییر نمی‌کند.

Enter، Space و ArrowDown منو را باز می‌کنند. کلیدهای جهت، Home و End فوکوس را در شبکه جابه‌جا می‌کنند؛ Enter و Space آیکون را انتخاب می‌کنند. جهت حرکت افقی با RTL هماهنگ است.

## راهنماهای مرتبط

- [انتخاب اندازه](./input-size.md)
- [انتخاب رنگ ساده](./input-color-simple.md)
- [منوی موقعیت‌دار](../../../basic/position/position-menu.md)

## لینک‌های مرتبط

### مستندات مصرف‌کننده

- [راهنمای lazy framework](../../../../README.md#lazy-loading)
- [فهرست کامپوننت‌ها](../../../README.md)
- [راهنمای component discovery برای MCP](../../../../../mcp/component-discovery.md)

### منابع MCP

- سند این کامپوننت: `component-manager://consumer-docs/consumer.components.fetch.inputs.v1.input-icon`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentInputIcon/props` |
| `methods` | `component-manager://source/components/componentInputIcon/methods` |
| `schemas` | `component-manager://source/components/componentInputIcon/schemas` |
| `main` | `component-manager://source/components/componentInputIcon/main` |
| `definition` | `component-manager://source/components/componentInputIcon/definition` |
