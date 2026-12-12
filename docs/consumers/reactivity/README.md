# ReactiveElement و Observable برای مصرف‌کننده

از `ReactiveElement` برای ساختن عنصرهای DOM و از `Observable` برای نگهداری state و واکنش به تغییر آن استفاده کنید. هر دو از ورودی اصلی `component-manager` در دسترس‌اند؛ `component-manager/consumer` فقط APIهای برنامه و registryها را می‌دهد و ورودی‌های `component-manager/lazy/*` برای بارگذاری کامپوننت‌ها و آیکون‌ها هستند.

## واردکردن API

```ts
import {Framework} from "component-manager";

const {Reactive, Observable, Config, OptionsStd} = Framework;
```

`Reactive.App` کلاس `ReactiveElement` را در اختیار می‌گذارد و متدهای سازندهٔ HTML و SVG دارد. `Observable.App<T>` برای stateهای واکنشی و `Observable.Scope` برای آزادکردن وابستگی‌های مشتق‌شده استفاده می‌شوند.

این ورودی API کامل و eager فریم‌ورک است. اگر فقط کامپوننت‌های آماده لازم دارید، از loaderهای lazy استفاده کنید تا به‌جای ساخت دستی DOM، همان کامپوننت‌ها را بارگذاری کنید.

## ساخت Observable

یک Observable مقدار فعلی را نگه می‌دارد. `get()` مقدار را می‌خواند، `set()` آن را عوض می‌کند و `subscribe()` برای تغییرها callback اجرا می‌کند و تابع لغو اشتراک را برمی‌گرداند:

```ts
const count = new Observable.App(0);

const unsubscribe = count.subscribe(value => {
  console.log("Count:", value);
});

count.set(count.get() + 1); // logs: Count: 1
unsubscribe();
```

`set()` وقتی مقدار با مقدار فعلی برابر باشد callbackها را دوباره اجرا نمی‌کند. برای تبدیل یک مقدار یا محاسبهٔ مقدار مشتق‌شده می‌توان از `map()` و `Observable.App.computed()` استفاده کرد:

```ts
const unitPrice = new Observable.App(12);
const quantity = new Observable.App(2);
const scope = new Observable.Scope();

const total = Observable.App.computed(
  (price: number, count: number) => price * count,
  [unitPrice, quantity],
  scope
);

console.log(total.get()); // 24
quantity.set(3);
console.log(total.get()); // 36

scope.dispose(); // اشتراک‌های computed با ورودی‌هایش را آزاد می‌کند
```

پارامتر `scope` اختیاری است. برای `map()` و `computed()` که در یک بخش موقت ساخته می‌شوند، یک scope بدهید و هنگام پایان عمر آن بخش `dispose()` را صدا بزنید. برای اشتراک مستقیمی که با `subscribe()` ساخته‌اید، تابع برگشتی را اجرا کنید.

## تغییرات گروهی با batch

`Observable.App.batch(fn)` چند تغییر همگام را جمع می‌کند تا محاسبات مشترک، مقادیر نهایی ورودی‌ها را دریافت کنند. این API اختیاری است؛ بیرون آن، `set()` و واکنش‌ها همچنان همگام اجرا می‌شوند:

```ts
const price = new Observable.App(12);
const count = new Observable.App(2);
const scope = new Observable.Scope();
const total = Observable.App.computed((p, n) => p * n, [price, count], scope);

Observable.App.batch(() => {
  price.set(20);
  count.set(3);
  console.log(price.get()); // 20: منبع بلافاصله تغییر می‌کند
  console.log(total.get()); // 24: derived موجود هنوز flush نشده است
});
console.log(total.get()); // 60: یک اجرای محاسبه با مقادیر نهایی
scope.dispose();
```

- batch تو‌در‌تو در پایان بیرونی‌ترین فراخوانی تخلیه می‌شود و مقدار برگشتی تابع را برمی‌گرداند. مقدار اولیهٔ derived جدید داخل batch فوراً محاسبه می‌شود.
- محاسبات با توجه به عمق وابستگی‌های صریح اجرا می‌شوند؛ کارهای هم‌اولویت به ترتیب ورود به صف‌اند و subscriberهای عادی پس از محاسبات مشتق‌شده اجرا می‌شوند. وابستگی پنهان در mapper یا هماهنگی چند نسخهٔ مستقل runtime تضمین نمی‌شود.
- rollback وجود ندارد. با خطای بدنه هم صف تخلیه می‌شود؛ خطای یک کار مانع کارهای مستقل نیست. خطای بدنه بر اولین خطای صف اولویت دارد و سپس بازپرتاب می‌شود.
- unsubscribe یا dispose کردن scope پیش از تخلیه، اجرای کار مربوط را لغو می‌کند. نوشتن مجدد از callback می‌تواند محاسبه را دوباره صف کند؛ تضمین حذف اجرای تکراری برای گراف ثابت و بدون چنین نوشتنی است.
- batch به microtask یا animation frame وابسته نیست. تابع async فقط تا اولین `await` در batch قرار دارد؛ برای تغییرات پس از await یک batch جدا بسازید.

