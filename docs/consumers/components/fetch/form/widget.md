# Widget (`componentWidget`)

محتوای ثابت، پاسخ HTTP یا پاسخ controller را داخل قاب component نمایش می‌دهد؛ loading، پیام خطا و retry نیز در فرایند درخواست مدیریت می‌شوند.

## خلاصهٔ مصرف‌کننده

`component_widget` · slug: `widget` · نسخه: `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Fetch.Widget` · **Fetch Components → Form** (`fetch → form`). در facade فعلی مسیر مستقیم `Fetch.Widget` است.

```json
{"componentId":"component_widget","name":"componentWidget","version":"v1.0.0","slug":"widget","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Fetch.Widget","loadMethod":"load","methods":["BEFORE_FETCH","GET_RESPONSE","RESPONSE","RENDER_RESPONSE","RETRY_CLICK"]}
```

## دسته‌بندی

**Fetch Components → Form**
شناسه‌ها: `fetch → form`.

## استفاده با محتوای ثابت

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createWidget = await Framework.UI.Category.UI.Fetch.Widget.load();
const widget = createWidget({
  prop_layoutContent: "Widget content is rendered inside ComponentBorder.",
  prop_widgetWidth: "100%",
  prop_widgetHeight: "180px",
  prop_widgetStyles: {"min-height": "120px", padding: "1rem"}
});
document.querySelector<HTMLElement>("#app")!.append(widget.getElement());
```

برای controller باید `prop_controller` پاسخ معتبر `RequestState` برگرداند. برای HTTP از `prop_fetch: {url, data?, method?, headers?, contentType?}` استفاده کنید. `RETRY_CLICK` برای retry و `RESPONSE` برای دریافت پاسخ/داده است.

## کنترل زمان شروع

به‌صورت پیش‌فرض `prop_start: true` است و widget پس از ساخته‌شدن، منبع تنظیم‌شده را یک‌بار اجرا می‌کند. برای آماده‌سازی صفحه یا داده‌ها پیش از درخواست، `prop_start: false` قرار دهید؛ سپس هر زمان لازم بود مقدار را با `widget.get("prop_start")` بررسی کنید و `widget.fn_start()` را صدا بزنید. این متد prop را `true` می‌کند و controller یا درخواست HTTP را اجرا می‌کند؛ اگر هر دو تنظیم شده باشند، controller اولویت دارد. شروع اولیه فقط یک‌بار انجام می‌شود؛ تغییر prop پس از شروع، درخواست را متوقف یا دوباره اجرا نمی‌کند. برای درخواست مجدد از `widget.request()` یا retry استفاده کنید.

```ts
const widget = createWidget({
  prop_start: false,
  prop_fetch: {
    url: "/api/profile",
    method: "GET"
  }
});

document.querySelector<HTMLElement>("#app")!.append(widget.getElement());

