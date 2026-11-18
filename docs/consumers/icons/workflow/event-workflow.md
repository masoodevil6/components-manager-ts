# Event workflow (`EventWorkflow`)

از آیکون `EventWorkflow` برای نمایش گردش کار رویدادها در رابط کاربری استفاده کنید.

**دسته‌بندی:** Workflow  
**مسیر مستند:** `icons/workflow/event-workflow.md`

## خلاصهٔ مصرف‌کننده

| فیلد | مقدار |
|---|---|
| شناسهٔ lazy | `eventWorkflow` |
| نام عمومی | `EventWorkflow` |
| دسته‌بندی | Workflow |
| slug | `eventWorkflow` |
| مسیر مستقیم package | `component-manager/icons/eventWorkflow` |
| ورودی lazy | `component-manager/lazy/icons` |
| مسیر lazy در facade | `Framework.Icons.EventWorkflow.load()` |
| ViewBox | 24 × 24 |

```json
{
  "id": "eventWorkflow",
  "name": "EventWorkflow",
  "documentationCategory": "Workflow",
  "slug": "eventWorkflow",
  "exportPath": "component-manager/icons/eventWorkflow",
  "consumerEntryPoint": "component-manager/lazy/icons",
  "consumerAccessPath": "Framework.Icons.EventWorkflow.load()"
}
```

## بارگذاری آیکون

```ts
import {Framework} from "component-manager/lazy/icons";

async function loadEventWorkflowIcon() {
  const iconEntry = Framework.Icons.EventWorkflow;
  const icon = await iconEntry.load();

  console.log({
    id: iconEntry.info.id,
    viewBox: [icon.viewBoxX, icon.viewBoxY],
    ariaLabel: icon.ariaLabel
  });

  return icon;
}

void loadEventWorkflowIcon();
```

`load()` یک تعریف آیکون را به‌صورت lazy بارگذاری می‌کند؛ این فراخوانی به‌تنهایی رفتار دکمه، انتخاب، جست‌وجو یا وضعیت رابط را اجرا نمی‌کند. عنوان و توضیح از تعریف آیکون می‌آیند و facade در صورت نبودن `ariaLabel`، برچسب دسترس‌پذیر را از نام عمومی آیکون می‌سازد.

## منابع

- [راهنمای Lazy Icons](../../README.md#lazy-loading) — ورودی lazy، metadata و بارگذاری آیکون.