لازم نیست برای بهره‌گرفتن از بهینه‌سازی متن یا انتخاب جدول، خودتان batch اضافه کنید. این ابزار برای تغییرات گروهی برنامهٔ مصرف‌کننده است.

## ساخت و چیدن عنصرها

سازنده‌های پرکاربرد مانند `div`، `section`، `button`، `input`، `span` و `p` از `Reactive.App` در دسترس‌اند. `children` می‌تواند متن، DOM node، یک ReactiveElement، آرایه‌ای از این موارد یا Observable باشد:

```ts
const count = new Observable.App(0);

const countLabel = Reactive.App.p({
  className: ["counter-value"],
  children: ["Current count: ", count]
});

const incrementButton = Reactive.App.button({
  attrs: {type: "button"},
  children: ["Add one"],
  on: {
    click: () => count.set(count.get() + 1)
  }
});

const view = Reactive.App.section({
  className: ["counter"],
  children: [countLabel, incrementButton]
});

document.querySelector<HTMLElement>("#app")!.append(view.getElement());
```

با هر `count.set(...)`، فقط محتوای محدوده‌ای که Observable در آن قرار گرفته به‌روز می‌شود؛ لازم نیست کل صفحه را دوباره بسازید. برای عنصرهایی که با یک نام tag خاص لازم دارید از `Reactive.App.create("tag-name", options)` استفاده کنید. سازنده‌های `svg`, `svgPath`, `svgText` و موارد مشابه برای namespace مربوط به SVG هستند.

اگر خروجی مستقیم Observable رشتهٔ ساده یا عدد باشد، به‌روزرسانی بعدیِ متن همان Text node را نگه می‌دارد و فقط مقدارش را عوض می‌کند؛ رشتهٔ خالی هم متن است. `null`، `undefined` و boolean خروجی خالی‌اند. آرایه، کامپوننت و رشتهٔ HTML از مسیر عمومی عبور می‌کنند؛ HTML با این بهینه‌سازی sanitize نمی‌شود. رشته‌های شبیه HTML در SVG text همچنان متن literal هستند. این رفتار تطبیق عمومی لیست‌ها با key یا حفظ نود هنگام تغییر ساختار نیست.

## لیست با کلید ثابت

`Reactive.App.keyed(source, {key, create}, ownerScope)` یک محدودهٔ مستقل در `children` می‌سازد. `create` فقط برای کلید جدید اجرا می‌شود و باید یک Element تازه و جدا از DOM برگرداند. آرگومان‌های آن، Observable مقدار آیتم، Observable موقعیت و scope مستقل همان آیتم هستند:

```ts
const scope = new Observable.Scope();
const items = new Observable.App([{id: "a", title: "First"}]);
const list = Reactive.App.div({
  children: Reactive.App.keyed(items, {
    key: item => item.id,
    create: (item, index, itemScope) => {
      const row = document.createElement("p");
      const update = () => {
        row.textContent = `${index.get() + 1}. ${item.get().title}`;
      };
      update();
      item.subscribe(update, itemScope);
      index.subscribe(update, itemScope);
      return row;
    },
  }, scope),
});
document.body.append(list.getElement());
items.set([{id: "b", title: "New"}, {id: "a", title: "Updated"}]);
// هنگام پایان عمر محدوده:
scope.dispose();
list.remove();
```

کلید، رشته یا عدد محدود و در هر لیست یکتا است؛ عدد `1` و رشتهٔ `"1"` متفاوت‌اند. کلید تکراری یا نامعتبر پیش از تغییر DOM و منابع آیتم‌های قبلی خطا می‌دهد؛ مقدار منبع rollback نمی‌شود و می‌توان با آرایهٔ معتبر بعدی ادامه داد. تغییر آیتم با همان key نود را حفظ می‌کند؛ `item` و `index` با batch به مقدار نهایی می‌رسند. برای تغییر محتوا object/array تازه بدهید؛ تغییر درجا بدون `set` اعلان نمی‌شود. با حذف آیتم scope آن dispose و نود جدا می‌شود؛ بازگشت همان کلید یک آیتم تازه می‌سازد.