// پس از آماده‌شدن داده‌ها یا وضعیت احراز هویت:
if (!widget.get("prop_start")) {
  await widget.fn_start();
}
```

## ارسال header در درخواست HTTP

برای درخواست خودکار، headerها را داخل `prop_fetch.headers` قرار دهید. این گزینه برای headerهایی مثل `Authorization` و `Accept` به `fetch` مرورگر فرستاده می‌شود:

```ts
const widget = createWidget({
  prop_fetch: {
    url: "/api/profile",
    method: "POST",
    contentType: "json",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      Accept: "application/json"
    },
    data: {profileId: 17}
  }
});
```

`headers` از نوع `HeadersInit` است. چون بدنهٔ درخواست با `FormData` ساخته می‌شود، `Content-Type` را دستی تنظیم نکنید؛ مرورگر باید مقدار و boundary مربوط به multipart را بسازد.

## HELPER METHODS

این جدول متدهای اختصاصی‌ای را نشان می‌دهد که مصرف‌کننده مستقیماً روی نمونه فراخوانی می‌کند. متدهای عمومی مشترک مانند `get`, `set`, `getElement`, `getReactiveElement` و `dispose` در اینجا تکرار نمی‌شوند؛ callbackها در بخش EVENTS مستند شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| `fn_start()` | شروع کنترل‌شده | controller یا درخواست HTTP تنظیم‌شده را شروع می‌کند. شروع اولیه یک‌بار انجام می‌شود؛ اگر منبعی تنظیم نشده باشد مقدار خالی برمی‌گرداند. | — | `Promise<TFetchRequestResult \| null \| void>` |
| `request(fetchConfig?: WidgetFetchConfig)` | ارسال درخواست دوباره | یک درخواست HTTP دیگر با تنظیمات داده‌شده (یا `prop_fetch` فعلی) ارسال می‌کند. | `fetchConfig?` | `Promise<TFetchRequestResult \| null>` |

## EVENTS

callbackها با امضای `(event, dataArgs, componentArgs)` اجرا می‌شوند. `dataArgs` دادهٔ رخداد و `componentArgs` مقادیر propهایی است که در تنظیم callback تعریف شده‌اند.

| Method | Title | Description | Args | Return |
|---|---|---|---|---|
| `BEFORE_FETCH` | پیش از درخواست | درست پیش از آغاز درخواست داده فراخوانی می‌شود. | `componentArgs.FETCH (تنظیمات درخواست)`<br>`dataArgs.REQUEST_DATA` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `GET_RESPONSE` | دریافت پاسخ | برای دریافت یا آماده‌سازی پاسخ درخواست فراخوانی می‌شود. | `dataArgs.PROMISE` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `RESPONSE` | رسیدن پاسخ | پس از دریافت پاسخ درخواست فراخوانی می‌شود. | `dataArgs.RESULT_EXP`<br>`dataArgs.RESPONSE`<br>`dataArgs.REQUEST_DATA` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |
| `RENDER_RESPONSE` | ساخت محتوای پاسخ | برای ساخت و بازگرداندن محتوای قابل نمایش از پاسخ موفق فراخوانی می‌شود. | `dataArgs.RESULT_EXP`<br>`dataArgs.RESPONSE`<br>`dataArgs.REQUEST_DATA` | `WidgetResponseContent`؛ اگر `null` برگردد، مسیر پیش‌فرض نمایش پاسخ اجرا می‌شود. |
| `RETRY_CLICK` | تلاش دوباره | پس از کلیک برای تکرار درخواست فراخوانی می‌شود. | `dataArgs.FETCH` | `void`؛ مقدار برگشتی استفاده نمی‌شود. |

## Propهای اصلی

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_layoutContent` | محتوای قابل‌رندر | `null` | محتوای اولیهٔ widget. |
| `prop_widgetWidth` / `prop_widgetHeight` | `string \| null` | `null` | اندازهٔ frame محتوا. |
| `prop_widgetMinHeight` | `string \| null` | `null` | کمینهٔ ارتفاع. |
| `prop_widgetStyles` | `Record<string,string>` | `{"min-height":"80px"}` | styleهای محتوا. |
| `prop_start` | `boolean` | `true` | شروع خودکار منبع درخواست؛ با `false` شروع را تا فراخوانی `widget.fn_start()` عقب می‌اندازد. |
| `prop_fetch` | `{url; data?; method?; headers?; contentType?}` | `{url:"", data:null}` | تنظیم HTTP خودکار. |
| `prop_controller` | controller یا handler | `null` | درخواست controller؛ باید RequestState برگرداند. |
| `prop_showSuccessMessages` | نمایش پیام موفقیت | `false` | پیام‌های پاسخ موفق را نمایش می‌دهد. پیام‌های خطا و سیاست `app.errors.showPage` مستقل از این prop هستند. |
| `prop_requestData` | `unknown` | `null` | دادهٔ ورودی در چرخهٔ controller. |
| `prop_btnMore_show` | `boolean` | `false` | نمایش دکمهٔ more. |

