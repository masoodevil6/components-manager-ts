# Window Confirm (`componentWindowConfirm`)

یک پنجرهٔ تأیید برای گرفتن تصمیم صریح کاربر می‌سازد. نتیجه از callbackهای `CONFIRM` و `CANCEL` به برنامه برمی‌گردد.

## خلاصهٔ مصرف‌کننده

`component_window_confirm` · slug: `window-confirm` · نسخهٔ `v1.0.0`  
Lazy path: `Framework.UI.Category.UI.Contents.WindowConfirm` · **Content Components → Windows** (`contents → windows`).

```json
{"componentId":"component_window_confirm","name":"componentWindowConfirm","version":"v1.0.0","slug":"window-confirm","consumerEntryPoint":"component-manager/lazy/framework","consumerAccessPath":"Framework.UI.Category.UI.Contents.WindowConfirm","loadMethod":"load","methods":["CONFIRM","CANCEL"]}
```

## دسته‌بندی

**Content Components → Windows**
شناسه‌ها: `contents → windows`.

## استفادهٔ پایه

کامپوننت به‌صورت پیش‌فرض آیکون هشدار دارد. برای تغییر آیکون، ابتدا تعریف آیکون را از lazy icon API بارگذاری کرده و در `prop_icon` قرار دهید.

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const createConfirm = await Framework.UI.Category.UI.Contents.WindowConfirm.load();
const confirmButton = document.querySelector<HTMLButtonElement>("#delete-item")!;

confirmButton.addEventListener("click", () => {
  const dialog = createConfirm({
    prop_title: "Delete item",
    prop_message: "Are you sure you want to delete this item?",
    prop_acceptText: "Delete",
    prop_cancelText: "Keep item",
    prop_windowWidth: 400,
    prop_windowHeight: 200
  }, {
    CONFIRM: () => removeItem(),
    CANCEL: () => console.info("Deletion cancelled")
  });

  document.body.append(dialog.getElement());
  dialog.call_open();
});
```

## رویدادها و Propها

`CONFIRM` پس از انتخاب دکمهٔ تأیید و `CANCEL` پس از انتخاب لغو اجرا می‌شود؛ هر دو callback بدون payload اختصاصی هستند. هر دو انتخاب پنجره را می‌بندند.

| Prop | نوع | پیش‌فرض | کاربرد |
|---|---|---:|---|
| `prop_title`, `prop_message` | `string` | `""` | عنوان و پیام تأیید. |
| `prop_icon` | تعریف آیکون یا `null` | آیکون هشدار | آیکون کنار پیام. |
| `prop_acceptText`, `prop_cancelText` | `string` | `"Confirm"`, `"Cancel"` | متن دکمه‌ها. |
| `prop_showAccept`, `prop_showCancel` | `boolean` | `true` | نمایش هر دکمه. |
| `prop_closeOnOverlay` | `boolean` | `true` | اجازهٔ بستن با کلیک روی overlay. |
| `prop_windowWidth`, `prop_windowHeight` | `number` | `400`, `200` | ابعاد پنجره. |

## مثال‌های ثبت‌شده

### Default (`window_confirm_default`)

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const createConfirm = await Framework.UI.Category.UI.Contents.WindowConfirm.load();
const button = document.createElement("button");
button.type = "button";
button.textContent = "Open Confirm";
button.addEventListener("click", () => {
  const popup = createConfirm({
    prop_title: "Delete Item",
    prop_message: "Are you sure you want to delete this item?",
    prop_acceptText: "Delete",
    prop_cancelText: "Cancel",
    prop_windowWidth: 400,
    prop_windowHeight: 200
  }, {
    CONFIRM: (event) => console.log("[ConfirmExample] confirmed", event),
    CANCEL: (event) => console.log("[ConfirmExample] cancelled", event)
  });
  document.body.append(popup.getElement());
  popup.call_open();
});
document.querySelector<HTMLElement>("#app")!.append(button);
```

## منابع

- [Lazy framework](../../../README.md#lazy-loading) · [Lazy icons](../../../README.md#lazy-loading) · [Component discovery](../../../../mcp/component-discovery.md)
