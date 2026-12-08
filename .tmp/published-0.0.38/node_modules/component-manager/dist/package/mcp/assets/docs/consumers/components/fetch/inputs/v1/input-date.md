# Input Date (`componentInputDate`)

`componentInputDate` انتخاب تاریخ میلادی یا شمسی را فراهم می‌کند. مقدار عمومی آن timestamp یونیکس بر حسب ثانیه است؛ مقدار فقط پس از زدن دکمهٔ تأیید ثبت می‌شود.

## دسته‌بندی

**Fetch Components → Inputs → V1** (`fetch → inputs → v1`)

## ساخت با lazy API

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const createInputDate = await Framework.UI.Category.UI.Fetch.Inputs.V1.InputDate.load();
const inputDate = createInputDate({
  prop_name: "publishedAt",
  prop_value: null,
  prop_type: null,
  prop_prevYears: 100,
  prop_nextYears: 25
}, {
  CHANGE: (_event, dataArgs, componentArgs) => {
    console.log("Accepted timestamp:", componentArgs?.VALUE);
    console.log("Selected date:", dataArgs?.DATE);
    console.log("Calendar:", dataArgs?.CALENDAR_TYPE);
  }
});

document.querySelector<HTMLElement>("#app")!.append(inputDate.getElement());
```

`prop_name` نام فیلد مخفی فرم است و timestamp تأییدشده را ارسال می‌کند. وقتی فیلتر فعال است، `prop_value: null` تاریخ امروز را در ورودی و تقویم انتخاب می‌کند. وقتی فیلتر غیرفعال است، مقدار `prop_value` برابر `null` می‌ماند.
در `componentCustomForm` می‌توانید عنوان این برچسب را با `field.label` تنظیم کنید؛ استفادهٔ مستقیم از کامپوننت همچنان عنوان ترجمه‌شدهٔ پیش‌فرض را نشان می‌دهد.

## Props

| Prop | نوع | پیش‌فرض | رفتار |
|---|---|---:|---|
| `prop_labelTitle` | `string \| null` | `null` | عنوان اختیاری برچسب؛ در حالت `null` عنوان ترجمه‌شدهٔ پیش‌فرض نمایش داده می‌شود. |
| `prop_status` | `boolean` | `true` | وضعیت چک‌باکس فیلتر تاریخ؛ با `false` ورودی غیرفعال و `prop_value` برابر `null` می‌شود؛ با فعال‌سازی دوباره مقدار قبلی بازمی‌گردد و اگر مقداری ذخیره نشده باشد، امروز انتخاب می‌شود |
| `prop_name` | `string \| null` | `null` | نام فیلد hidden فرم |
| `prop_value` | `number \| null` | `null` | timestamp یونیکس بر حسب ثانیه؛ در حالت فعال، `null` به timestamp امروز تبدیل می‌شود؛ در حالت غیرفعال `null` باقی می‌ماند. از `set("prop_value", value)` هم پشتیبانی می‌کند |
| `prop_initialValuePreset` | `InputDateValuePreset \| null` | `null` | اگر `prop_value` مقدار نداشته باشد، یک‌بار در زمان ساخت به timestamp تبدیل می‌شود. `prop_value` و خروجی‌ها همچنان عددی می‌مانند. |
| `prop_type` | `"gregorian" \| "solar" \| null` | `null` | تقویم را تعیین می‌کند؛ `null` در LTR میلادی و در RTL شمسی است |
| `prop_prevYears` | `number` | `100` | تعداد سال‌های گذشته در انتخاب‌گر سال |
| `prop_nextYears` | `number` | `25` | تعداد سال‌های آینده در انتخاب‌گر سال |
| `prop_iconShow` | `boolean` | `true` | نمایش آیکون تقویم در هدر |

`InputDateValuePreset` این مقدارها را می‌پذیرد: `CURRENT_YEAR_START`, `CURRENT_YEAR_END`, `CURRENT_SEASON_START`, `CURRENT_SEASON_END`, `CURRENT_MONTH_START`, `CURRENT_MONTH_END`, `CURRENT_WEEK_START`, `CURRENT_WEEK_END` و `TODAY`. برای مقدارهای فصل، سال و ماه، `prop_type` تقویم شمسی یا میلادی را تعیین می‌کند؛ اگر `null` باشد، همان قاعدهٔ جهت صفحه اعمال می‌شود. فصل برابر سه ماه تقویمی است. هفتهٔ شمسی از شنبه و هفتهٔ میلادی از یکشنبه شروع می‌شود. همهٔ مقدارها به‌صورت نیمه‌شب محلی همان روز به timestamp ثانیه‌ای تبدیل می‌شوند.

اگر `prop_value` عددی باشد، بر preset اولویت دارد. preset فقط هنگام ساخت کامپوننت بررسی می‌شود؛ تغییر بعدی `prop_initialValuePreset` مقدار انتخاب‌شده را عوض نمی‌کند.

## HELPER METHODS

این جدول متدهای اختصاصی‌ای را نشان می‌دهد که مصرف‌کننده مستقیماً روی نمونه فراخوانی می‌کند. متدهای عمومی مشترک مانند `get`, `set`, `getElement`, `getReactiveElement` و `dispose` در اینجا تکرار نمی‌شوند؛ callbackها در بخش EVENTS مستند شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| — | بدون متد کمکی اختصاصی | این کامپوننت متد helper اختصاصی برای فراخوانی مستقیم ندارد. | — | — |

## EVENTS

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| `CHANGE` | Date accepted | پس از تأیید تاریخ انتخاب‌شده اجرا می‌شود. | `componentArgs.VALUE`: timestamp ثانیه‌ای؛ `dataArgs.DATE`: شیء `Date`؛ `dataArgs.CALENDAR_TYPE`: `gregorian` یا `solar` | `void` |

انتخاب روز تا زمان تأیید در حالت پیش‌نویس می‌ماند. دکمهٔ لغو آن را دور می‌اندازد و مقدار قبلی را نگه می‌دارد. برای غیرفعال‌کردن تاریخ، `prop_status` را `false` کنید؛ در حالت فعال، مقدار `null` به امروز تبدیل می‌شود.

## نمونهٔ مقدار اولیه

```ts
const inputDate = createInputDate({
  prop_name: "createdAt",
  prop_value: Math.floor(Date.now() / 1000),
  prop_type: "gregorian"
});