## دریافت و پردازش JSON پاسخ

برای تبدیل JSON سرور به محتوای ویجت، از `RENDER_RESPONSE` استفاده کنید. این متد همان داده‌های پاسخ را دریافت می‌کند و باید یک محتوای قابل‌رندر، مانند `ReactiveElement`، برگرداند. `RESPONSE` را برای کارهای جانبی مثل ثبت لاگ نگه دارید؛ مقدار برگشتی آن محتوای ویجت نمی‌شود.

```ts
import {Framework as CoreFramework} from "component-manager";
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

type ProfileResponse = {
  status: boolean;
  messages: string[];
  data: {
    profile: {id: number; name: string};
    content?: string;
  };
  resultExp?: {id: number; name: string};
};

const createWidget = await Framework.UI.Category.UI.Fetch.Widget.load();
const widget = createWidget(
  {
    prop_fetch: {
      url: "/api/profile",
      method: "POST",
      contentType: "json",
      data: {profileId: 17}
    }
  },
  {
    RESPONSE: (_event, {RESPONSE, REQUEST_DATA}) => {
      console.info("Full server response:", RESPONSE);
      console.info("Request data:", REQUEST_DATA);
    },
    RENDER_RESPONSE: (_event, {RESULT_EXP, RESPONSE}) => {
      const json = RESPONSE as ProfileResponse;
      console.info("Result expression:", RESULT_EXP);

      return CoreFramework.Reactive.App.section({
        className: ["d-flex", "flex-column", "gap-2"],
        children: [
          CoreFramework.Reactive.App.b({children: [json.data.profile.name]}),
          CoreFramework.Reactive.App.p({children: [`Profile ID: ${json.data.profile.id}`]})
        ]
      });
    }
  }
);

document.querySelector<HTMLElement>("#app")!.append(widget.getElement());
```

نمونهٔ JSON متناظر سرور:

```json
{
  "status": true,
  "messages": ["پروفایل دریافت شد."],
  "data": {
    "profile": {"id": 17, "name": "Sara"}
  },
  "resultExp": {"id": 17, "name": "Sara"}
}
```

`status` و `messages` وضعیت پاسخ را مشخص می‌کنند. پیام‌های موفق فقط وقتی `prop_showSuccessMessages: true` باشد در ویجت دیده می‌شوند؛ پیام‌های خطا همچنان نمایش داده می‌شوند. این تنظیم از `app.errors.showPage` مستقل است؛ `showPage` فقط نمایش خطاهای پرتاب‌شده از نوع `FrameworkError` را کنترل می‌کند. خروجی غیرتهی `RENDER_RESPONSE` محتوای پاسخ را در بدنهٔ ویجت قرار می‌دهد. اگر این متد تعریف نشده باشد یا `null` برگرداند، مسیرهای موجود مثل `data.content` و `source` بررسی می‌شوند. اگر `resultExp` در JSON باشد، `RESULT_EXP` مقدار آن است؛ در پاسخ HTTP با وضعیت `404`، بدنهٔ JSON parse نمی‌شود و `RESPONSE` و `RENDER_RESPONSE` اجرا نمی‌شوند؛ ویجت کد 404 را نمایش می‌دهد.

## مثال ثبت‌شده

### Default (`component_widget_default`)

