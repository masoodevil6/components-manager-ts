# Window (`componentWindow`)

یک پنجرهٔ شناور با header، body و footer اختیاری می‌سازد. نمایش اولیه با `prop_isVisible` کنترل می‌شود و مصرف‌کننده می‌تواند با `call_open()` و `call_close()` آن را باز و بسته کند.

## خلاصهٔ مصرف‌کننده

`component_window` · slug: `window` · نسخهٔ `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Contents.Window` · **Content Components → Windows** (`contents → windows`).

```json
{"componentId":"component_window","name":"componentWindow","version":"v1.0.0","slug":"window","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Contents.Window","loadMethod":"load","methods":["CLOSE","OPEN","RESIZE","MINIMIZE","CLICK_WINDOW","CLICK_OVERLAY","ACCEPT","CANCEL"]}
```

## دسته‌بندی

**Content Components → Windows**
شناسه‌ها: `contents → windows`.

## استفادهٔ پایه

`prop_content` متن body را می‌گیرد. اگر body یا header پیچیده لازم دارید، آن را با API عمومی همان جزء و به شکل `CoreReactive.App` بسازید؛ این نمونه عمداً فقط از رشته استفاده می‌کند.

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const createWindow = await Framework.UI.Category.UI.Contents.Window.load();
const openButton = document.querySelector<HTMLButtonElement>("#open-window")!;

openButton.addEventListener("click", () => {
  const popup = createWindow({
    prop_title: "Account details",
    prop_content: "The account settings are ready to review.",
    prop_windowWidth: 500,
    prop_windowHeight: 300,
    prop_isVisible: false
  }, {
    CLOSE: () => console.info("Window closed")
  });

  document.body.append(popup.getElement());
  popup.call_open();
});
```

## رویدادها و Propها

callbackها در آرگومان دوم factory قرار می‌گیرند. رویدادهای این کامپوننت payload اختصاصی ندارند.

| رویداد | زمان اجرا |
|---|---|
| `OPEN` / `CLOSE` | پنجره باز یا بسته می‌شود. |
| `RESIZE` / `MINIMIZE` | کاربر کنترل تغییر اندازه یا کوچک‌کردن را می‌زند. |
| `CLICK_WINDOW` / `CLICK_OVERLAY` | داخل پنجره یا روی لایهٔ پشت آن کلیک می‌شود. |
| `ACCEPT` / `CANCEL` | دکمهٔ مربوطه در footer انتخاب می‌شود. |

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_title`, `prop_content` | `string` | `""` | عنوان و متن body. |
| `prop_header`, `prop_body`, `prop_footer` | محتوای reactive یا `string \| null` | `null` | جایگزینی محتوای بخش‌ها؛ مقدار `prop_body` بر `prop_content` اولویت دارد. |
| `prop_isVisible`, `prop_isFullSize` | `boolean` | `false` | نمایش اولیه و اندازهٔ تمام‌صفحه. |
| `prop_windowWidth`, `prop_windowHeight` | `number` | `700`, `400` | ابعاد پنجره. |
| `prop_showBtnResize`, `prop_showBtnClose` | `boolean` | `true` | نمایش کنترل‌های تغییر اندازه و بستن. |
| `prop_acceptText`, `prop_cancelText` | `string` | `"Confirm"`, `"Cancel"` | متن دکمه‌ها. |
| `prop_showAccept`, `prop_showCancel` | `boolean` | `true` | نمایش دکمه‌های footer. |
| `prop_closeOnOverlay` | `boolean` | `true` | اجازهٔ بستن با کلیک روی overlay. |
| `prop_blurBackgroundColor`, `prop_windowBackgroundColor` | `string` | رنگ‌های theme | رنگ overlay و بدنهٔ پنجره. |
| `prop_headerBackgroundColor`, `prop_headerTitleColor` | `string` | رنگ‌های theme | رنگ header و عنوان. |
| `prop_windowRound` | `string` | اندازهٔ `M` سیستم | شعاع گوشه‌ها. |

## مثال‌های ثبت‌شده

### Default (`window_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const createWindow = await Framework.UI.Category.UI.Contents.Window.load();
const button = document.createElement("button");
button.type = "button";
button.textContent = "Open Window";
button.addEventListener("click", () => {
  const popup = createWindow({
    prop_title: "Test Window",
    prop_content: "This is a test window content.",
    prop_isVisible: true,
    prop_windowWidth: 500,
    prop_windowHeight: 300
  }, {
    CLOSE: (event) => console.log("[WindowExample] closed", event)
  });
  document.body.append(popup.getElement());
  popup.call_open();
});
document.querySelector<HTMLElement>("#app")!.append(button);
```

## منابع

- [Lazy framework](../../../README.md#lazy-loading) · [Component discovery](../../../../mcp/component-discovery.md)