document.querySelector<HTMLElement>("#app")!.append(inputDate.getElement());
```

## نمونهٔ تقویم شمسی

برای نمایش تقویم شمسی مستقل از جهت صفحه، `prop_type` را روی `"solar"` بگذارید:

```ts
const solarDate = createInputDate({
  prop_name: "persianDate",
  prop_value: Math.floor(Date.now() / 1000),
  prop_type: "solar",
  prop_prevYears: 80,
  prop_nextYears: 10
});

document.querySelector<HTMLElement>("#app")!.append(solarDate.getElement());
```

## نمونهٔ شروع از ابتدای ماه جاری

```ts
const monthFilter = createInputDate({
  prop_name: "monthFrom",
  prop_value: null,
  prop_type: "solar",
  prop_initialValuePreset: "current-month-start"
});

document.querySelector<HTMLElement>("#app")!.append(monthFilter.getElement());
```

## لینک‌های مرتبط

این بخش مسیرهای قابل استفاده برای مطالعهٔ مستندات و دریافت metadata یا source نسخهٔ منتشرشده را نگه می‌دارد.

### مستندات مصرف‌کننده

- [راهنمای lazy framework](../../../../README.md#lazy-loading) — بارگذاری component و metadata مسیر.
- [فهرست کامپوننت‌ها](../../../README.md) — پیدا کردن راهنماهای مرتبط.
- [راهنمای component discovery برای MCP](../../../../../mcp/component-discovery.md) — قرارداد manifest و discovery.

### منابع MCP

- سند همین component: `component-manager://consumer-docs/consumer.components.fetch.inputs.v1.input-date`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentInputDate/props` |
| `methods` | `component-manager://source/components/componentInputDate/methods` |
| `schemas` | `component-manager://source/components/componentInputDate/schemas` |
| `main` | `component-manager://source/components/componentInputDate/main` |
| `definition` | `component-manager://source/components/componentInputDate/definition` |