مثال داخلی به controller آزمایشی `testConnect` وابسته است؛ چون آن controller عمومی نیست، این نسخه رفتار بصری مثال را با محتوای ثابت قابل‌اجرا نگه می‌دارد:

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";
const createWidget = await Framework.UI.Category.UI.Fetch.Widget.load();
const widget = createWidget({
  prop_layoutContent: "Widget content is rendered inside ComponentBorder.",
  prop_widgetWidth: "100%",
  prop_widgetHeight: "180px",
  prop_widgetStyles: {"min-height": "120px", padding: "1rem"},
  prop_componentBorderClass: ["shadow-sm", "position-relative"]
});
document.querySelector<HTMLElement>("#app")!.append(widget.getElement());
```

## منابع

- [Lazy framework](../../../README.md#lazy-loading) · [Controllers](../../../controllers/README.md) · [Component discovery](../../../../mcp/component-discovery.md)

## Propهای تکمیلی

این جدول propهای مصرف‌کننده‌ای را فهرست می‌کند که در توضیحات و مثال‌های قبلی این راهنما نیامده‌اند.

| Prop | عنوان | نوع | توضیح |
|---|---|---|---|
| `selector` | سلکتور | string \| null | سلکتور عنصر هدف برای جای‌گذاری کامپوننت |
| `append` | افزودن به عنصر هدف | boolean | اگر فعال باشد، کامپوننت به عنصر هدف اضافه می‌شود؛ در غیر این صورت محتوای عنصر هدف را جایگزین می‌کند. |
| `classList` | کلاس‌های کامپوننت | string[] | فهرست کلاس‌های CSS اعمال‌شده روی عنصر اصلی کامپوننت. |
| `styles` | استایل‌های کامپوننت | Record<string, any> | استایل‌های CSS اعمال‌شده روی عنصر اصلی کامپوننت. |
| `prop_show` | نمایش | boolean | وضعیت نمایش یا مخفی‌بودن کامپوننت. |
| `prop_structureClass` | کلاس‌های ساختار | string[] | فهرست کلاس‌های CSS اعمال‌شده روی لایهٔ ساختاری کامپوننت. |
| `prop_structureStyles` | استایل‌های ساختار | Record<string, any> | استایل‌های CSS اعمال‌شده روی لایهٔ ساختاری کامپوننت. |
| `prop_workflowChildName` | نام فرزند workflow | string \| null | نام پایدار این نمونه در workflow والد؛ در slot نام‌دار می‌تواند از نام slot گرفته شود. |
| `prop_widgetClass` | کلاس‌های ساختار ویجت | string[] | کلاس‌های ساختاری قدیمی که به ساختار ComponentBorder منتقل می‌شوند |
| `prop_btnMore_icon` | آیکون بیشتر | UiIcons.IIconDefinition \| null | آیکونی که برای اقدام لینک اختیاری نمایش داده می‌شود |
| `prop_btnMore_link` | لینک بیشتر | string \| null | آدرس اختیاری که با کلیک روی آیکون باز می‌شود |
| `prop_componentBorderSelector` | سلکتور | string \| null | سلکتور عنصر هدف برای جای‌گذاری کامپوننت |
| `prop_componentBorderAppend` | افزودن | boolean | اگر فعال باشد، کامپوننت به عنصر هدف اضافه می‌شود، در غیر این صورت جایگزین می‌کند |
| `prop_componentBorderClassList` | کلاس‌ها | string[] | لیست کلاس‌های CSS اعمال شده روی کامپوننت |
| `prop_componentBorderElementStyles` | استایل‌ها | Record<string, any> | استایل‌های CSS اعمال شده روی کامپوننت |
| `prop_componentBorderShow` | نمایش | boolean | وضعیت نمایش یا مخفی بودن کامپوننت |
| `prop_componentBorderStructureClass` | کلاس‌های ساختار | string[] \| null | لیست کلاس‌های CSS اعمال شده روی لایه ساختار |
| `prop_componentBorderStructureStyles` | استایل‌های ساختار | Record<string, string> \| null | استایل‌های CSS اعمال شده روی لایه ساختار |
| `prop_componentBorderContentSize` | اندازه محتوا | UtilConst.Sizes | اندازه استاندارد محتوا |
| `prop_componentBorderContentColor` | رنگ محتوا | string \| null | رنگ متن محتوا |
| `prop_componentBorderContentColorHover` | رنگ محتوا (hover) | string \| null | رنگ متن محتوا در حالت hover |
| `prop_componentBorderContentBackgroundColor` | رنگ پس‌زمینه محتوا | string \| null | رنگ پس‌زمینه محتوای داخل حاشیه |
| `prop_componentBorderContentBackgroundColorHover` | رنگ پس‌زمینه محتوا (hover) | string \| null | رنگ پس‌زمینه محتوا در حالت hover |
| `prop_componentBorderColor` | رنگ حاشیه | string \| null | رنگ حاشیه اصلی |
| `prop_componentBorderColorHover` | رنگ حاشیه (hover) | string \| null | رنگ حاشیه در حالت hover |
| `prop_componentBorderClass` | کلاس حاشیه | string[] | کلاس‌های CSS اضافی حاشیه |
| `prop_componentBorderStyles` | استایل حاشیه | Record<string, string> | استایل‌های CSS اضافی حاشیه |
| `prop_componentBorderType` | نوع حاشیه | BorderTypes | نوع خط حاشیه: solid یا dashed |
| `prop_componentBorderOpacity` | شفافیت حاشیه | number \| null | درصد شفافیت حاشیه (0-100) |
| `prop_componentBorderArrowType` | نوع فلش | ArrowTypes \| null | جهت فلش حاشیه: top، right، bottom یا left |
| `prop_componentBorderArrowWidth` | عرض فلش | number | عرض فلش حاشیه به پیکسل |
| `prop_componentBorderArrowPosition` | موقعیت فلش | string \| null | موقعیت فلش روی حاشیه |
| `prop_componentBorderMinWidth` | حداقل عرض | string \| null | حداقل عرض حاشیه |
| `prop_componentBorderWidth` | عرض | string \| null | عرض حاشیه |
| `prop_componentBorderTopLeftRadiusHas` | گوشه بالا-چپ | boolean | فعال بودن radius گوشه بالا-چپ |
| `prop_componentBorderTopRightRadiusHas` | گوشه بالا-راست | boolean | فعال بودن radius گوشه بالا-راست |
| `prop_componentBorderBottomLeftRadiusHas` | گوشه پایین-چپ | boolean | فعال بودن radius گوشه پایین-چپ |
| `prop_componentBorderBottomRightRadiusHas` | گوشه پایین-راست | boolean | فعال بودن radius گوشه پایین-راست |
| `prop_componentBorderTopHas` | حاشیه بالا | boolean | فعال بودن حاشیه بالا |
| `prop_componentBorderRightHas` | حاشیه راست | boolean | فعال بودن حاشیه راست |
| `prop_componentBorderBottomHas` | حاشیه پایین | boolean | فعال بودن حاشیه پایین |
| `prop_componentBorderLeftHas` | حاشیه چپ | boolean | فعال بودن حاشیه چپ |

## لینک‌های مرتبط

این بخش مسیرهای قابل استفاده برای مطالعهٔ مستندات و دریافت metadata یا source نسخهٔ منتشرشده را نگه می‌دارد.

### مستندات مصرف‌کننده

- [راهنمای lazy framework](../../../README.md#lazy-loading) — بارگذاری component و metadata مسیر.
- [فهرست کامپوننت‌ها](../../README.md) — پیدا کردن راهنماهای مرتبط.
- [راهنمای component discovery برای MCP](../../../../mcp/component-discovery.md) — قرارداد manifest و discovery.

### منابع MCP

- سند همین component: `component-manager://consumer-docs/consumer.components.fetch.form.widget`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

### Snapshot سورس نسخه

سورس زیر از snapshot همان نسخهٔ package خوانده می‌شود و به فایل داخلی checkout وابسته نیست.

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentWidget/props` |
| `methods` | `component-manager://source/components/componentWidget/methods` |
| `schemas` | `component-manager://source/components/componentWidget/schemas` |
| `main` | `component-manager://source/components/componentWidget/main` |
| `definition` | `component-manager://source/components/componentWidget/definition` |
