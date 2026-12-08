# Input Color Simple (`componentInputColorSimple`)

انتخاب یکی از ۱۶ رنگ ثابت در منوی ۴×۴، با نمونه‌رنگ، نام ترجمه‌شده و علامت انتخاب. کد HEX و دکمهٔ کپی در رابط نمایش داده نمی‌شوند. این کامپوننت در دستهٔ **Fetch → Inputs → V1** قرار دارد.

## ساخت با lazy API

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/bootstrap.css";
import "component-manager/styles.css";

const InputColorSimple = await Framework.UI.Category.UI.Fetch.Inputs.V1.InputColorSimple.load();
const color = InputColorSimple({
    prop_name: "labelColor",
    prop_labelTitle: "رنگ برچسب",
    prop_value: "#8b5cf6",
}, {
    CHANGE: (_event, dataArgs, componentArgs) => {
        console.log(componentArgs?.COLOR, dataArgs?.PREVIOUS_COLOR);
    },
});
document.body.appendChild(color.getElement());
// در پایان عمر نمونه: color.dispose();
```

## رفتار

انتخاب داخل منو موقت است؛ تأیید مقدار را ثبت می‌کند. لغو، Escape و کلیک بیرون، انتخاب موقت را کنار می‌گذارند. با `prop_confirmSelection: false` کلیک روی رنگ یا پاک‌کردن، مقدار را بلافاصله ثبت و منو را می‌بندد. انتخاب دوبارهٔ مقدار فعلی، رویداد `CHANGE` تولید نمی‌کند. تغییر برنامه‌ای مقدار یا Observable نیز بدون رویداد کاربر در نمایش اعمال می‌شود.

کد HEX کوتاه مانند `#FFF` به `#ffffff` تبدیل می‌شود. مقدار خارج از پالت حفظ شده و پیام خطا نشان داده می‌شود؛ به رنگ نزدیک تبدیل نمی‌شود و به‌عنوان مقدار معتبر فرم ارسال نمی‌شود. مقدار خالی `null` است. فیلد غیرفعال در `FormData` شرکت نمی‌کند.

## Props

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---|---|
| `prop_name` | `string \| null` | `null` | نام فیلد مخفی فرم |
| `prop_value` | `string \| null` | `null` | رنگ ثبت‌شده، با پشتیبانی از Observable |
| `prop_isDisable` | `boolean` | `false` | غیرفعال‌کردن انتخاب |
| `prop_placeholder` | `string \| null` | `null` | متن حالت خالی؛ پیش‌فرض ترجمه‌شده |
| `prop_showColorName` | `boolean` | `true` | نمایش نام رنگ |
| `prop_allowClear` | `boolean` | `true` | امکان انتخاب مقدار خالی |
| `prop_confirmSelection` | `boolean` | `true` | ثبت انتخاب با تأیید |
| `prop_hasRules` | `boolean` | `false` | فعال‌سازی اعتبارسنجی |
| `prop_listRules` | `ValidatorRule[]` | `[]` | قوانین استاندارد پروژه |
| `prop_msgRules` | `Record<string,string> \| null` | `null` | پیام قوانین |
| `prop_isAbsoluteRule` | `boolean` | `false` | نمایش شناور قوانین |

Props مربوط به برچسب از `ComponentLabelTraitDefinition` و Props پایهٔ ظاهر از `ComponentStructureTrait` پشتیبانی می‌شوند. اندازه‌ها و جهت از تنظیمات مشترک فریم‌ورک می‌آیند.

## پالت

| نام | HEX | نام | HEX |
|---|---|---|---|
| سفید | `#ffffff` | خاکستری | `#64748b` |
| مشکی | `#0f172a` | قرمز | `#ef4444` |
| نارنجی | `#f97316` | کهربایی | `#f59e0b` |
| زرد | `#eab308` | لیمویی | `#84cc16` |
| سبز | `#22c55e` | زمردی | `#10b981` |
| فیروزه‌ای | `#06b6d4` | آبی | `#3b82f6` |
| نیلی | `#6366f1` | بنفش | `#8b5cf6` |
| ارغوانی | `#d946ef` | صورتی | `#ec4899` |

## HELPER METHODS

متد اختصاصی عمومی ندارد؛ از `get`, `set`, `getElement`, `getReactiveElement` و `dispose` استفاده کنید.

## EVENTS

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| `CHANGE` | تغییر رنگ | فقط هنگام تغییر انتخاب ثبت‌شده توسط کاربر | `componentArgs.COLOR: string \| null`، `dataArgs.PREVIOUS_COLOR: string \| null` | `void` |

## صفحه‌کلید

Enter یا Space ورودی را باز می‌کند؛ ArrowDown نیز بازکردن و انتقال فوکوس به پالت را انجام می‌دهد. کلیدهای جهت، Home و End فوکوس را بین رنگ‌ها جابه‌جا می‌کنند؛ Enter یا Space رنگ را انتخاب می‌کند. Escape انتخاب موقت را لغو و فوکوس را به ورودی برمی‌گرداند. جهت افقی کلیدها با RTL هماهنگ است.

## راهنماهای مرتبط

- [فهرست کامپوننت‌ها](../../../README.md)
- [انتخاب رنگ کامل](./input-color.md)
- [منوی موقعیت‌دار](../../../basic/position/position-menu.md)

## لینک‌های مرتبط

این بخش مسیرهای قابل استفاده برای مطالعهٔ مستندات و دریافت metadata یا source نسخهٔ منتشرشده را نگه می‌دارد.

### مستندات مصرف‌کننده

- [راهنمای lazy framework](../../../../README.md#lazy-loading) — بارگذاری component و metadata مسیر.
- [فهرست کامپوننت‌ها](../../../README.md) — پیدا کردن راهنماهای مرتبط.
- [راهنمای component discovery برای MCP](../../../../../mcp/component-discovery.md) — قرارداد manifest و discovery.

### منابع MCP

- سند همین component: `component-manager://consumer-docs/consumer.components.fetch.inputs.v1.input-color-simple`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentInputColorSimple/props` |
| `methods` | `component-manager://source/components/componentInputColorSimple/methods` |
| `schemas` | `component-manager://source/components/componentInputColorSimple/schemas` |
| `main` | `component-manager://source/components/componentInputColorSimple/main` |
| `definition` | `component-manager://source/components/componentInputColorSimple/definition` |