scope مالک الزامی است و هر descriptor فقط یک بار مستقیماً در children یا آرایهٔ ثابت children قابل mount است؛ آن را خروجی یک Observable عمومی یا محدودهٔ موقت شرطی قرار ندهید. حذف خام DOM مالک را dispose نمی‌کند. subscriptionها، listenerهای native و dispose کامپوننت‌های ساخته‌شده را صریحاً به `itemScope` وصل کنید؛ برای نمونه `itemScope.track(() => component.dispose())`. bindingهای خود ReactiveElement به‌طور عمومی به این scope منتقل نمی‌شوند.

در مرورگر دارای `moveBefore`، جابه‌جایی نود متصل از مسیر حفظ state انجام می‌شود. در مسیر `insertBefore`، فوکوس و selection ورودی/textarea باقی‌مانده بازیابی می‌شوند، ولی blur/focus ممکن است رخ دهند؛ حفظ selection محتوای contenteditable، IME یا state تمام انواع المان تضمین نمی‌شود. خطای factory، scopeهای تازه را آزاد می‌کند و لیست قبلی را نگه می‌دارد؛ خطای subscriber یا DOM پس از شروع commit rollback ندارد. دستکاری خارجی محدوده و نوشتن بازگشتی در source هنگام render پشتیبانی نمی‌شوند. این API اختیاری است و جدول یا آرایه‌های Observable موجود را خودکار keyed نمی‌کند.

## اتصال state به ورودی، ویژگی و style

گزینه‌های `propsBind`، `attrsBind`، `stylesBind` و `classBind` مقدارهای Observable را به DOM وصل می‌کنند. نمونهٔ زیر مقدار input، متن پیش‌نمایش، رنگ و class را با state همگام نگه می‌دارد:

```ts
const name = new Observable.App("");
const textColor = new Observable.App("#245a78");
const stateClass = new Observable.App<string[]>(["is-empty"]);

const input = Reactive.App.input({
  attrs: {type: "text", placeholder: "Your name"},
  propsBind: {value: name},
  on: {
    input: event => {
      const value = (event.currentTarget as HTMLInputElement).value;
      name.set(value);
      stateClass.set(value ? ["has-value"] : ["is-empty"]);
    }
  }
});

const preview = Reactive.App.p({
  children: [name.map(value => value || "Your name")],
  stylesBind: {color: textColor},
  classBind: [stateClass]
});

const form = Reactive.App.div({children: [input, preview]});
document.querySelector<HTMLElement>("#app")!.append(form.getElement());
```

در `attrsBind`، مقدار `false` یا `null` ویژگی را حذف می‌کند. `stylesBind` می‌تواند یک map از نام style به Observable یا یک Observable شامل کل map باشد. `classBind` آرایه‌ای از Observableها می‌گیرد که هرکدام رشته یا آرایهٔ نام class می‌دهند.

### اتصال تنظیمات فریم‌ورک به style

اگر style باید با تغییر تنظیم استانداردی مثل `SizeName` به‌روز شود، تنظیم را به‌عنوان ورودی `Observable.App.computed()` بدهید و Observable حاصل را به `stylesBind` وصل کنید. این همان الگوی کامپوننت‌هایی مثل `ComponentBorder` است؛ لازم نیست برای هر عنصر یک اشتراک دستی بسازید:

```ts
const scope = new Observable.Scope();
const sizeName = Config.Settings.SizeName.observable();

const marginBottom = Observable.App.computed(
  size => OptionsStd.Group.Margin.createCssStyles({
    [OptionsStd.Group.Margin.Direction.BOTTOM]: size,
  }).marginBottom ?? "",
  [sizeName],
  scope
);

const heading = Reactive.App.section({
  className: ["d-block"],
  styles: {width: "50%"},
  stylesBind: {marginBottom},
  children: ["Heading content"]
});

document.querySelector<HTMLElement>("#app")!.append(heading.getElement());

// هنگام پایان عمر بخشی که heading را ساخته است:
scope.dispose();
```

`Config.Settings.SizeName.observable()` مقدار جاری و تغییرهای بعدی تنظیم را فراهم می‌کند؛ `computed()` مقدار CSS را دوباره می‌سازد و `stylesBind` آن را روی عنصر اعمال می‌کند. برای مثال، با اجرای `app.config.Settings.SizeName.set(app.config.Sizes.L)`، همین style هم دوباره محاسبه می‌شود، چون facade مصرف‌کننده و `Framework.Config` به تنظیم runtime مشترک وصل‌اند.

