# نقشهٔ راه مستندسازی آیکون‌ها

این نقشه پس از تطبیق مستندات با category tree صادرشده و facade lazy بازبینی شده است.

## نتیجهٔ بازبینی

- تعداد تعریف‌های lazy در manifest: **140**.
- تعریف‌های دارای دستهٔ ثبت‌شده در category tree: **138**.
- تعریف‌های بدون دستهٔ رسمی: **2**؛ مستندهایشان زیر `uncategorized` باقی مانده‌اند.
- پوشش مستندهای مرجع: **140/140**؛ کامل است.
- مسیر مستقل `icons/arrows` از index ریشه صادر نمی‌شود؛ مستندهای فلش مطابق مسیر صادرشدهٔ `Symbols → Arrows` قرار دارند.

## وضعیت دسته‌های ریشه

| دسته | تعداد آیکون یکتا | وضعیت مستندات |
|---|---:|---|
| Status | 16 | تکمیل شد |
| Symbols | 20 | تکمیل شد |
| Calc | 4 | تکمیل شد |
| Inputs | 9 | تکمیل شد |
| Files | 31 | تکمیل شد |
| Web Codes | 19 | تکمیل شد |
| Workflow | 1 | تکمیل شد |
| Module Icons | 1 | تکمیل شد |
| Payments | 17 | تکمیل شد |
| Loadings | 7 | تکمیل شد |
| Users | 10 | تکمیل شد |
| Programming Languages | 10 | تکمیل شد |

## زیررده‌های دارای آیکون

| مسیر دسته | تعداد آیکون یکتا | وضعیت مستندات |
|---|---:|---|
| Status → Boolean | 3 | تکمیل شد |
| Status → Debug | 1 | تکمیل شد |
| Status → Visit | 2 | تکمیل شد |
| Status → Light | 2 | تکمیل شد |
| Status → Pin | 3 | تکمیل شد |
| Status → Resize | 2 | تکمیل شد |
| Status → Locked | 2 | تکمیل شد |
| Symbols → Arrows → Basic | 4 | تکمیل شد |
| Symbols → Arrows → Chevron | 4 | تکمیل شد |
| Symbols → Arrows → Double | 4 | تکمیل شد |
| Symbols → Exclamation | 2 | تکمیل شد |
| Symbols → Shapes | 2 | تکمیل شد |
| Symbols → Separators | 2 | تکمیل شد |
| Symbols → Tree Nodes | 2 | تکمیل شد |
| Calc → Symbol | 4 | تکمیل شد |
| Inputs → Time | 2 | تکمیل شد |
| Inputs → Tools | 1 | تکمیل شد |
| Inputs → QR | 1 | تکمیل شد |
| Inputs → Select | 2 | تکمیل شد |
| Inputs → Text | 1 | تکمیل شد |
| Inputs → Number | 1 | تکمیل شد |
| Inputs → Color | 1 | تکمیل شد |
| Files → Toolbars → Zoom | 4 | تکمیل شد |
| Files → Toolbars → Export | 2 | تکمیل شد |
| Files → Toolbars → Pin | 3 | تکمیل شد |
| Files → Toolbars → Window | 4 | تکمیل شد |
| Files → Toolbars → Header | 8 | تکمیل شد |
| Files → Actions | 4 | تکمیل شد |
| Files → Logo | 1 | تکمیل شد |
| Files → Category | 1 | تکمیل شد |
| Files → Type | 2 | تکمیل شد |
| Files → Tag | 1 | تکمیل شد |
| Files → Status | 1 | تکمیل شد |
| Web Codes → 100 | 2 | تکمیل شد |
| Web Codes → 200 | 3 | تکمیل شد |
| Web Codes → 300 | 2 | تکمیل شد |
| Web Codes → 400 | 8 | تکمیل شد |
| Web Codes → 500 | 4 | تکمیل شد |
| Payments → Types | 4 | تکمیل شد |
| Payments → Actions | 4 | تکمیل شد |
| Payments → Cash | 3 | تکمیل شد |
| Payments → Leverage | 2 | تکمیل شد |
| Payments → Input | 3 | تکمیل شد |
| Payments → Rate | 1 | تکمیل شد |
| Loadings → Circle | 3 | تکمیل شد |
| Loadings → Horizontal | 2 | تکمیل شد |
| Loadings → Vertical | 2 | تکمیل شد |
| Users → Account | 5 | تکمیل شد |
| Users → Emails | 2 | تکمیل شد |
| Users → Phone | 1 | تکمیل شد |
| Users → Password | 2 | تکمیل شد |
| Programming Languages | 10 | تکمیل شد |

## آیکون‌های بدون دستهٔ رسمی

این دو آیکون هنوز در category tree دسته‌ای ندارند و مستندهایشان در مسیر `uncategorized` باقی مانده است.

- `MarkupHtml` — [مستند](./uncategorized/markup-html.md)؛ facade موجود است، اما در category tree ثبت نشده.
- `ProgrammingCss` — [مستند](./uncategorized/programming-css.md)؛ facade موجود است، اما در category tree ثبت نشده.

## نکته‌های دسته‌بندی

- `MarkupHtml` و `ProgrammingCss` در ماژول `programmingLanguage` و facade lazy وجود دارند، اما در فهرست آیکون‌های `ProgrammingLanguages/Definition.ts` ثبت نشده‌اند.
- `WebCode400` در `Web Codes → 400` و `WebCode503` در `Web Codes → 500` ثبت شده‌اند.
- `StatusTheme` در دستهٔ ریشهٔ `Status` و `EventWorkflow` در دستهٔ ریشهٔ جدید `Workflow` ثبت شده‌اند.

## نتیجه

تسک مستندسازی برای تمام تعریف‌های lazy موجود تکمیل شد. چهار آیکون پس از ثبت دستهٔ رسمی به شاخه‌های متناظر منتقل و در index فهرست شده‌اند؛ دو آیکون باقی‌مانده در `uncategorized` مستند شده‌اند.