این نمونه از ورودی اصلی `component-manager` و namespace عمومی `Framework.Config` استفاده می‌کند. facade سبک `app.config.Settings.SizeName` در `component-manager/consumer` متدهای `get()`, `set()` و `subscribe()` دارد، اما خودش Observable نیست و مستقیماً به `stylesBind` داده نمی‌شود. اگر از facade استفاده می‌کنید، برای خواندن یا تغییر مقدار از همان API استفاده کنید؛ برای binding مستقیم به `stylesBind` از Observable عمومی فریم‌ورک کمک بگیرید.

هر `computed()` موقتی را به `Observable.Scope` مربوط به طول عمر همان بخش وصل کنید و هنگام پایان آن بخش `scope.dispose()` را اجرا کنید. `element.remove()` به‌تنهایی scope یا وابستگی‌های Observable را آزاد نمی‌کند.

## گزینه‌های ReactiveElement

| گزینه | کاربرد |
|---|---|
| `children` | متن، node، ReactiveElement، Observable، آرایه یا تابعی که فرزندها را برمی‌گرداند. |
| `attrs` / `attrsBind` | تنظیم ویژگی‌های HTML به‌صورت ثابت یا واکنشی. |
| `props` / `propsBind` | تنظیم propertyهای DOM، مانند `value` در input. |
| `className` / `classBind` | تنظیم classها به‌صورت ثابت یا واکنشی. |
| `styles` / `stylesBind` | تنظیم styleهای inline به‌صورت ثابت یا واکنشی. |
| `on` | اتصال handlerهای رویداد DOM مانند `click` و `input`. |
| `getElement()` | دریافت عنصر DOM برای افزودن به صفحه یا تحویل به API دیگر. |
| `getReactiveElement()` | دریافت خود نمونه برای استفاده به‌عنوان فرزند ReactiveElement دیگر. |

## وضعیت‌های hover، focus و active

`element.hover`، `element.focus` و `element.active` Observableهای boolean هستند. هرکدام در اولین دسترسی ساخته می‌شود و در خواندن‌های بعدی همان نمونه را برمی‌گرداند؛ المان نمایشی که از این ویژگی‌ها استفاده نمی‌کند، Observable وضعیت نمی‌سازد. رویدادهای پیش از اولین خواندن نیز ثبت می‌شوند؛ اولین `element.hover.get()` داخل callback ورود ماوس مقدار `true` دارد. انتساب Observable جایگزین همچنان پشتیبانی می‌شود.

listenerها پیش از callbackهای مصرف‌کننده ثبت می‌شوند؛ focus/blur در HTML به‌صورت capture هستند و برای SVG ثبت نمی‌شوند تا شکل‌های SVG ناخواسته focusable نشوند. تعداد ثبت listenerها کاهش نیافته، ولی رویدادهای هر وضعیت یک handler مشترک دارند. این کاهش تخصیص منابع، تضمین سریع‌ترشدن ساخت اولیهٔ صفحه نیست.

## چرخهٔ عمر

`subscribe()` تابع لغو اشتراک برمی‌گرداند. آن را هنگام پایان عمر listener اجرا کنید. برای وابستگی‌های `map()` و `computed()` از `Observable.Scope` استفاده کنید و در پایان `scope.dispose()` را صدا بزنید. `element.remove()` عنصر را از DOM جدا می‌کند؛ برای subscriptionهایی که خودتان ساخته‌اید همچنان باید unsubscribe یا dispose انجام دهید.

```ts
const scope = new Observable.Scope();
const source = new Observable.App("ready");
const upperCase = source.map(value => value.toUpperCase(), scope);

console.log(upperCase.get()); // READY
scope.dispose();
```

## نکته‌های استفاده

- متن‌های قابل‌اعتماد را به‌صورت string در `children` قرار دهید؛ برای محتوای HTML نامطمئن از stringهای markupمانند استفاده نکنید.
- این API عنصر DOM می‌سازد و با کامپوننت‌های lazy یکی نیست. برای کامپوننت‌های کتابخانه، از `component-manager/lazy/framework` استفاده کنید.
- اگر در همان برنامه از `Consumer.create()` و workflow رویداد استفاده می‌کنید، stateهای Observable و event workflow دو ابزار جدا هستند؛ برای ارتباط eventها از runtime برنامه یعنی `app.events` استفاده کنید.

## راهنماهای مرتبط

- [شروع مصرف‌کننده](../README.md)
- [رویدادها و Workflow](../event/README.md)
- [کامپوننت‌های آماده](../components/README.md)
- [Utilهای مصرف‌کننده](../util/README.md)
- [دامنه و نتایج بهینه‌سازی رندر](../render-performance.md)
