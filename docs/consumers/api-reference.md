# مرجع کامل API کامپوننت‌ها و آیکون‌ها

این مرجع از manifestهای عمومی تولید می‌شود و تمام کامپوننت‌ها، مسیرهای بارگذاری، propها، callbackها، رویدادها، مثال‌ها و آیکون‌های قابل کشف را فهرست می‌کند. برای رفتار، helper methodها و نمونه‌های اجرایی، راهنمای هر کامپوننت را بخوانید. نوع‌های TypeScript درج‌شده از metadata هستند؛ declarationهای بسته قرارداد نهایی نوع‌ها را مشخص می‌کنند.

مقدار پیش‌فرض فقط وقتی نمایش داده می‌شود که manifest آن را ثبت کرده باشد؛ «ثبت نشده» به معنی undefined یا نبودن مقدار در runtime نیست. این فایل را با `npm run generate:consumer-api` بازسازی کنید.

تعداد کامپوننت‌ها: **94**؛ تعداد آیکون‌ها: **213**.

## فهرست کامپوننت‌ها

| کامپوننت | slug | راهنمای استفاده |
| --- | --- | --- |
| [componentTitleBar](#title-bar) | `title-bar` | [راهنما](./components/contents/titles/title-bar.md) |
| [componentSelectionCard](#selection-card) | `selection-card` | [راهنما](./components/contents/selection-card.md) |
| [componentMessagePosition](#message-position) | `message-position` | [راهنما](./components/contents/message-position.md) |
| [componentChartMetricGauge](#chart-metric-gauge) | `chart-metric-gauge` | [راهنما](./components/charts/monitor/chart-metric-gauge.md) |
| [componentChartStatus](#chart-status) | `chart-status` | [راهنما](./components/charts/monitor/chart-status.md) |
| [componentChartLiner](#chart-liner) | `chart-liner` | [راهنما](./components/charts/charts/chart-liner.md) |
| [componentProgressLinear](#progress-linear) | `progress-linear` | [راهنما](./components/charts/progress/progress-linear.md) |
| [componentPageNumber](#page-number) | `page-number` | [راهنما](./components/contents/page-init/page-number.md) |
| [componentPageData](#page-data) | `page-data` | [راهنما](./components/contents/page-init/page-data.md) |
| [componentStepper](#stepper) | `stepper` | [راهنما](./components/fetch/steppers/stepper.md) |
| [componentProgressStepper](#progress-stepper) | `progress-stepper` | [راهنما](./components/fetch/steppers/progress-stepper.md) |
| [componentStructure](#structure) | `structure` | [راهنما](./components/basic/structure.md) |
| [componentIcon](#icon) | `icon` | [راهنما](./components/basic/icon.md) |
| [componentButton](#button) | `button` | [راهنما](./components/fetch/inputs/simple/button.md) |
| [componentButtonRound](#button-round) | `button-round` | [راهنما](./components/fetch/inputs/v1/button-round.md) |
| [componentTitleMagnific](#title-magnific) | `title-magnific` | [راهنما](./components/contents/titles/title-magnific.md) |
| [componentMessages](#messages) | `messages` | [راهنما](./components/contents/messages/messages.md) |
| [componentBorder](#border) | `border` | [راهنما](./components/contents/border/border.md) |
| [componentLabel](#label) | `label` | [راهنما](./components/fetch/inputs/simple/label.md) |
| [componentFloatMenu](#float-menu) | `float-menu` | [راهنما](./components/basic/position/float-menu.md) |
| [componentPositionMenu](#position-menu) | `position-menu` | [راهنما](./components/basic/position/position-menu.md) |
| [componentElementPosition](#element-position) | `element-position` | [راهنما](./components/basic/position/element-position.md) |
| [componentTooltip](#tooltip) | `tooltip` | [راهنما](./components/basic/position/tooltip.md) |
| [componentTimerDown](#timer-down) | `timer-down` | [راهنما](./components/contents/timer-down/timer-down.md) |
| [componentCollapse](#collapse) | `collapse` | [راهنما](./components/contents/collapse/collapse.md) |
| [componentCollapseLine](#collapse-line) | `collapse-line` | [راهنما](./components/contents/collapse/collapse-line.md) |
| [componentRecyclerView](#recycler-view) | `recycler-view` | [راهنما](./components/contents/recycler-view/recycler-view.md) |
| [componentTabs](#tabs) | `tabs` | [راهنما](./components/contents/tabs/tabs.md) |
| [componentValidate](#validate) | `validate` | [راهنما](./components/fetch/inputs/v1/validate.md) |
| [componentErrorIsEmpty](#error-is-empty) | `error-is-empty` | [راهنما](./components/contents/error-is-empty/error-is-empty.md) |
| [componentWebCode](#web-code) | `web-code` | [راهنما](./components/fetch/loading/web-code.md) |
| [componentCodeMirror](#code-mirror) | `code-mirror` | [راهنما](./components/tools/code/code-mirror.md) |
| [componentConsole](#console) | `console` | [راهنما](./components/tools/code/console.md) |
| [componentJsonTree](#json-tree) | `json-tree` | [راهنما](./components/tools/data-type/json-tree.md) |
| [componentWindow](#window) | `window` | [راهنما](./components/contents/windows/window.md) |
| [componentWindowConfirm](#window-confirm) | `window-confirm` | [راهنما](./components/contents/windows/window-confirm.md) |
| [componentTable](#table) | `table` | [راهنما](./components/contents/table/table.md) |
| [componentTableResponsible](#table-responsible) | `table-responsible` | [راهنما](./components/contents/table/table-responsible.md) |
| [componentTableEdit](#table-edit) | `table-edit` | [راهنما](./components/contents/table/table-edit.md) |
| [componentInputCheckBox](#input-check-box) | `input-check-box` | [راهنما](./components/fetch/inputs/v1/input-check-box.md) |
| [componentInputRadioBox](#input-radio-box) | `input-radio-box` | [راهنما](./components/fetch/inputs/v1/input-radio-box.md) |
| [componentInputSelectOption](#input-select-option) | `input-select-option` | [راهنما](./components/fetch/inputs/v1/input-select-option.md) |
| [componentInputOtp](#input-otp) | `input-otp` | [راهنما](./components/fetch/inputs/v1/input-otp.md) |
| [componentInputSimple](#input-simple) | `input-simple` | [راهنما](./components/fetch/inputs/simple/input-simple.md) |
| [componentInputDescriptionSimple](#input-description-simple) | `input-description-simple` | [راهنما](./components/fetch/inputs/simple/input-description-simple.md) |
| [componentInputDescription](#input-description) | `input-description` | [راهنما](./components/fetch/inputs/v1/input-description.md) |
| [componentInputJson](#input-json) | `input-json` | [راهنما](./components/fetch/inputs/v1/input-json.md) |
| [componentInput](#input) | `input` | [راهنما](./components/fetch/inputs/v1/component-input.md) |
| [componentInputGroup](#input-group) | `input-group` | [راهنما](./components/fetch/inputs/v1/input-group.md) |
| [componentForm](#form) | `form` | [راهنما](./components/fetch/form/form.md) |
| [componentCustomForm](#custom-form) | `custom-form` | [راهنما](./components/fetch/form/custom-form.md) |
| [componentWidget](#widget) | `widget` | [راهنما](./components/fetch/form/widget.md) |
| [componentIframe](#iframe) | `iframe` | [راهنما](./components/fetch/form/iframe.md) |
| [componentInputPrice](#input-price) | `input-price` | [راهنما](./components/fetch/inputs/v1/input-price.md) |
| [componentInputPassword](#input-password) | `input-password` | [راهنما](./components/fetch/inputs/v1/input-password.md) |
| [componentInputEmail](#input-email) | `input-email` | [راهنما](./components/fetch/inputs/v1/input-email.md) |
| [componentInputSize](#input-size) | `input-size` | [راهنما](./components/fetch/inputs/v1/input-size.md) |
| [componentInputPhone](#input-phone) | `input-phone` | [راهنما](./components/fetch/inputs/v1/input-phone.md) |
| [componentInputColor](#input-color) | `input-color` | [راهنما](./components/fetch/inputs/v1/input-color.md) |
| [componentInputFile](#input-file) | `input-file` | [راهنما](./components/fetch/inputs/v1/input-file.md) |
| [componentSelectCustomSimple](#select-custom-simple) | `select-custom-simple` | [راهنما](./components/fetch/inputs/simple/select-custom-simple.md) |
| [componentInputAgreementCheckBox](#input-agreement-check-box) | `input-agreement-check-box` | [راهنما](./components/fetch/inputs/v1/input-agreement-check-box.md) |
| [componentDraggableOrdersY](#draggable-orders-y) | `draggable-orders-y` | [راهنما](./components/tools/draggable/draggable-orders-y.md) |
| [componentListSelectedScroller](#list-selected-scroller) | `list-selected-scroller` | [راهنما](./components/contents/list-selected-scroller/list-selected-scroller.md) |
| [componentInputListSelector](#input-list-selector) | `input-list-selector` | [راهنما](./components/fetch/inputs/v1/input-list-selector.md) |
| [componentInputAcl](#input-acl) | `input-acl` | [راهنما](./components/fetch/inputs/v1/input-acl.md) |
| [componentInputDate](#input-date) | `input-date` | [راهنما](./components/fetch/inputs/v1/input-date.md) |
| [componentInputColorSimple](#input-color-simple) | `input-color-simple` | [راهنما](./components/fetch/inputs/v1/input-color-simple.md) |
| [componentInputIcon](#input-icon) | `input-icon` | [راهنما](./components/fetch/inputs/v1/input-icon.md) |
| [componentQrCode](#qr-code) | `qr-code` | [راهنما](./components/contents/qr-code/generator.md) |
| [componentCameraQrCodeReader](#camera-qr-code-reader) | `camera-qr-code-reader` | [راهنما](./components/contents/qr-code/camera-reader.md) |
| [componentUploadQrCodeReader](#upload-qr-code-reader) | `upload-qr-code-reader` | [راهنما](./components/contents/qr-code/upload-reader.md) |
| [componentQrCodeReader](#qr-code-reader) | `qr-code-reader` | [راهنما](./components/contents/qr-code/reader.md) |
| [componentLoading](#loading) | `loading` | [راهنما](./components/fetch/loading/loading.md) |
| [componentSidebar](#sidebar) | `sidebar` | [راهنما](./components/contents/sidebar/sidebar.md) |
| [componentMouseScroller](#mouse-scroller) | `mouse-scroller` | [راهنما](./components/contents/mouse-scroller/mouse-scroller.md) |
| [componentWorkflow](#workflow) | `workflow` | [راهنما](./components/contents/workflow/workflow.md) |
| [componentCardViewInfo](#card-view-info) | `card-view-info` | [راهنما](./components/contents/cards/card-view-info.md) |
| [componentCardRowInfo](#card-row-info) | `card-row-info` | [راهنما](./components/contents/cards/card-row-info.md) |
| [componentCardViewClicable](#card-view-clicable) | `card-view-clicable` | [راهنما](./components/contents/cards/card-view-clicable.md) |
| [componentBreadcrumb](#breadcrumb) | `breadcrumb` | [راهنما](./components/contents/breadcrumb/breadcrumb.md) |
| [componentBreadcrumbWithArrow](#breadcrumb-with-arrow) | `breadcrumb-with-arrow` | [راهنما](./components/contents/breadcrumb/breadcrumb-with-arrow.md) |
| [componentBreadcrumbShadow](#breadcrumb-shadow) | `breadcrumb-shadow` | [راهنما](./components/contents/breadcrumb/breadcrumb-shadow.md) |
| [componentMenuMore](#menu-more) | `menu-more` | [راهنما](./components/pages/menus/menu-more.md) |
| [componentPageHeader](#page-header) | `page-header` | [راهنما](./components/pages/page-header.md) |
| [componentPageCardInfo](#page-card-info) | `page-card-info` | [راهنما](./components/pages/page-card-info.md) |
| [componentPage](#page) | `page` | [راهنما](./components/pages/page.md) |
| [componentEffective](#effective) | `effective` | [راهنما](./components/tools/effects/effective.md) |
| [componentEffectChange](#effect-change) | `effect-change` | [راهنما](./components/tools/effects/effect-change.md) |
| [componentLayout](#layout) | `layout` | [راهنما](./components/basic/layout/layout.md) |
| [componentElementCreator](#element-creator) | `element-creator` | [راهنما](./components/basic/builder/element-creator.md) |
| [componentLayoutCreator](#layout-creator) | `layout-creator` | [راهنما](./components/basic/builder/layout-creator.md) |
| [componentStyles](#styles) | `styles` | [راهنما](./components/pages/menus/styles.md) |
| [componentPageSetting](#page-setting) | `page-setting` | [راهنما](./components/pages/menus/page-setting.md) |

<a id="title-bar"></a>

## componentTitleBar

شناسه: `component_title_bar`؛ ورودی: `component-manager/lazy/framework`؛ slug: `title-bar`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Contents.TitleBar`
- `Framework.UI.Category.UI.Contents.Titles.TitleBar`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_title` | `string` | `""` |
| `prop_icon` | `IconDefinition \| null` | `null` |
| `prop_dir` | `"rtl" \| "ltr" \| null` | `null` |
| `prop_backgroundColor` | `string` | ثبت نشده |
| `prop_color` | `string` | ثبت نشده |
| `prop_iconColor` | `string` | `"currentColor"` |
| `prop_height` | `string` | `"60px"` |
| `prop_iconSize` | `string` | `"36px"` |
| `prop_fontSize` | `string` | `"24px"` |
| `prop_gap` | `string` | `"16px"` |
| `prop_paddingInline` | `string` | `"20px"` |

Callback methods: در manifest ثبت نشده.

Events: در manifest ثبت نشده.

Examples: `title_bar_rtl`، `title_bar_ltr`، `title_bar_inherited`.

<a id="selection-card"></a>

## componentSelectionCard

شناسه: `component_selection_card`؛ ورودی: `component-manager/lazy/framework`؛ slug: `selection-card`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Contents.SelectionCard`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_title` | `string` | `""` |
| `prop_description` | `string` | `""` |
| `prop_buttonTitle` | `string` | `"Select"` |
| `prop_icon` | `IconDefinition \| null` | `null` |
| `prop_decorationIcons` | `IconDefinition[]` | `[]` |
| `prop_color` | `string` | ثبت نشده |
| `prop_iconColor` | `string` | `"#e000ef"` |
| `prop_backgroundColor` | `string` | ثبت نشده |
| `prop_disabled` | `boolean` | `false` |
| `prop_decorationSeed` | `number \| null` | `null` |

Callback methods: `{"key":"SELECT","callback":"fn_onSelectCard","description":"Called each time the user activates the card.","componentArguments":["TITLE"],"dataArguments":[]}`.

Events: `{"name":"SELECT","callback":"fn_onSelectCard"}`.

Examples: `selection_card_default`.

<a id="message-position"></a>

## componentMessagePosition

شناسه: `component_message_position`؛ ورودی: `component-manager/lazy/framework`؛ slug: `message-position`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Contents.MessagePosition`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_type` | `unknown` | ثبت نشده |
| `prop_backgroundColor` | `unknown` | ثبت نشده |
| `prop_textColor` | `unknown` | ثبت نشده |
| `prop_borderColor` | `unknown` | ثبت نشده |
| `prop_iconColor` | `unknown` | ثبت نشده |
| `prop_message` | `string` | `""` |
| `prop_position` | `MessagePosition` | `"bottom"` |
| `prop_distance` | `string` | `"50px"` |
| `prop_duration` | `number` | `1500` |
| `prop_icon` | `MessagePositionIcon` | `null` |
| `prop_width` | `string` | `"300px"` |
| `prop_iconWidth` | `string` | `"60px"` |
| `prop_padding` | `UtilConst.Sizes` | ثبت نشده |

Callback methods: در manifest ثبت نشده.

Events: در manifest ثبت نشده.

Examples: در manifest ثبت نشده.

<a id="chart-metric-gauge"></a>

## componentChartMetricGauge

شناسه: `component_chart_metric_gauge`؛ ورودی: `component-manager/lazy/framework`؛ slug: `chart-metric-gauge`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Charts.Monitor.Gauge`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_title` | `string` | `""` |
| `prop_value` | `number \| null` | `null` |
| `prop_unit` | `string` | `""` |
| `prop_min` | `number \| null` | `null` |
| `prop_max` | `number \| null` | `null` |
| `prop_bands` | `MetricBand[]` | `[]` |
| `prop_valueText` | `string \| null` | `null` |
| `prop_unavailableText` | `string \| null` | `null` |
| `prop_chartClass` | `string[]` | `[]` |
| `prop_chartStyles` | `Record<string, string>` | `{}` |

Callback methods: در manifest ثبت نشده.

Events: در manifest ثبت نشده.

Examples: `gauge_good`، `gauge_boundary`، `gauge_outside`، `gauge_unavailable`، `gauge_higher_is_better`، `gauge_gap`، `gauge_rtl`، `gauge_reactive`.

<a id="chart-status"></a>

## componentChartStatus

شناسه: `component_chart_status`؛ ورودی: `component-manager/lazy/framework`؛ slug: `chart-status`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Charts.Monitor.ChartStatus`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_status` | `ChartStatusOption[]` | `[]` |
| `prop_value` | `string \| null` | `null` |

Callback methods: در manifest ثبت نشده.

Events: در manifest ثبت نشده.

Examples: `chart_status_good`، `chart_status_very_good`، `chart_status_excellent`، `chart_status_empty`، `chart_status_reactive`.

<a id="chart-liner"></a>

## componentChartLiner

شناسه: `component_chart_liner`؛ ورودی: `component-manager/lazy/framework`؛ slug: `chart-liner`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Charts.Charts.ChartLiner`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_axis` | `ChartAxisItem[]` | `[]` |
| `prop_x_title` | `string` | `""` |
| `prop_y_title` | `string` | `""` |
| `prop_direction` | `ChartLinerDirection` | `"vertical"` |
| `prop_animation` | `ChartLinerAnimation` | `"none"` |
| `prop_value` | `ChartLinerSeries[]` | `[]` |
| `prop_tabsShow` | `boolean` | `false` |

Callback methods: در manifest ثبت نشده.

Events: در manifest ثبت نشده.

Examples: `chart_liner_default`، `chart_liner_horizontal`، `chart_liner_animation`، `chart_liner_filter_reactive`.

<a id="progress-linear"></a>

## componentProgressLinear

شناسه: `component_progress_linear`؛ ورودی: `component-manager/lazy/framework`؛ slug: `progress-linear`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Charts.ProgressLinear`
- `Framework.UI.Category.UI.Charts.Progress.ProgressLinear`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_value` | `number \| null` | `null` |
| `prop_min` | `number` | `0` |
| `prop_max` | `number` | `100` |
| `prop_title` | `string` | `""` |
| `prop_accessibleLabel` | `string` | `"Progress"` |
| `prop_statusText` | `string` | `""` |
| `prop_status` | `ProgressStatus` | `"running"` |
| `prop_showValue` | `boolean` | `true` |
| `prop_trackColor` | `string \| null` | `null` |
| `prop_fillColor` | `string \| null` | `null` |
| `prop_progressClass` | `string[]` | `[]` |
| `prop_progressStyles` | `Record<string, string>` | `{}` |

Callback methods: در manifest ثبت نشده.

Events: در manifest ثبت نشده.

Examples: `progress_linear_determinate`، `progress_linear_indeterminate`، `progress_linear_error`، `progress_linear_reactive`، `progress_linear_rtl`.

<a id="page-number"></a>

## componentPageNumber

شناسه: `component_page_number`؛ ورودی: `component-manager/lazy/framework`؛ slug: `page-number`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Contents.PageInit.PageNumber`
- `Framework.UI.Category.UI.Contents.PageNumber`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_size` | `UtilConst.Sizes` | ثبت نشده |
| `prop_pageSelected` | `number` | `1` |
| `prop_pageTotal` | `number` | `0` |
| `prop_pageGap` | `number` | `2` |
| `prop_backgroundColorForm` | `string` | ثبت نشده |
| `prop_backgroundColorUnSelected` | `string` | ثبت نشده |
| `prop_backgroundColorUnSelected2` | `string` | ثبت نشده |
| `prop_backgroundColorSelected` | `string` | ثبت نشده |
| `prop_backgroundColorSelected2` | `string` | ثبت نشده |
| `prop_colorUnSelected` | `string` | ثبت نشده |
| `prop_colorSelected` | `string` | ثبت نشده |
| `prop_colorIcon` | `string` | ثبت نشده |
| `prop_backgroundColorIcon` | `string` | ثبت نشده |
| `prop_backgroundColorIcon2` | `string` | ثبت نشده |

Callback methods: `{"key":"CHANGE_PAGE","callback":"fn_onChangePage","componentArguments":["PAGE"],"dataArguments":[]}`.

Events: `{"name":"CHANGE_PAGE","callback":"fn_onChangePage"}`.

Examples: `page_number_default`، `page_number_few`، `page_number_custom_colors`، `page_number_rtl`، `page_number_reactive`.

<a id="page-data"></a>

## componentPageData

شناسه: `component_page_data`؛ ورودی: `component-manager/lazy/framework`؛ slug: `page-data`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Contents.PageInit.PageData`
- `Framework.UI.Category.UI.Contents.PageData`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_size` | `UtilConst.Sizes` | ثبت نشده |
| `prop_fromData` | `number` | `0` |
| `prop_toData` | `number` | `0` |
| `prop_totalData` | `number` | `0` |
| `prop_colorDescription` | `string` | ثبت نشده |
| `prop_colorData` | `string` | ثبت نشده |
| `prop_langSelected` | `PageDataLanguage \| null` | `null` |
| `prop_langs` | `PageDataLangs` | ثبت نشده |

Callback methods: در manifest ثبت نشده.

Events: در manifest ثبت نشده.

Examples: `page_data_default`، `page_data_persian`، `page_data_custom_colors`، `page_data_reactive`.

<a id="stepper"></a>

## componentStepper

شناسه: `component_stepper`؛ ورودی: `component-manager/lazy/framework`؛ slug: `stepper`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Fetch.Stepper`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_stepperSteps` | `StepperStep[]` | `[]` |
| `prop_stepperCurrent` | `number` | `1` |
| `prop_stepperParams` | `Record<string, unknown>` | `{}` |
| `prop_stepperSize` | `UtilConst.Sizes` | ثبت نشده |
| `prop_stepperClickable` | `boolean \| "completed"` | `"completed"` |
| `prop_stepperShowBody` | `boolean` | `true` |
| `prop_stepperSelectedBackground` | `string` | ثبت نشده |
| `prop_stepperUnselectedBackground` | `string` | ثبت نشده |
| `prop_stepperSelectedColor` | `string` | ثبت نشده |
| `prop_stepperUnselectedColor` | `string` | ثبت نشده |
| `prop_stepperErrorBackground` | `string` | ثبت نشده |
| `prop_stepperClass` | `string[]` | `[]` |
| `prop_stepperStyles` | `Record<string, string>` | `{}` |

Callback methods: `{"key":"CHANGE","callback":"fn_onChangeStepper","componentArguments":["CURRENT"],"dataArguments":[]}`، `{"key":"CLICK","callback":"fn_onClickStepper","componentArguments":["CURRENT"],"dataArguments":[]}`.

Events: `{"name":"CHANGE","callback":"fn_onChangeStepper"}`، `{"name":"CLICK","callback":"fn_onClickStepper"}`.

Examples: `stepper_default`، `stepper_clickable`، `stepper_with_body`، `stepper_with_error`، `stepper_reactive`، `stepper_custom_colors`.

<a id="progress-stepper"></a>

## componentProgressStepper

شناسه: `component_progress_stepper`؛ ورودی: `component-manager/lazy/framework`؛ slug: `progress-stepper`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Fetch.ProgressStepper`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_progressStepperSteps` | `ProgressStepperStep[]` | `[]` |
| `prop_progressStepperParams` | `Record<string, unknown>` | `{}` |
| `prop_progressStepperSize` | `UtilConst.Sizes` | ثبت نشده |
| `prop_progressStepperDirection` | `ProgressStepperDirection` | `"horizontal"` |
| `prop_progressStepperAutoStart` | `boolean` | `true` |
| `prop_progressStepperColorInit` | `string` | `"black"` |
| `prop_progressStepperColorProgress` | `string` | `"black"` |
| `prop_progressStepperColorFailed` | `string` | `"red"` |
| `prop_progressStepperColorSuccess` | `string` | `"green"` |
| `prop_progressStepperClass` | `string[]` | `[]` |
| `prop_progressStepperStyles` | `Record<string, string>` | `{}` |

Callback methods: `{"key":"START","callback":"fn_onStartProgressStepper","componentArguments":["STEPS"],"dataArguments":[]}`، `{"key":"STEP_START","callback":"fn_onStartProgressStep","componentArguments":["STEPS"],"dataArguments":[]}`، `{"key":"STEP_SUCCESS","callback":"fn_onSuccessProgressStep","componentArguments":["STEPS"],"dataArguments":[]}`، `{"key":"STEP_FAILURE","callback":"fn_onFailureProgressStep","componentArguments":["STEPS"],"dataArguments":[]}`، `{"key":"COMPLETE","callback":"fn_onCompleteProgressStepper","componentArguments":["STEPS"],"dataArguments":[]}`.

Events: `{"name":"START","callback":"fn_onStartProgressStepper"}`، `{"name":"STEP_START","callback":"fn_onStartProgressStep"}`، `{"name":"STEP_SUCCESS","callback":"fn_onSuccessProgressStep"}`، `{"name":"STEP_FAILURE","callback":"fn_onFailureProgressStep"}`، `{"name":"COMPLETE","callback":"fn_onCompleteProgressStepper"}`.

Examples: `progress_stepper_default`، `progress_stepper_statuses`، `progress_stepper_vertical`.

<a id="structure"></a>

## componentStructure

شناسه: `component_structure`؛ ورودی: `component-manager/lazy/framework`؛ slug: `structure`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Basic.ComponentStructure`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |

Callback methods: در manifest ثبت نشده.

Events: در manifest ثبت نشده.

Examples: `structure_default`، `structure_with_content`، `structure_hidden`.

<a id="icon"></a>

## componentIcon

شناسه: `component_icon`؛ ورودی: `component-manager/lazy/framework`؛ slug: `icon`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Basic.Icon`
- `Framework.UI.Category.UI.Simples.Icon`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_icon` | `UiIcons.TIconInstance \| null` | `null` |
| `prop_iconTitle` | `string` | `""` |
| `prop_iconClass` | `string[]` | `[]` |
| `prop_iconStyles` | `Record<string, string>` | `{}` |

Callback methods: `{"key":"CLICK","callback":"fn_onClickIcon","description":"Callback when icon is clicked","componentArguments":["ICON"],"dataArguments":[]}`، `{"key":"HOVER","callback":"fn_onHoverIcon","description":"Callback when mouse enters icon","componentArguments":["ICON"],"dataArguments":[]}`، `{"key":"BLUR","callback":"fn_onBlurIcon","description":"Callback when mouse leaves icon","componentArguments":["ICON"],"dataArguments":[]}`.

Events: `{"name":"CLICK","callback":"fn_onClickIcon"}`، `{"name":"HOVER","callback":"fn_onHoverIcon"}`، `{"name":"BLUR","callback":"fn_onBlurIcon"}`.

Examples: `icon_default`، `icon_clickable`.

<a id="button"></a>

## componentButton

شناسه: `component_button`؛ ورودی: `component-manager/lazy/framework`؛ slug: `button`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Simples.Button`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_btnType` | `ButtonAction` | `"button"` |
| `prop_btnVariant` | `ButtonVariants` | `"primary"` |
| `prop_btnTitle` | `string` | `""` |
| `prop_btnClass` | `string[]` | `[]` |
| `prop_btnStyles` | `Record<string, string>` | `{}` |
| `prop_btnDisabled` | `boolean` | `false` |
| `prop_btnSemantic` | `ButtonSemantic` | `"submit"` |
| `prop_btnWidth` | `string \| null` | `null` |
| `prop_btnHeight` | `string \| null` | `null` |
| `prop_btnBorderColor` | `string \| null` | `null` |
| `prop_btnBorderWidth` | `string \| null` | `null` |
| `prop_btnBackgroundColor` | `string \| null` | `null` |
| `prop_btnBackgroundColor_hover` | `string \| null` | `null` |
| `prop_btnTitleStyles` | `Record<string, string>` | `{}` |
| `prop_btnTitleClass` | `string[]` | `[]` |
| `prop_btnTitleColor` | `string \| null` | `null` |
| `prop_btnTitleColor_hover` | `string \| null` | `null` |
| `prop_btnIcon` | `UiIcons.IIconDefinition \| null` | `null` |
| `prop_btnIconStyles` | `Record<string, string>` | `{}` |
| `prop_btnIconClass` | `string[]` | `[]` |
| `prop_btnBorderRadius` | `string \| null` | `null` |
| `prop_btnBorderRadiusStartTop` | `string \| null` | `null` |
| `prop_btnBorderRadiusStartBottom` | `string \| null` | `null` |
| `prop_btnBorderRadiusEndTop` | `string \| null` | `null` |
| `prop_btnBorderRadiusEndBottom` | `string \| null` | `null` |

Callback methods: `{"key":"CLICK","callback":"fn_onClickButton","description":"Callback when button is clicked","componentArguments":["TITLE","VARIANT","SEMANTIC"],"dataArguments":[]}`، `{"key":"HOVER","callback":"fn_onHoverButton","description":"Callback when mouse enters button","componentArguments":["TITLE","VARIANT","SEMANTIC"],"dataArguments":[]}`، `{"key":"BLUR","callback":"fn_onBlurButton","description":"Callback when mouse leaves button","componentArguments":["TITLE","VARIANT","SEMANTIC"],"dataArguments":[]}`.

Events: `{"name":"CLICK","callback":"fn_onClickButton"}`، `{"name":"HOVER","callback":"fn_onHoverButton"}`، `{"name":"BLUR","callback":"fn_onBlurButton"}`.

Examples: `button_default`، `button_clickable`، `button_variants`.

<a id="button-round"></a>

## componentButtonRound

شناسه: `component_button_round`؛ ورودی: `component-manager/lazy/framework`؛ slug: `button-round`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Inputs.ButtonRound`
- `Framework.UI.Category.UI.Fetch.Inputs.V1.ButtonRound`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_btnTitle` | `string` | `""` |
| `prop_btnAriaLabel` | `string \| null` | `null` |
| `prop_btnIcon` | `UiIcons.IIconDefinition \| null` | `null` |
| `prop_btnDisabled` | `boolean` | `false` |
| `prop_buttonPadding` | `UtilStyle.TSizeExp` | ثبت نشده |
| `prop_btnIconBackgroundColor` | `string \| null` | ثبت نشده |
| `prop_btnIconBackgroundColor_hover` | `string \| null` | ثبت نشده |
| `prop_btnIconBorderColor` | `string \| null` | ثبت نشده |
| `prop_btnIconBorderColor_hover` | `string \| null` | ثبت نشده |
| `prop_btnIconColor` | `string \| null` | ثبت نشده |
| `prop_btnTitleColor` | `string \| null` | ثبت نشده |
| `prop_btnTitleColor_hover` | `string \| null` | ثبت نشده |
| `prop_btnClass` | `string[]` | `[]` |
| `prop_btnStyles` | `Record<string, string>` | `{}` |
| `prop_btnIconContainerClass` | `string[]` | `[]` |
| `prop_btnIconContainerStyles` | `Record<string, string>` | `{}` |
| `prop_btnIconClass` | `string[]` | `[]` |
| `prop_btnIconStyles` | `Record<string, string>` | `{}` |
| `prop_btnTitleClass` | `string[]` | `[]` |
| `prop_btnTitleStyles` | `Record<string, string>` | `{}` |

Callback methods: `{"key":"CLICK","callback":"fn_onClickButtonRound","description":"Callback when the round button is clicked","componentArguments":["TITLE","DISABLED"],"dataArguments":[]}`.

Events: `{"name":"CLICK","callback":"fn_onClickButtonRound"}`.

Examples: `button_round_default`، `button_round_disabled`، `button_round_custom_colors`، `button_round_recycler_view`.

<a id="title-magnific"></a>

## componentTitleMagnific

شناسه: `component_title_magnific`؛ ورودی: `component-manager/lazy/framework`؛ slug: `title-magnific`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Contents.Titles.TitleMagnific`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_title` | `string` | `""` |
| `prop_icon` | `UiIcons.IIconDefinition \| null` | `null` |
| `prop_direction` | `TitleMagnificDirection` | `"auto"` |
| `prop_paddingHeight` | `UtilStyle.TSizeExp` | ثبت نشده |
| `prop_svgAngle` | `UtilStyle.TSizeExp` | ثبت نشده |
| `prop_description` | `string` | `""` |
| `prop_descriptionWidth` | `UtilStyle.TSizeExp` | ثبت نشده |
| `prop_descriptionBackgroundColor` | `string \| null` | ثبت نشده |
| `prop_descriptionColor` | `string \| null` | ثبت نشده |
| `prop_logoBackgroundColor` | `string \| null` | ثبت نشده |
| `prop_titleBackgroundColor` | `string \| null` | ثبت نشده |
| `prop_titleColor` | `string \| null` | ثبت نشده |
| `prop_iconColor` | `string \| null` | ثبت نشده |
| `prop_iconClass` | `string[]` | `[]` |
| `prop_iconStyles` | `Record<string, string>` | `{}` |
| `prop_titleClass` | `string[]` | `[]` |
| `prop_titleStyles` | `Record<string, string>` | `{}` |

Callback methods: در manifest ثبت نشده.

Events: در manifest ثبت نشده.

Examples: `title_magnific_default`، `title_magnific_explicit_rtl`، `title_magnific_custom_colors`، `title_magnific_custom_angle`، `title_magnific_description`.

<a id="messages"></a>

## componentMessages

شناسه: `component_messages`؛ ورودی: `component-manager/lazy/framework`؛ slug: `messages`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Contents.Messages`
- `Framework.UI.Category.UI.Simples.Messages`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_type` | `MessageTypes` | `"success"` |
| `prop_messages` | `(string \| MessageItem)[]` | `[]` |
| `prop_borderWidth` | `UtilStyle.TSizeExp` | ثبت نشده |
| `prop_iconColor` | `string \| null` | `null` |
| `prop_borderColor` | `string \| null` | `null` |
| `prop_backgroundColor` | `string \| null` | `null` |
| `prop_textColor` | `string \| null` | `null` |

Callback methods: `{"key":"CLOSE_MESSAGE","callback":"fn_onCloseMessage","description":"Callback when a message is closed","componentArguments":["TYPE","MESSAGES"],"dataArguments":["MESSAGE_ID","MESSAGE_INDEX","MESSAGE_TEXT","MESSAGE_TYPE"]}`.

Events: `{"name":"CLOSE_MESSAGE","callback":"fn_onCloseMessage"}`.

Examples: `messages_success`، `messages_warning`، `messages_error`.

<a id="border"></a>

## componentBorder

شناسه: `component_border`؛ ورودی: `component-manager/lazy/framework`؛ slug: `border`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Contents.Border`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_content` | `string \| any` | `""` |
| `prop_contentSize` | `UtilConst.Sizes` | ثبت نشده |
| `prop_contentColor` | `string \| null` | `null` |
| `prop_contentColor_hover` | `string \| null` | `null` |
| `prop_contentBackgroundColor` | `string \| null` | ثبت نشده |
| `prop_contentBackgroundColor_hover` | `string \| null` | `null` |
| `prop_borderColor` | `string \| null` | ثبت نشده |
| `prop_borderColor_hover` | `string \| null` | `null` |
| `prop_borderClass` | `string[]` | `["shadow-sm","position-relative","px-2"]` |
| `prop_borderStyles` | `Record<string, string>` | `{"display":"flow-root"}` |
| `prop_borderType` | `BorderTypes` | `"solid"` |
| `prop_borderOpacity` | `number \| null` | `100` |
| `prop_borderArrowType` | `ArrowTypes \| null` | `null` |
| `prop_borderArrowWidth` | `number` | `10` |
| `prop_borderArrowPosition` | `string \| null` | ثبت نشده |
| `prop_minWidth` | `string \| null` | `null` |
| `prop_width` | `string \| null` | `null` |
| `prop_borderTopLeftRadiusHas` | `boolean` | `true` |
| `prop_borderTopRightRadiusHas` | `boolean` | `true` |
| `prop_borderBottomLeftRadiusHas` | `boolean` | `true` |
| `prop_borderBottomRightRadiusHas` | `boolean` | `true` |
| `prop_borderTopHas` | `boolean` | `true` |
| `prop_borderRightHas` | `boolean` | `true` |
| `prop_borderBottomHas` | `boolean` | `true` |
| `prop_borderLeftHas` | `boolean` | `true` |

Callback methods: `{"key":"CLICK_BORDER","callback":"fn_onClickBorder","description":"Callback when border is clicked","componentArguments":["CONTENT","BORDER_TYPE"],"dataArguments":[]}`، `{"key":"MOUSE_UP_BORDER","callback":"fn_onMouseUpBorder","description":"Callback when mouse is released on border","componentArguments":["CONTENT"],"dataArguments":[]}`، `{"key":"MOUSE_DOWN_BORDER","callback":"fn_onMouseDownBorder","description":"Callback when mouse is pressed on border","componentArguments":["CONTENT"],"dataArguments":[]}`، `{"key":"MOUSE_MOVE_BORDER","callback":"fn_onMouseMoveBorder","description":"Callback when mouse moves over border","componentArguments":["CONTENT"],"dataArguments":[]}`.

Events: `{"name":"CLICK_BORDER","callback":"fn_onClickBorder"}`، `{"name":"MOUSE_UP_BORDER","callback":"fn_onMouseUpBorder"}`، `{"name":"MOUSE_DOWN_BORDER","callback":"fn_onMouseDownBorder"}`، `{"name":"MOUSE_MOVE_BORDER","callback":"fn_onMouseMoveBorder"}`.

Examples: `border_default`، `border_arrow`.

<a id="label"></a>

## componentLabel

شناسه: `component_label`؛ ورودی: `component-manager/lazy/framework`؛ slug: `label`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Simples.Label`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_labelShow` | `boolean` | `true` |
| `prop_labelBackground` | `string \| null` | ثبت نشده |
| `prop_labelRadius` | `UtilConst.Sizes \| null` | ثبت نشده |
| `prop_labelBorderTopLeftRadiusHas` | `boolean` | `true` |
| `prop_labelBorderTopRightRadiusHas` | `boolean` | `true` |
| `prop_labelBorderBottomLeftRadiusHas` | `boolean` | `true` |
| `prop_labelBorderBottomRightRadiusHas` | `boolean` | `true` |
| `prop_labelMinWidth` | `string \| null` | `null` |
| `prop_labelTitle` | `string \| null` | `null` |
| `prop_labelFor` | `string \| null` | `null` |
| `prop_labelGroups` | `LabelGroup[] \| null` | `null` |
| `prop_labelGroupSelected` | `string \| null` | `null` |
| `prop_labelStyle` | `Record<string, string>` | `{}` |
| `prop_labelClass` | `string[]` | `[]` |
| `prop_labelColor` | `string \| null` | ثبت نشده |
| `prop_labelTooltipIcon` | `UiIcons.IIconDefinition \| null` | ثبت نشده |
| `prop_labelTooltipDescription` | `string \| null` | `null` |
| `prop_labelTooltipBackground` | `string \| null` | ثبت نشده |
| `prop_labelTooltipColor` | `string \| null` | ثبت نشده |
| `prop_labelTooltipPosition` | `ReturnType<typeof UtilStyle.Css_SizeUnit>` | ثبت نشده |
| `prop_labelTooltipDirection` | `TooltipDirectionTypes` | ثبت نشده |

Callback methods: `{"key":"CLICK","callback":"fn_onClickLabel","componentArguments":["FOR"],"dataArguments":["IS_DISABLE"]}`، `{"key":"CHANGE_GROUP","callback":"fn_onChangeLabelGroup","componentArguments":["VALUE"],"dataArguments":[]}`، `{"key":"SELECT_MENU_ITEM","callback":"fn_onSelectLabelMenuItem","componentArguments":["VALUE"],"dataArguments":[]}`.

Events: `{"name":"CLICK","callback":"fn_onClickLabel"}`، `{"name":"CHANGE_GROUP","callback":"fn_onChangeLabelGroup"}`، `{"name":"SELECT_MENU_ITEM","callback":"fn_onSelectLabelMenuItem"}`.

Examples: `label_default`، `label_clickable`، `label_with_menu_more`.

<a id="float-menu"></a>

## componentFloatMenu

شناسه: `component_float_menu`؛ ورودی: `component-manager/lazy/framework`؛ slug: `float-menu`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Basic.Position.FloatMenu`
- `Framework.UI.Category.UI.Positions.FloatMenu`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_selectorContent` | `string \| any` | `""` |
| `prop_selectorClass` | `string[]` | `[]` |
| `prop_selectorStyles` | `Record<string, string>` | `{}` |
| `prop_selectorShowType` | `ShowTypes` | `"click"` |
| `prop_floatClass` | `string[]` | `["mt-2"]` |
| `prop_floatStyles` | `Record<string, string>` | `{}` |
| `prop_floatUsePortal` | `boolean` | `false` |
| `prop_floatContent` | `string \| any` | `""` |
| `prop_floatBorderPadding` | `boolean` | `true` |
| `prop_floatDirectionType` | `DirectionTypes` | `"top"` |
| `prop_floatArrowWidth` | `number` | `10` |
| `prop_floatDistance` | `number` | `10` |
| `prop_floatBorderWidth` | `UtilConst.Sizes \| number \| null` | ثبت نشده |
| `prop_floatBorderColor` | `string \| null` | ثبت نشده |
| `prop_floatBorderRadius` | `UtilConst.Sizes \| number \| null` | ثبت نشده |
| `prop_floatWidth` | `string \| null` | `null` |
| `prop_floatMinWidth` | `string \| null` | `null` |
| `prop_floatPosition` | `string \| null` | `null` |
| `prop_floatArrowPosition` | `string \| null` | ثبت نشده |
| `prop_floatBackground` | `string \| null` | ثبت نشده |
| `prop_floatColor` | `string \| null` | `null` |
| `prop_floatShowControlWithSelf` | `boolean` | `false` |
| `prop_floatIsShow` | `boolean` | `false` |

Callback methods: در manifest ثبت نشده.

Events: در manifest ثبت نشده.

Examples: `float_menu_default`.

<a id="position-menu"></a>

## componentPositionMenu

شناسه: `component_position_menu`؛ ورودی: `component-manager/lazy/framework`؛ slug: `position-menu`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Basic.Position.PositionMenu`
- `Framework.UI.Category.UI.Positions.PositionMenu`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_menuBackgroundColor` | `string \| null` | ثبت نشده |
| `prop_menuBackgroundColor_body` | `string \| null` | ثبت نشده |
| `prop_menuBorderColor` | `string \| null` | `null` |
| `prop_menuBorderColor_body` | `string \| null` | `null` |
| `prop_menuBorderWidth_body` | `UtilConst.Sizes \| number \| null` | ثبت نشده |
| `prop_menuBorderRadiusTopLeft_body` | `UtilConst.Sizes \| number \| null` | `null` |
| `prop_menuBorderRadiusBottomLeft_body` | `UtilConst.Sizes \| number \| null` | `null` |
| `prop_menuBorderRadiusTopRight_body` | `UtilConst.Sizes \| number \| null` | `null` |
| `prop_menuBorderRadiusBottomRight_body` | `UtilConst.Sizes \| number \| null` | `null` |
| `prop_menuSelector` | `string \| any` | `""` |
| `prop_menuBody` | `string \| any` | `""` |
| `prop_menuBodyWidth` | `string \| null` | `null` |
| `prop_menuBodyHeight` | `string \| null` | `null` |
| `prop_menuBorderWidth` | `UtilConst.Sizes \| number` | ثبت نشده |
| `prop_menuBtnRejectHas` | `boolean` | `true` |
| `prop_menuBtnRejectIcon` | `any \| null` | `null` |
| `prop_menuBtnRejectTitle` | `string \| null` | `null` |
| `prop_menuBtnAcceptHas` | `boolean` | `true` |
| `prop_menuBtnAcceptIcon` | `any \| null` | `null` |
| `prop_menuBtnAcceptTitle` | `string \| null` | `null` |
| `prop_menuIsOpen` | `boolean` | `false` |

Callback methods: `{"key":"CLICK_OPEN","callback":"fn_onClickOpen","description":"Callback when menu selector is clicked to open","componentArguments":["IS_OPEN"],"dataArguments":[]}`، `{"key":"CLICK_ACCEPT","callback":"fn_onClickAccept","description":"Callback when accept button is clicked — return true to close menu","componentArguments":["BODY"],"dataArguments":[]}`، `{"key":"CLICK_REJECT","callback":"fn_onClickReject","description":"Callback when reject button is clicked","componentArguments":["BODY"],"dataArguments":[]}`.

Events: `{"name":"CLICK_OPEN","callback":"fn_onClickOpen"}`، `{"name":"CLICK_ACCEPT","callback":"fn_onClickAccept"}`، `{"name":"CLICK_REJECT","callback":"fn_onClickReject"}`.

Examples: `position_menu_default`.

<a id="element-position"></a>

## componentElementPosition

شناسه: `component_element_position`؛ ورودی: `component-manager/lazy/framework`؛ slug: `element-position`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Basic.Position.ElementPosition`
- `Framework.UI.Category.UI.Positions.ElementPosition`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_content` | `any` | `null` |
| `prop_positionClass` | `string \| string[] \| null` | `null` |
| `prop_positionStyles` | `Record<string, any>` | `{}` |
| `prop_positionWidth` | `CssLength` | `"100%"` |
| `prop_positionHeight` | `CssLength` | `null` |
| `prop_positionBackgroundColor` | `string \| null` | `null` |
| `prop_positionType` | `ElementPositionTypes` | `"absolute"` |
| `prop_positionTop` | `CssLength` | `null` |
| `prop_positionBottom` | `CssLength` | `null` |
| `prop_positionRight` | `CssLength` | `null` |
| `prop_positionLeft` | `CssLength` | `null` |
| `prop_positionStart` | `CssLength` | `null` |
| `prop_positionEnd` | `CssLength` | `null` |
| `prop_positionTranslate` | `string \| null` | `null` |
| `prop_positionZIndex` | `number \| string \| null` | `null` |

Callback methods: `{"key":"CLICK","callback":"fn_onClick","description":"Callback when the positioned element is clicked","componentArguments":[],"dataArguments":[]}`.

Events: `{"name":"CLICK","callback":"fn_onClick"}`.

Examples: `element_position_default`، `element_position_logical`، `element_position_fixed_overlay`.

<a id="tooltip"></a>

## componentTooltip

شناسه: `component_tooltip`؛ ورودی: `component-manager/lazy/framework`؛ slug: `tooltip`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Basic.Position.Tooltip`
- `Framework.UI.Category.UI.Positions.Tooltip`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_tooltipIcon` | `IconDefinition \| null` | ثبت نشده |
| `prop_tooltipIconClass` | `string[]` | `["position-relative"]` |
| `prop_tooltipIconStyles` | `Record<string, string>` | `{}` |
| `prop_tooltipIconTitle` | `string` | `""` |
| `prop_tooltipIconPosition` | `ReturnType<typeof UtilStyle.Css_SizeUnit>` | ثبت نشده |
| `prop_tooltipDescription` | `string \| null` | `null` |
| `prop_tooltipDirection` | `TooltipDirectionTypes` | `"top"` |
| `prop_tooltipBackground` | `string \| null` | ثبت نشده |
| `prop_tooltipColor` | `string \| null` | ثبت نشده |

Callback methods: در manifest ثبت نشده.

Events: در manifest ثبت نشده.

Examples: `tooltip_default`.

<a id="timer-down"></a>

## componentTimerDown

شناسه: `component_timer_down`؛ ورودی: `component-manager/lazy/framework`؛ slug: `timer-down`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Contents.TimerDown`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_backgroundColor_body` | `string \| null` | ثبت نشده |
| `prop_backgroundColor_timer` | `string \| null` | ثبت نشده |
| `prop_backgroundColor_timerEffect` | `string \| null` | ثبت نشده |
| `prop_color_timer` | `string \| null` | ثبت نشده |
| `prop_color_description` | `string \| null` | ثبت نشده |
| `prop_description` | `string \| null` | `null` |
| `prop_show_options` | `boolean` | `true` |
| `prop_tooltipIcon` | `UiIcons.IIconDefinition \| null` | ثبت نشده |
| `prop_lang_on_progress_duration` | `CoreObservable.App<string>` | ثبت نشده |
| `prop_lang_on_end_duration` | `CoreObservable.App<string>` | ثبت نشده |
| `prop_lang_btn_resend` | `CoreObservable.App<string>` | ثبت نشده |

Callback methods: `{"key":"CLICK_RETRY","callback":"fn_onClickRetry","componentArguments":[],"dataArguments":[]}`، `{"key":"FINISH_TIMER","callback":"fn_onFinishTimer","componentArguments":[],"dataArguments":[]}`.

Events: `{"name":"CLICK_RETRY","callback":"fn_onClickRetry"}`، `{"name":"FINISH_TIMER","callback":"fn_onFinishTimer"}`.

Examples: `timer_down_default`.

<a id="collapse"></a>

## componentCollapse

شناسه: `component_collapse`؛ ورودی: `component-manager/lazy/framework`؛ slug: `collapse`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Contents.Collapse`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_collapseBorderBackground` | `string \| null` | ثبت نشده |
| `prop_collapseBorderClass` | `string[]` | `[]` |
| `prop_collapseBorderStyles` | `Record<string, string>` | `{}` |
| `prop_collapseBorderColor` | `string \| null` | `null` |
| `prop_collapseBorderWidth` | `UtilConst.Sizes \| number` | ثبت نشده |
| `prop_collapseBorderRadius` | `UtilConst.Sizes \| number` | ثبت نشده |
| `prop_collapseBorderMinWidth` | `string \| null` | `null` |
| `prop_collapseIcon` | `UiIcons.IIconDefinition \| null` | `null` |
| `prop_collapseIconClass` | `string[]` | `[]` |
| `prop_collapseIconStyles` | `Record<string, string>` | `{}` |
| `prop_collapseMenuItems` | `MenuMoreEntry[]` | `[]` |
| `prop_collapseTitle` | `string \| null` | `null` |
| `prop_collapseTitleWidth` | `string` | ثبت نشده |
| `prop_collapseTitleStyles` | `Record<string, string>` | `{}` |
| `prop_collapseTitleClass` | `string[]` | `[]` |
| `prop_collapseTitleColor` | `string \| null` | ثبت نشده |
| `prop_collapseArrowStyles` | `Record<string, string>` | `{}` |
| `prop_collapseArrowClass` | `string[]` | `[]` |
| `prop_collapseBody` | `any` | `null` |
| `prop_collapseBodyStyles` | `Record<string, string>` | `{}` |
| `prop_bodyBackgroundColor` | `string \| null` | ثبت نشده |
| `prop_collapseBodyClass` | `string[]` | `[]` |
| `prop_collapseBodyIsOpen` | `boolean` | `false` |
| `prop_collapseBodyBorderColor` | `string \| null` | `null` |
| `prop_collapseBodyBorderWidth` | `UtilConst.Sizes \| number` | ثبت نشده |
| `prop_collapseBodyBorderRadius` | `UtilConst.Sizes \| number` | ثبت نشده |

Callback methods: `{"key":"CLICK","callback":"fn_onClickCollapse","componentArguments":["IS_OPEN"],"dataArguments":[]}`، `{"key":"SELECT_MENU_ITEM","callback":"fn_onSelectCollapseMenuItem","componentArguments":[],"dataArguments":[]}`.

Events: `{"name":"CLICK","callback":"fn_onClickCollapse"}`، `{"name":"SELECT_MENU_ITEM","callback":"fn_onSelectCollapseMenuItem"}`.

Examples: `collapse_default`، `collapse_clickable`، `collapse_initially_open`، `collapse_title_only`، `collapse_styled`.

<a id="collapse-line"></a>

## componentCollapseLine

شناسه: `component_collapse_line`؛ ورودی: `component-manager/lazy/framework`؛ slug: `collapse-line`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Contents.CollapseLine`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_collapseLineCanCollapse` | `boolean` | `false` |
| `prop_collapseLineBodyIsOpen` | `boolean` | `false` |
| `prop_collapseLineTitle` | `string \| null` | `null` |
| `prop_collapseLineBody` | `unknown \| null` | `null` |
| `prop_lineBackground` | `string \| null` | ثبت نشده |
| `prop_isCenter` | `boolean` | `true` |
| `prop_collapseLineThickness` | `number \| string` | `1` |
| `prop_collapseLineClass` | `string[]` | `[]` |
| `prop_collapseLineStyles` | `Record<string, string>` | `{}` |
| `prop_collapseLineTitleClass` | `string[]` | `[]` |
| `prop_collapseLineTitleStyles` | `Record<string, string>` | `{}` |
| `prop_collapseLineBodyClass` | `string[]` | `[]` |
| `prop_collapseLineBodyStyles` | `Record<string, string>` | `{}` |
| `prop_collapseLineArrowClass` | `string[]` | `[]` |
| `prop_collapseLineArrowStyles` | `Record<string, string>` | `{}` |

Callback methods: `{"key":"CLICK","callback":"fn_onClickCollapseLine","componentArguments":["IS_OPEN"],"dataArguments":[]}`.

Events: `{"name":"CLICK","callback":"fn_onClickCollapseLine"}`.

Examples: `collapse_line_default`، `collapse_line_labeled`، `collapse_line_body_always_visible`، `collapse_line_collapsible`، `collapse_line_direction_aligned`.

<a id="recycler-view"></a>

## componentRecyclerView

شناسه: `component_recycler_view`؛ ورودی: `component-manager/lazy/framework`؛ slug: `recycler-view`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Contents.RecyclerView`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_formClass` | `string[]` | `[]` |
| `prop_formStyles` | `Record<string, string>` | `{}` |
| `prop_formDirection` | `DirectionType` | `"vertical"` |
| `prop_formComponents` | `any[]` | `[]` |

Callback methods: در manifest ثبت نشده.

Events: در manifest ثبت نشده.

Examples: `recycler_view_horizontal`، `recycler_view_vertical`.

<a id="tabs"></a>

## componentTabs

شناسه: `component_tabs`؛ ورودی: `component-manager/lazy/framework`؛ slug: `tabs`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Contents.Tabs`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_borderBackgroundSelected` | `string \| null` | ثبت نشده |
| `prop_borderBackgroundUnselected` | `string \| null` | ثبت نشده |
| `prop_borderBackgroundBefore` | `string \| null` | ثبت نشده |
| `prop_borderBackgroundAfter` | `string \| null` | ثبت نشده |
| `prop_borderClass` | `string[]` | `[]` |
| `prop_borderStyles` | `Record<string, string>` | `{"overflow":"hidden"}` |
| `prop_borderColor` | `string \| null` | `null` |
| `prop_borderWidth` | `UtilConst.Sizes \| number \| null` | `null` |
| `prop_borderRadius` | `UtilConst.Sizes \| number` | ثبت نشده |
| `prop_borderMinWidth` | `string \| null` | `"120px"` |
| `prop_iconClass` | `string[]` | `[]` |
| `prop_iconStyles` | `Record<string, string>` | `{}` |
| `prop_titleStyles` | `Record<string, string>` | `{}` |
| `prop_titleClass` | `string[]` | `[]` |
| `prop_titleColorSelected` | `string \| null` | ثبت نشده |
| `prop_titleColorUnselected` | `string \| null` | ثبت نشده |
| `prop_bodyStyles` | `Record<string, string>` | `{}` |
| `prop_bodyClass` | `string[]` | `[]` |
| `prop_bodyBackgroundColor` | `string \| null` | ثبت نشده |
| `prop_bodyBorderColor` | `string \| null` | `null` |
| `prop_bodyBorderWidth` | `UtilConst.Sizes \| number` | ثبت نشده |
| `prop_bodyBorderRadius` | `UtilConst.Sizes \| number` | ثبت نشده |
| `prop_tabs` | `TabType[]` | `[]` |
| `prop_tabsView` | `TabsViewType` | `"full_width"` |
| `prop_tabSelected` | `string \| number \| null` | `null` |

Callback methods: `{"key":"CLICK_TAB","callback":"fn_onClickTab","componentArguments":["TAB_SELECTED"],"dataArguments":[]}`، `{"key":"CLICK_BODY","callback":"fn_onClickBody","componentArguments":["TAB_SELECTED"],"dataArguments":[]}`.

Events: `{"name":"CLICK_TAB","callback":"fn_onClickTab"}`، `{"name":"CLICK_BODY","callback":"fn_onClickBody"}`.

Examples: `tabs_full_width`، `tabs_float`.

<a id="validate"></a>

## componentValidate

شناسه: `component_validate`؛ ورودی: `component-manager/lazy/framework`؛ slug: `validate`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Inputs.Validate`
- `Framework.UI.Category.UI.Fetch.Inputs.V1.Validate`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_listRules` | `ValidatorRule[]` | `[]` |
| `prop_msgRules` | `Record<string, string> \| null` | `null` |
| `prop_reference` | `string` | `""` |
| `prop_referenceComponent` | `any` | `null` |
| `prop_isAbsolute` | `boolean` | `false` |
| `prop_title` | `string` | `"---"` |
| `prop_iconSuccess` | `UiIcons.IIconDefinition \| null` | `null` |
| `prop_iconError` | `UiIcons.IIconDefinition \| null` | `null` |
| `prop_size` | `UtilConst.Sizes` | ثبت نشده |
| `prop_value` | `string` | `""` |

Callback methods: `{"key":"CHANGE","callback":"fn_onChangeValidate","componentArguments":[],"dataArguments":["IS_VALID","MESSAGES","VALUE"]}`.

Events: `{"name":"CHANGE","callback":"fn_onChangeValidate"}`.

Examples: `validate_default`.

<a id="error-is-empty"></a>

## componentErrorIsEmpty

شناسه: `component_error_is_empty`؛ ورودی: `component-manager/lazy/framework`؛ slug: `error-is-empty`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Contents.ErrorIsEmpty`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_borderClass` | `string[]` | `["p-2"]` |
| `prop_borderStyles` | `Record<string, string>` | `{}` |
| `prop_borderColor` | `string \| null` | ثبت نشده |
| `prop_icon` | `UiIcons.IIconDefinition \| null` | ثبت نشده |
| `prop_iconClass` | `string[]` | `["font-30pt","text-danger"]` |
| `prop_iconStyles` | `Record<string, string>` | `{"display":"block","text-align":"center"}` |
| `prop_title` | `string` | `""` |
| `prop_titleColor` | `string \| null` | ثبت نشده |
| `prop_titleClass` | `string[]` | `["text-center"]` |
| `prop_titleStyles` | `Record<string, string>` | `{}` |
| `prop_btnHas` | `boolean` | `false` |
| `prop_btnClass` | `string[]` | `["mx-auto"]` |
| `prop_btnStyles` | `Record<string, string>` | `{"cursor":"pointer"}` |
| `prop_btnTitle` | `string \| null` | `null` |
| `prop_btnIcon` | `UiIcons.IIconDefinition \| null` | ثبت نشده |

Callback methods: `{"key":"BTN_CLICK","callback":"fn_onBtnClick","componentArguments":["TITLE"],"dataArguments":[]}`.

Events: `{"name":"BTN_CLICK","callback":"fn_onBtnClick"}`.

Examples: `error_is_empty_default`.

<a id="web-code"></a>

## componentWebCode

شناسه: `component_web_code`؛ ورودی: `component-manager/lazy/framework`؛ slug: `web-code`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Contents.WebCode`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_icon` | `UiIcons.IIconDefinition \| null` | ثبت نشده |
| `prop_iconClass` | `string[]` | `[]` |
| `prop_iconStyles` | `Record<string, string>` | `{}` |
| `prop_background` | `string \| null` | ثبت نشده |
| `prop_btnRetryHas` | `boolean` | `true` |
| `prop_btnRetryTitle` | `string \| null` | `null` |
| `prop_btnRetryClass` | `string[]` | `[]` |
| `prop_btnRetryIcon` | `UiIcons.IIconDefinition \| null` | ثبت نشده |
| `prop_hasBtnClose` | `boolean` | `true` |

Callback methods: `{"key":"RETRY_CLICK","callback":"fn_onRetryClick","componentArguments":["TITLE"],"dataArguments":[]}`.

Events: `{"name":"RETRY_CLICK","callback":"fn_onRetryClick"}`.

Examples: `web_code_default`.

<a id="code-mirror"></a>

## componentCodeMirror

شناسه: `component_code_mirror`؛ ورودی: `component-manager/lazy/framework`؛ slug: `code-mirror`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Tools.Code.CodeMirror`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_title` | `string \| null` | `null` |
| `prop_canRun` | `boolean` | `false` |
| `prop_run` | `CodeMirrorRunHandler \| null` | `null` |
| `prop_value` | `string` | `""` |
| `prop_language` | `CodeMirrorLanguage` | `"html"` |
| `prop_isReadOnly` | `boolean` | `false` |
| `prop_placeholder` | `string \| null` | `null` |
| `prop_lineWrapping` | `boolean` | `true` |
| `prop_editorHeight` | `string \| null` | `null` |
| `prop_numbersBackgroundColor` | `string` | ثبت نشده |
| `prop_numbersColor` | `string` | ثبت نشده |
| `prop_numberActiveBackgroundColor` | `string` | ثبت نشده |
| `prop_lineActiveBackgroundColor` | `string` | ثبت نشده |
| `prop_themeLightBackgroundColor` | `string` | ثبت نشده |
| `prop_themeDarkBackgroundColor` | `string` | ثبت نشده |

Callback methods: `{"key":"CHANGE","callback":"fn_onChange","componentArguments":["VALUE","LANGUAGE"],"dataArguments":["VALUE","LANGUAGE"]}`.

Events: `{"name":"CHANGE","callback":"fn_onChange"}`.

Examples: `code_mirror_default`، `code_mirror_javascript`، `code_mirror_read_only`.

<a id="console"></a>

## componentConsole

شناسه: `component_console`؛ ورودی: `component-manager/lazy/framework`؛ slug: `console`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Tools.Code.Console`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_entries` | `ConsoleEntry[] \| CoreObservable.App<ConsoleEntry[]>` | `[]` |
| `prop_maxEntries` | `number` | `500` |
| `prop_autoScroll` | `boolean` | `true` |
| `prop_showLevelFilter` | `boolean` | `true` |
| `prop_showClearButton` | `boolean` | `true` |
| `prop_placeholder` | `string \| CoreObservable.App<string>` | ثبت نشده |
| `prop_componentBorderSelector` | `string \| null` | `null` |
| `prop_componentBorderAppend` | `boolean` | `false` |
| `prop_componentBorderClassList` | `string[]` | `[]` |
| `prop_componentBorderElementStyles` | `Record<string, any>` | `{}` |
| `prop_componentBorderShow` | `boolean` | `true` |
| `prop_componentBorderStructureClass` | `string[] \| null` | `null` |
| `prop_componentBorderStructureStyles` | `Record<string, string> \| null` | `null` |
| `prop_componentBorderContentSize` | `DefaultOf<typeof BorderProps.prop_contentSize>` | ثبت نشده |
| `prop_componentBorderContentColor` | `DefaultOf<typeof BorderProps.prop_contentColor>` | ثبت نشده |
| `prop_componentBorderContentColorHover` | `DefaultOf<typeof BorderProps.prop_contentColor_hover>` | ثبت نشده |
| `prop_componentBorderContentBackgroundColor` | `DefaultOf<typeof BorderProps.prop_contentBackgroundColor>` | ثبت نشده |
| `prop_componentBorderContentBackgroundColorHover` | `DefaultOf<typeof BorderProps.prop_contentBackgroundColor_hover>` | ثبت نشده |
| `prop_componentBorderColor` | `DefaultOf<typeof BorderProps.prop_borderColor>` | ثبت نشده |
| `prop_componentBorderColorHover` | `DefaultOf<typeof BorderProps.prop_borderColor_hover>` | ثبت نشده |
| `prop_componentBorderClass` | `string[]` | `["shadow-sm","position-relative"]` |
| `prop_componentBorderStyles` | `DefaultOf<typeof BorderProps.prop_borderStyles>` | ثبت نشده |
| `prop_componentBorderType` | `DefaultOf<typeof BorderProps.prop_borderType>` | ثبت نشده |
| `prop_componentBorderOpacity` | `DefaultOf<typeof BorderProps.prop_borderOpacity>` | ثبت نشده |
| `prop_componentBorderArrowType` | `DefaultOf<typeof BorderProps.prop_borderArrowType>` | ثبت نشده |
| `prop_componentBorderArrowWidth` | `DefaultOf<typeof BorderProps.prop_borderArrowWidth>` | ثبت نشده |
| `prop_componentBorderArrowPosition` | `DefaultOf<typeof BorderProps.prop_borderArrowPosition>` | ثبت نشده |
| `prop_componentBorderMinWidth` | `DefaultOf<typeof BorderProps.prop_minWidth>` | ثبت نشده |
| `prop_componentBorderWidth` | `DefaultOf<typeof BorderProps.prop_width>` | ثبت نشده |
| `prop_componentBorderTopLeftRadiusHas` | `DefaultOf<typeof BorderProps.prop_borderTopLeftRadiusHas>` | ثبت نشده |
| `prop_componentBorderTopRightRadiusHas` | `DefaultOf<typeof BorderProps.prop_borderTopRightRadiusHas>` | ثبت نشده |
| `prop_componentBorderBottomLeftRadiusHas` | `DefaultOf<typeof BorderProps.prop_borderBottomLeftRadiusHas>` | ثبت نشده |
| `prop_componentBorderBottomRightRadiusHas` | `DefaultOf<typeof BorderProps.prop_borderBottomRightRadiusHas>` | ثبت نشده |
| `prop_componentBorderTopHas` | `DefaultOf<typeof BorderProps.prop_borderTopHas>` | ثبت نشده |
| `prop_componentBorderRightHas` | `DefaultOf<typeof BorderProps.prop_borderRightHas>` | ثبت نشده |
| `prop_componentBorderBottomHas` | `DefaultOf<typeof BorderProps.prop_borderBottomHas>` | ثبت نشده |
| `prop_componentBorderLeftHas` | `DefaultOf<typeof BorderProps.prop_borderLeftHas>` | ثبت نشده |

Callback methods: `{"key":"CLEAR","callback":"fn_onClear","componentArguments":["ENTRIES"],"dataArguments":["COUNT"]}`، `{"key":"ENTRY","callback":"fn_onEntry","componentArguments":["ENTRIES"],"dataArguments":["ENTRY","LEVEL"]}`، `{"key":"FILTER_CHANGE","callback":"fn_onFilterChange","componentArguments":[],"dataArguments":["LEVEL"]}`.

Events: `{"name":"CLEAR","callback":"fn_onClear"}`، `{"name":"ENTRY","callback":"fn_onEntry"}`، `{"name":"FILTER_CHANGE","callback":"fn_onFilterChange"}`.

Examples: `console_default`، `console_levels`، `console_objects`.

<a id="json-tree"></a>

## componentJsonTree

شناسه: `component_json_tree`؛ ورودی: `component-manager/lazy/framework`؛ slug: `json-tree`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Tools.DataType.JsonTree`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_data` | `JsonValue \| undefined \| CoreObservable.App<JsonValue \| undefined>` | ثبت نشده |
| `prop_initialExpandDepth` | `number` | `1` |
| `prop_maxDepth` | `number` | `32` |
| `prop_maxNodes` | `number` | `2000` |
| `prop_showSearch` | `boolean` | `true` |
| `prop_showExpandControls` | `boolean` | `true` |
| `prop_showCopyButton` | `boolean` | `true` |
| `prop_treeHorizontalScroll` | `boolean` | `false` |
| `prop_treeFillHeight` | `boolean` | `false` |
| `prop_searchPlaceholder` | `string \| CoreObservable.App<string>` | ثبت نشده |
| `prop_emptyText` | `string \| CoreObservable.App<string>` | ثبت نشده |
| `prop_headerBackgroundColor` | `string \| null` | ثبت نشده |
| `prop_componentBorderSelector` | `string \| null` | `null` |
| `prop_componentBorderAppend` | `boolean` | `false` |
| `prop_componentBorderClassList` | `string[]` | `[]` |
| `prop_componentBorderElementStyles` | `Record<string, any>` | `{}` |
| `prop_componentBorderShow` | `boolean` | `true` |
| `prop_componentBorderStructureClass` | `string[] \| null` | `null` |
| `prop_componentBorderStructureStyles` | `Record<string, string> \| null` | `null` |
| `prop_componentBorderContentSize` | `DefaultOf<typeof BorderProps.prop_contentSize>` | ثبت نشده |
| `prop_componentBorderContentColor` | `DefaultOf<typeof BorderProps.prop_contentColor>` | ثبت نشده |
| `prop_componentBorderContentColorHover` | `DefaultOf<typeof BorderProps.prop_contentColor_hover>` | ثبت نشده |
| `prop_componentBorderContentBackgroundColor` | `DefaultOf<typeof BorderProps.prop_contentBackgroundColor>` | ثبت نشده |
| `prop_componentBorderContentBackgroundColorHover` | `DefaultOf<typeof BorderProps.prop_contentBackgroundColor_hover>` | ثبت نشده |
| `prop_componentBorderColor` | `DefaultOf<typeof BorderProps.prop_borderColor>` | ثبت نشده |
| `prop_componentBorderColorHover` | `DefaultOf<typeof BorderProps.prop_borderColor_hover>` | ثبت نشده |
| `prop_componentBorderClass` | `string[]` | `["shadow-sm","position-relative"]` |
| `prop_componentBorderStyles` | `DefaultOf<typeof BorderProps.prop_borderStyles>` | ثبت نشده |
| `prop_componentBorderType` | `DefaultOf<typeof BorderProps.prop_borderType>` | ثبت نشده |
| `prop_componentBorderOpacity` | `DefaultOf<typeof BorderProps.prop_borderOpacity>` | ثبت نشده |
| `prop_componentBorderArrowType` | `DefaultOf<typeof BorderProps.prop_borderArrowType>` | ثبت نشده |
| `prop_componentBorderArrowWidth` | `DefaultOf<typeof BorderProps.prop_borderArrowWidth>` | ثبت نشده |
| `prop_componentBorderArrowPosition` | `DefaultOf<typeof BorderProps.prop_borderArrowPosition>` | ثبت نشده |
| `prop_componentBorderMinWidth` | `DefaultOf<typeof BorderProps.prop_minWidth>` | ثبت نشده |
| `prop_componentBorderWidth` | `DefaultOf<typeof BorderProps.prop_width>` | ثبت نشده |
| `prop_componentBorderTopLeftRadiusHas` | `DefaultOf<typeof BorderProps.prop_borderTopLeftRadiusHas>` | ثبت نشده |
| `prop_componentBorderTopRightRadiusHas` | `DefaultOf<typeof BorderProps.prop_borderTopRightRadiusHas>` | ثبت نشده |
| `prop_componentBorderBottomLeftRadiusHas` | `DefaultOf<typeof BorderProps.prop_borderBottomLeftRadiusHas>` | ثبت نشده |
| `prop_componentBorderBottomRightRadiusHas` | `DefaultOf<typeof BorderProps.prop_borderBottomRightRadiusHas>` | ثبت نشده |
| `prop_componentBorderTopHas` | `DefaultOf<typeof BorderProps.prop_borderTopHas>` | ثبت نشده |
| `prop_componentBorderRightHas` | `DefaultOf<typeof BorderProps.prop_borderRightHas>` | ثبت نشده |
| `prop_componentBorderBottomHas` | `DefaultOf<typeof BorderProps.prop_borderBottomHas>` | ثبت نشده |
| `prop_componentBorderLeftHas` | `DefaultOf<typeof BorderProps.prop_borderLeftHas>` | ثبت نشده |

Callback methods: `{"key":"NODE_TOGGLE","callback":"fn_onNodeToggle","componentArguments":["DATA"],"dataArguments":["PATH","EXPANDED","VALUE"]}`، `{"key":"SEARCH_CHANGE","callback":"fn_onSearchChange","componentArguments":[],"dataArguments":["QUERY"]}`، `{"key":"EXPAND_ALL","callback":"fn_onExpandAll","componentArguments":[],"dataArguments":["COUNT"]}`، `{"key":"COLLAPSE_ALL","callback":"fn_onCollapseAll","componentArguments":[],"dataArguments":["COUNT"]}`، `{"key":"COPY","callback":"fn_onCopy","componentArguments":["DATA"],"dataArguments":["SUCCESS","PATH","VALUE"]}`.

Events: `{"name":"NODE_TOGGLE","callback":"fn_onNodeToggle"}`، `{"name":"SEARCH_CHANGE","callback":"fn_onSearchChange"}`، `{"name":"EXPAND_ALL","callback":"fn_onExpandAll"}`، `{"name":"COLLAPSE_ALL","callback":"fn_onCollapseAll"}`، `{"name":"COPY","callback":"fn_onCopy"}`.

Examples: `json_tree_default`، `json_tree_nested`، `json_tree_search_controls`.

<a id="window"></a>

## componentWindow

شناسه: `component_window`؛ ورودی: `component-manager/lazy/framework`؛ slug: `window`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Contents.Window`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_blurBackgroundColor` | `string` | ثبت نشده |
| `prop_windowBackgroundColor` | `string` | ثبت نشده |
| `prop_windowWidth` | `number` | `700` |
| `prop_windowHeight` | `number` | `400` |
| `prop_windowRound` | `string` | ثبت نشده |
| `prop_headerBackgroundColor` | `string` | ثبت نشده |
| `prop_headerTitleColor` | `string` | ثبت نشده |
| `prop_header` | `CoreReactive.App \| string \| null` | `null` |
| `prop_body` | `CoreReactive.App \| string \| null` | `null` |
| `prop_footer` | `CoreReactive.App \| string \| null` | `null` |
| `prop_showBtnResize` | `boolean` | `true` |
| `prop_showBtnClose` | `boolean` | `true` |
| `prop_isVisible` | `boolean` | `false` |
| `prop_isFullSize` | `boolean` | `false` |
| `prop_title` | `string` | `""` |
| `prop_content` | `string` | `""` |
| `prop_acceptText` | `string` | `"Confirm"` |
| `prop_cancelText` | `string` | `"Cancel"` |
| `prop_showCancel` | `boolean` | `true` |
| `prop_showAccept` | `boolean` | `true` |
| `prop_closeOnAccept` | `boolean` | `true` |
| `prop_closeOnOverlay` | `boolean` | `true` |

Callback methods: `{"key":"CLOSE","callback":"fn_onClickClose","componentArguments":[],"dataArguments":[]}`، `{"key":"OPEN","callback":"fn_onClickOpen","componentArguments":[],"dataArguments":[]}`، `{"key":"RESIZE","callback":"fn_onClickResize","componentArguments":[],"dataArguments":[]}`، `{"key":"MINIMIZE","callback":"fn_onClickMinimize","componentArguments":[],"dataArguments":[]}`، `{"key":"CLICK_WINDOW","callback":"fn_onClickWindow","componentArguments":[],"dataArguments":[]}`، `{"key":"CLICK_OVERLAY","callback":"fn_onClickOverlay","componentArguments":[],"dataArguments":[]}`، `{"key":"ACCEPT","callback":"fn_onAccept","componentArguments":[],"dataArguments":[]}`، `{"key":"CANCEL","callback":"fn_onCancel","componentArguments":[],"dataArguments":[]}`.

Events: `{"name":"CLOSE","callback":"fn_onClickClose"}`، `{"name":"OPEN","callback":"fn_onClickOpen"}`، `{"name":"RESIZE","callback":"fn_onClickResize"}`، `{"name":"MINIMIZE","callback":"fn_onClickMinimize"}`، `{"name":"CLICK_WINDOW","callback":"fn_onClickWindow"}`، `{"name":"CLICK_OVERLAY","callback":"fn_onClickOverlay"}`، `{"name":"ACCEPT","callback":"fn_onAccept"}`، `{"name":"CANCEL","callback":"fn_onCancel"}`.

Examples: `window_default`.

<a id="window-confirm"></a>

## componentWindowConfirm

شناسه: `component_window_confirm`؛ ورودی: `component-manager/lazy/framework`؛ slug: `window-confirm`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Contents.WindowConfirm`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_icon` | `UiIcons.IIconDefinition \| null` | ثبت نشده |
| `prop_message` | `string` | `""` |
| `prop_title` | `string` | `""` |
| `prop_acceptText` | `string` | `"Confirm"` |
| `prop_cancelText` | `string` | `"Cancel"` |
| `prop_showCancel` | `boolean` | `true` |
| `prop_showAccept` | `boolean` | `true` |
| `prop_closeOnOverlay` | `boolean` | `true` |
| `prop_windowWidth` | `number` | `400` |
| `prop_windowHeight` | `number` | `200` |

Callback methods: `{"key":"CONFIRM","callback":"fn_onConfirm","componentArguments":[],"dataArguments":[]}`، `{"key":"CANCEL","callback":"fn_onCancel","componentArguments":[],"dataArguments":[]}`.

Events: `{"name":"CONFIRM","callback":"fn_onConfirm"}`، `{"name":"CANCEL","callback":"fn_onCancel"}`.

Examples: `window_confirm_default`.

<a id="table"></a>

## componentTable

شناسه: `component_table`؛ ورودی: `component-manager/lazy/framework`؛ slug: `table`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Contents.Table`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_size` | `UtilConst.Sizes` | ثبت نشده |
| `prop_hasColNumber` | `boolean` | `true` |
| `prop_tableClass` | `string[]` | `["table"]` |
| `prop_tableStyles` | `Record<string, string>` | `{}` |
| `prop_tableBordered` | `boolean` | `false` |
| `prop_tableStriped` | `boolean` | `false` |
| `prop_tableHover` | `boolean` | `false` |
| `prop_tableBorderless` | `boolean` | `false` |
| `prop_tableHeadClass` | `string[]` | `[]` |
| `prop_tableHeadStyles` | `Record<string, string>` | `{}` |
| `prop_tableItemHeadClass` | `string[]` | `[]` |
| `prop_tableItemHeadStyles` | `Record<string, string>` | `{}` |
| `prop_backgroundColorIconColumnSelector` | `string \| null` | `null` |
| `prop_colorIconColumnSelector` | `string \| null` | `null` |
| `prop_order` | `string[]` | `[]` |
| `prop_header` | `TableHeaderItem[]` | `[]` |
| `prop_headerIconSize` | `number` | `20` |
| `prop_headerIconColor` | `string` | ثبت نشده |
| `prop_tableBodyClass` | `string[]` | `[]` |
| `prop_tableBodyStyles` | `Record<string, string>` | `{}` |
| `prop_tableItemBodyClass` | `string[]` | `[]` |
| `prop_tableItemBodyStyles` | `Record<string, string>` | `{}` |
| `prop_tableItemBodyHoverStyles` | `Record<string, string>` | `{}` |
| `prop_data` | `TableDataRow[]` | `[]` |
| `prop_pageSize` | `number \| null` | `null` |
| `prop_pageSelected` | `number` | `1` |
| `prop_valueType` | `TableSelectedType` | `0` |
| `prop_valueRow` | `number \| null` | `null` |
| `prop_valueCol` | `number \| null` | `null` |
| `prop_valueRow_backgroundColor` | `string` | `""` |
| `prop_valueCol_backgroundColor` | `string` | `""` |
| `prop_valueCol_textColor` | `string` | `""` |
| `prop_rowOptions` | `TableRowOption[]` | `[]` |
| `prop_marginAfterHoverRow` | `boolean` | `false` |
| `prop_rowOptionsColor` | `string` | `""` |
| `prop_rowOptionsItemColor` | `string` | `""` |
| `prop_hasColSelector` | `boolean` | `true` |
| `prop_doColSelector` | `boolean` | `true` |

Callback methods: `{"key":"SELECT_COL","callback":"fn_onSelectCol","componentArguments":[],"dataArguments":["key","colIndex","rowIndex","value"]}`، `{"key":"CLICK_OPTION_CARD","callback":"fn_onClickOptionCard","componentArguments":[],"dataArguments":["optionName","optionId","rowIndex","row","option","value"]}`، `{"key":"CALLBACK_COL_SELECTOR","callback":"fn_onCallbackColSelector","componentArguments":[],"dataArguments":["order","isComplete"]}`.

Events: `{"name":"SELECT_COL","callback":"fn_onSelectCol"}`، `{"name":"CLICK_OPTION_CARD","callback":"fn_onClickOptionCard"}`، `{"name":"CALLBACK_COL_SELECTOR","callback":"fn_onCallbackColSelector"}`.

Examples: `table_default`.

<a id="table-responsible"></a>

## componentTableResponsible

شناسه: `component_table_responsible`؛ ورودی: `component-manager/lazy/framework`؛ slug: `table-responsible`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Contents.TableResponsible`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_viewMode` | `TableResponsibleViewMode` | `"auto"` |
| `prop_mobileBreakpoint` | `number \| null` | `null` |
| `prop_formClass` | `string[]` | `[]` |
| `prop_formStyles` | `Record<string, string>` | `{}` |
| `prop_size` | `UtilConst.Sizes` | ثبت نشده |
| `prop_order` | `string[]` | `[]` |
| `prop_header` | `TableResponsibleHeaderItem[]` | `[]` |
| `prop_data` | `TableDataRow[]` | `[]` |
| `prop_rowKey` | `string \| null` | `null` |
| `prop_rowOptions` | `TableResponsibleRowOption[]` | `[]` |
| `prop_marginAfterHoverRow` | `boolean` | `false` |
| `prop_doColSelector` | `boolean` | `true` |
| `prop_headerBackgroundColor` | `string` | ثبت نشده |
| `prop_headerColor` | `string` | ثبت نشده |
| `prop_bodyBackgroundColor` | `string` | ثبت نشده |
| `prop_bodyColor` | `string` | ثبت نشده |
| `prop_bodyHoverBackgroundColor` | `string` | ثبت نشده |
| `prop_bodyHoverColor` | `string` | ثبت نشده |
| `prop_columnSelectorBackgroundColor` | `string \| null` | ثبت نشده |
| `prop_columnSelectorColor` | `string \| null` | ثبت نشده |
| `prop_cardIconColor` | `string` | ثبت نشده |
| `prop_headerIconSize` | `number` | `20` |

Callback methods: `{"key":"CLICK_ROW_OPTION","callback":"fn_onClickRowOption","componentArguments":[],"dataArguments":[]}`، `{"key":"CALLBACK_COL_SELECTOR","callback":"fn_onCallbackColSelector","componentArguments":[],"dataArguments":["order","isComplete"]}`، `{"key":"CHANGE_VIEW_MODE","callback":"fn_onChangeViewMode","componentArguments":[],"dataArguments":["viewMode"]}`.

Events: `{"name":"CLICK_ROW_OPTION","callback":"fn_onClickRowOption"}`، `{"name":"CALLBACK_COL_SELECTOR","callback":"fn_onCallbackColSelector"}`، `{"name":"CHANGE_VIEW_MODE","callback":"fn_onChangeViewMode"}`.

Examples: `table_responsible_default`، `table_responsible_responsive`، `table_responsible_table_only`، `table_responsible_cards_only`، `table_responsible_row_options`.

<a id="table-edit"></a>

## componentTableEdit

شناسه: `component_table_edit`؛ ورودی: `component-manager/lazy/framework`؛ slug: `table-edit`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Contents.TableEdit`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_columns` | `TableEditColumn[]` | `[]` |
| `prop_data` | `TableEditRow[]` | `[]` |
| `prop_editors` | `TableEditEditorRegistry` | `{}` |
| `prop_readOnly` | `boolean` | `false` |
| `prop_allowAdd` | `boolean` | `true` |
| `prop_allowDelete` | `boolean` | `true` |
| `prop_hasBtnAdd` | `boolean` | `true` |
| `prop_hasOptionDelete` | `boolean` | `true` |
| `prop_rowOptions` | `unknown` | ثبت نشده |
| `prop_viewMode` | `unknown` | ثبت نشده |
| `prop_mobileBreakpoint` | `unknown` | ثبت نشده |
| `prop_size` | `unknown` | ثبت نشده |

Callback methods: `{"key":"CELL_CHANGE","callback":"fn_onCellChange","componentArguments":[],"dataArguments":[]}`، `{"key":"DATA_CHANGE","callback":"fn_onDataChange","componentArguments":[],"dataArguments":[]}`، `{"key":"ROW_ADD","callback":"fn_onRowAdd","componentArguments":[],"dataArguments":[]}`، `{"key":"ROW_DELETE","callback":"fn_onRowDelete","componentArguments":[],"dataArguments":[]}`، `{"key":"CLICK_ROW_OPTION","callback":"fn_onClickRowOption","componentArguments":[],"dataArguments":[]}`.

Events: `{"name":"CELL_CHANGE","callback":"fn_onCellChange"}`، `{"name":"DATA_CHANGE","callback":"fn_onDataChange"}`، `{"name":"ROW_ADD","callback":"fn_onRowAdd"}`، `{"name":"ROW_DELETE","callback":"fn_onRowDelete"}`، `{"name":"CLICK_ROW_OPTION","callback":"fn_onClickRowOption"}`.

Examples: در manifest ثبت نشده.

<a id="input-check-box"></a>

## componentInputCheckBox

شناسه: `component_input_check_box`؛ ورودی: `component-manager/lazy/framework`؛ slug: `input-check-box`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Inputs.InputCheckBox`
- `Framework.UI.Category.UI.Fetch.Inputs.V1.InputCheckBox`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_value` | `any` | `false` |
| `prop_isDisable` | `boolean` | `false` |
| `prop_name` | `string` | `""` |
| `prop_borderIconClass` | `string[]` | `[]` |
| `prop_borderIconStyles` | `Record<string, string>` | `{}` |
| `prop_borderIconColor_selected` | `string \| null` | ثبت نشده |
| `prop_borderIconColor_unSelected` | `string \| null` | ثبت نشده |
| `prop_borderIconColor_disable` | `string \| null` | ثبت نشده |
| `prop_borderIconWidth` | `UtilConst.Sizes \| number` | ثبت نشده |
| `prop_borderIconRadius` | `UtilConst.Sizes \| number` | ثبت نشده |
| `prop_borderIconOpacity` | `number \| null` | `100` |
| `prop_borderIconBackground_selected` | `string \| null` | ثبت نشده |
| `prop_borderIconBackground_unSelected` | `string \| null` | ثبت نشده |
| `prop_borderIconBackground_disable` | `string \| null` | ثبت نشده |
| `prop_icon` | `UiIcons.TIconInstance \| null` | `null` |
| `prop_iconClass` | `string[]` | `[]` |
| `prop_iconStyles` | `Record<string, string>` | `{}` |
| `prop_title` | `string` | `""` |
| `prop_titleShow` | `boolean` | `true` |
| `prop_titleClass` | `string[]` | `[]` |
| `prop_titleStyles` | `Record<string, string>` | `{}` |
| `prop_titleColor_selected` | `string \| null` | ثبت نشده |
| `prop_titleColor_unSelected` | `string \| null` | ثبت نشده |
| `prop_titleColor_disable` | `string \| null` | ثبت نشده |
| `prop_listRules` | `ValidatorRule[]` | `[]` |
| `prop_msgRules` | `Record<string, string> \| null` | `null` |
| `prop_validateSize` | `UtilConst.Sizes` | ثبت نشده |
| `prop_iconSuccess` | `UiIcons.IIconDefinition \| null` | `null` |
| `prop_iconError` | `UiIcons.IIconDefinition \| null` | `null` |

Callback methods: `{"key":"CLICK","callback":"fn_onClickCheckbox","componentArguments":["IS_DISABLE","VALUE"],"dataArguments":[]}`.

Events: `{"name":"CLICK","callback":"fn_onClickCheckbox"}`.

Examples: `input_check_box_default`.

<a id="input-radio-box"></a>

## componentInputRadioBox

شناسه: `component_input_radio_box`؛ ورودی: `component-manager/lazy/framework`؛ slug: `input-radio-box`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Inputs.InputRadioBox`
- `Framework.UI.Category.UI.Fetch.Inputs.V1.InputRadioBox`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_name` | `string \| null` | `null` |
| `prop_title` | `string` | `""` |
| `prop_options` | `RadioOptionItem[]` | `[]` |
| `prop_itemSelected` | `string \| number \| null` | `null` |
| `prop_direction` | `RadioBoxDirection` | `"vertical"` |
| `prop_firstCallback` | `boolean` | `false` |
| `prop_borderIconClass` | `string[]` | `[]` |
| `prop_borderIconStyles` | `Record<string, string>` | `{}` |
| `prop_borderIconColor_selected` | `string \| null` | ثبت نشده |
| `prop_borderIconColor_unSelected` | `string \| null` | ثبت نشده |
| `prop_borderIconColor_disable` | `string \| null` | ثبت نشده |
| `prop_borderIconWidth` | `UtilConst.Sizes \| number` | ثبت نشده |
| `prop_borderIconRadius` | `UtilConst.Sizes \| number` | `999` |
| `prop_borderIconOpacity` | `number \| null` | `100` |
| `prop_borderIconBackground_selected` | `string \| null` | ثبت نشده |
| `prop_borderIconBackground_unSelected` | `string \| null` | ثبت نشده |
| `prop_borderIconBackground_disable` | `string \| null` | ثبت نشده |
| `prop_icon` | `UiIcons.TIconInstance \| null` | `null` |
| `prop_iconClass` | `string[]` | `[]` |
| `prop_iconStyles` | `Record<string, string>` | `{}` |
| `prop_titleShow` | `boolean` | `true` |
| `prop_titleClass` | `string[]` | `[]` |
| `prop_titleStyles` | `Record<string, string>` | `{}` |
| `prop_titleColor_selected` | `string \| null` | ثبت نشده |
| `prop_titleColor_unSelected` | `string \| null` | ثبت نشده |
| `prop_titleColor_disable` | `string \| null` | ثبت نشده |
| `prop_isAbsoluteRule` | `boolean` | `true` |
| `prop_listRules` | `ValidatorRule[]` | `[]` |
| `prop_msgRules` | `Record<string, string> \| null` | `null` |
| `prop_isDisable` | `boolean` | `false` |

Callback methods: `{"key":"SELECT_ITEM","callback":"fn_onSelectItem","componentArguments":["IS_DISABLE","VALUE"],"dataArguments":["ITEM_ID","ITEM_INDEX"]}`.

Events: `{"name":"SELECT_ITEM","callback":"fn_onSelectItem"}`.

Examples: `input_radio_box_default`، `input_radio_box_horizontal`، `input_radio_box_validation`.

<a id="input-select-option"></a>

## componentInputSelectOption

شناسه: `component_input_select_option`؛ ورودی: `component-manager/lazy/framework`؛ slug: `input-select-option`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Inputs.InputSelectOption`
- `Framework.UI.Category.UI.Fetch.Inputs.V1.InputSelectOption`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_name` | `string \| null` | `null` |
| `prop_itemSelected` | `InputSelectOptionValue` | `null` |
| `prop_options` | `InputSelectOptionItem[]` | `[]` |
| `prop_placeholder` | `string \| null` | `null` |
| `prop_isDisable` | `boolean` | `false` |
| `prop_backgroundColorForm` | `string` | `"var(--secondaryColor1)"` |
| `prop_formBorderRadius` | `UtilConst.Sizes` | ثبت نشده |
| `prop_icon` | `IIconDefinition \| null` | `null` |
| `prop_colorIcon` | `string \| null` | `null` |
| `prop_btnAddStatus` | `boolean` | `false` |
| `prop_btnAddWidth` | `number` | `120` |
| `prop_btnAddTitle` | `string` | `"add item"` |
| `prop_btnAddClass` | `string[]` | `[]` |
| `prop_btnColor` | `ButtonSemantic` | ثبت نشده |
| `prop_inputClass` | `string[]` | `["form-control"]` |
| `prop_inputStyles` | `Record<string, string>` | `{}` |

Callback methods: `{"key":"SELECT_CHANGE","callback":"fn_onSelectChange","componentArguments":["VALUE"],"dataArguments":[]}`، `{"key":"CLICK_BUTTON","callback":"fn_onClickButton","componentArguments":["VALUE"],"dataArguments":[]}`.

Events: `{"name":"SELECT_CHANGE","callback":"fn_onSelectChange"}`، `{"name":"CLICK_BUTTON","callback":"fn_onClickButton"}`.

Examples: `input_select_option_default`، `input_select_option_with_icon_and_button`، `input_select_option_with_icon`، `input_select_option_with_button`.

<a id="input-otp"></a>

## componentInputOtp

شناسه: `component_input_otp`؛ ورودی: `component-manager/lazy/framework`؛ slug: `input-otp`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Inputs.InputOtp`
- `Framework.UI.Category.UI.Fetch.Inputs.V1.InputOtp`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_name` | `string` | `"otp"` |
| `prop_input` | `string \| null` | `null` |
| `prop_langs` | `InputOtpLanguages` | `{"_title_otp_description":"کد برای شماره/ایمیل زیر ارسال شد","_tooltip_otp_description":null}` |
| `prop_length` | `number` | `6` |

Callback methods: `{"key":"GET_NEW_TOKEN","callback":"fn_onGetNewToken","componentArguments":[],"dataArguments":[]}`، `{"key":"FINISH_TOKEN","callback":"fn_onFinishToken","componentArguments":[],"dataArguments":[]}`، `{"key":"CHANGE","callback":"fn_onChange","componentArguments":[],"dataArguments":[]}`، `{"key":"COMPLETE","callback":"fn_onCompleteInputOtp","componentArguments":[],"dataArguments":[]}`.

Events: `{"name":"GET_NEW_TOKEN","callback":"fn_onGetNewToken"}`، `{"name":"FINISH_TOKEN","callback":"fn_onFinishToken"}`، `{"name":"CHANGE","callback":"fn_onChange"}`، `{"name":"COMPLETE","callback":"fn_onCompleteInputOtp"}`.

Examples: `input_otp_default`.

<a id="input-simple"></a>

## componentInputSimple

شناسه: `component_input_simple`؛ ورودی: `component-manager/lazy/framework`؛ slug: `input-simple`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Simples.InputSimple`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_inputName` | `string \| null` | `null` |
| `prop_inputDisable` | `boolean` | `false` |
| `prop_inputReadOnly` | `boolean` | `false` |
| `prop_inputValue` | `string \| null` | `null` |
| `prop_inputClass` | `string[]` | `["form-control"]` |
| `prop_inputStyles` | `Record<string, string>` | `{}` |
| `prop_inputBorderColor` | `string \| null` | `null` |
| `prop_inputBorderColorFocus` | `string \| null` | `null` |
| `prop_inputBorderWidth` | `UtilConst.Sizes` | ثبت نشده |
| `prop_inputBorderRadius` | `UtilConst.Sizes \| null` | ثبت نشده |
| `prop_inputType` | `InputSimpleTypes` | `"string"` |
| `prop_inputPlaceholder` | `string \| null` | `null` |
| `prop_inputFor` | `string \| null` | `null` |
| `prop_inputMin` | `number \| null` | `null` |
| `prop_inputMax` | `number \| null` | `null` |
| `prop_inputBorderTopLeftRadiusHas` | `boolean \| null` | `true` |
| `prop_inputBorderTopRightRadiusHas` | `boolean \| null` | `true` |
| `prop_inputBorderBottomLeftRadiusHas` | `boolean \| null` | `true` |
| `prop_inputBorderBottomRightRadiusHas` | `boolean \| null` | `true` |
| `prop_inputBorderTopHas` | `boolean` | `true` |
| `prop_inputBorderRightHas` | `boolean` | `true` |
| `prop_inputBorderBottomHas` | `boolean` | `true` |
| `prop_inputBorderLeftHas` | `boolean` | `true` |

Callback methods: `{"key":"INPUT_CHANGE","callback":"fn_onInputChange","componentArguments":["VALUE"],"dataArguments":[]}`، `{"key":"INPUT_FOCUS","callback":"fn_onInputFocus","componentArguments":["VALUE"],"dataArguments":[]}`، `{"key":"INPUT_BLUR","callback":"fn_onInputBlur","componentArguments":["VALUE"],"dataArguments":[]}`.

Events: `{"name":"INPUT_CHANGE","callback":"fn_onInputChange"}`، `{"name":"INPUT_FOCUS","callback":"fn_onInputFocus"}`، `{"name":"INPUT_BLUR","callback":"fn_onInputBlur"}`.

Examples: `input_simple_default`.

<a id="input-description-simple"></a>

## componentInputDescriptionSimple

شناسه: `component_input_description_simple`؛ ورودی: `component-manager/lazy/framework`؛ slug: `input-description-simple`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Simples.InputDescriptionSimple`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_inputName` | `string \| null` | `null` |
| `prop_inputDisable` | `boolean` | `false` |
| `prop_inputValue` | `string \| null` | `null` |
| `prop_inputClass` | `string[]` | `["form-control"]` |
| `prop_inputStyles` | `Record<string, string>` | `{}` |
| `prop_inputPlaceholder` | `string \| null` | `null` |
| `prop_inputRows` | `number` | `4` |
| `prop_inputResize` | `InputDescriptionResize` | `"vertical"` |
| `prop_inputBorderColor` | `string \| null` | `null` |
| `prop_inputBorderColorFocus` | `string \| null` | `null` |
| `prop_inputBorderWidth` | `UtilConst.Sizes` | ثبت نشده |
| `prop_inputBorderRadius` | `UtilConst.Sizes` | ثبت نشده |
| `prop_inputBorderTopLeftRadiusHas` | `boolean` | `true` |
| `prop_inputBorderTopRightRadiusHas` | `boolean` | `true` |
| `prop_inputBorderBottomLeftRadiusHas` | `boolean` | `true` |
| `prop_inputBorderBottomRightRadiusHas` | `boolean` | `true` |
| `prop_inputBorderTopHas` | `boolean` | `true` |
| `prop_inputBorderRightHas` | `boolean` | `true` |
| `prop_inputBorderBottomHas` | `boolean` | `true` |
| `prop_inputBorderLeftHas` | `boolean` | `true` |

Callback methods: `{"key":"INPUT_CHANGE","callback":"fn_onInputChange","componentArguments":["VALUE"],"dataArguments":[]}`، `{"key":"INPUT_FOCUS","callback":"fn_onInputFocus","componentArguments":["VALUE"],"dataArguments":[]}`، `{"key":"INPUT_BLUR","callback":"fn_onInputBlur","componentArguments":["VALUE"],"dataArguments":[]}`.

Events: `{"name":"INPUT_CHANGE","callback":"fn_onInputChange"}`، `{"name":"INPUT_FOCUS","callback":"fn_onInputFocus"}`، `{"name":"INPUT_BLUR","callback":"fn_onInputBlur"}`.

Examples: `input_description_simple_default`، `input_description_simple_disabled`، `input_description_simple_custom_rows`.

<a id="input-description"></a>

## componentInputDescription

شناسه: `component_input_description`؛ ورودی: `component-manager/lazy/framework`؛ slug: `input-description`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Inputs.InputDescription`
- `Framework.UI.Category.UI.Fetch.Inputs.V1.InputDescription`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_name` | `string \| null` | `null` |
| `prop_value` | `string \| null` | `null` |
| `prop_isDisable` | `boolean` | `false` |
| `prop_placeholder` | `string \| null` | `null` |
| `prop_rows` | `number` | `4` |
| `prop_resize` | `InputDescriptionResize` | ثبت نشده |
| `prop_inputClass` | `string[]` | `["form-control"]` |
| `prop_inputStyles` | `Record<string, string>` | `{}` |
| `prop_inputBorderColor` | `string \| null` | `null` |
| `prop_inputBorderColorFocus` | `string \| null` | `null` |
| `prop_inputBorderWidth` | `UtilConst.Sizes` | ثبت نشده |
| `prop_inputBorderRadius` | `UtilConst.Sizes` | ثبت نشده |
| `prop_backgroundColorForm` | `string` | `"var(--secondaryColor1)"` |
| `prop_formBorderRadius` | `UtilConst.Sizes` | ثبت نشده |
| `prop_title` | `string \| null` | `null` |
| `prop_hasRules` | `boolean` | `false` |
| `prop_isAbsoluteRule` | `boolean` | `false` |
| `prop_listRules` | `ValidatorRule[]` | `[]` |
| `prop_msgRules` | `Record<string, string> \| null` | `null` |

Callback methods: `{"key":"INPUT_CHANGE","callback":"fn_onInputChange","componentArguments":["VALUE"],"dataArguments":[]}`، `{"key":"INPUT_FOCUS","callback":"fn_onInputFocus","componentArguments":["VALUE"],"dataArguments":[]}`، `{"key":"INPUT_BLUR","callback":"fn_onInputBlur","componentArguments":["VALUE"],"dataArguments":[]}`.

Events: `{"name":"INPUT_CHANGE","callback":"fn_onInputChange"}`، `{"name":"INPUT_FOCUS","callback":"fn_onInputFocus"}`، `{"name":"INPUT_BLUR","callback":"fn_onInputBlur"}`.

Examples: `input_description_default`، `input_description_disabled`، `input_description_with_validation`.

<a id="input-json"></a>

## componentInputJson

شناسه: `component_input_json`؛ ورودی: `component-manager/lazy/framework`؛ slug: `input-json`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Inputs.InputJson`
- `Framework.UI.Category.UI.Fetch.Inputs.V1.InputJson`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_name` | `string \| null` | `null` |
| `prop_value` | `string` | `"{}"` |
| `prop_isDisable` | `boolean` | `false` |
| `prop_placeholder` | `string \| null` | `null` |
| `prop_title` | `string \| null` | `null` |
| `prop_hasHeader` | `boolean` | `true` |
| `prop_headerTitle` | `string \| null` | `null` |
| `prop_numbersBackgroundColor` | `string` | ثبت نشده |
| `prop_numbersColor` | `string` | ثبت نشده |
| `prop_numberActiveBackgroundColor` | `string` | ثبت نشده |
| `prop_lineActiveBackgroundColor` | `string` | ثبت نشده |
| `prop_themeLightBackgroundColor` | `string` | ثبت نشده |
| `prop_themeDarkBackgroundColor` | `string` | ثبت نشده |
| `prop_isDarkTheme` | `boolean` | `false` |
| `prop_editorHeight` | `string` | `"320px"` |
| `prop_backgroundColorForm` | `string` | `"var(--secondaryColor1)"` |
| `prop_formBorderRadius` | `UtilConst.Sizes` | ثبت نشده |
| `prop_hasRules` | `boolean` | `false` |
| `prop_isAbsoluteRule` | `boolean` | `false` |
| `prop_listRules` | `ValidatorRule[]` | `[]` |
| `prop_msgRules` | `Record<string, string> \| null` | `null` |

Callback methods: `{"key":"INPUT_CHANGE","callback":"fn_onInputChange","componentArguments":["VALUE"],"dataArguments":["JSON","IS_VALID"]}`، `{"key":"INPUT_FOCUS","callback":"fn_onInputFocus","componentArguments":["VALUE"],"dataArguments":[]}`، `{"key":"INPUT_BLUR","callback":"fn_onInputBlur","componentArguments":["VALUE"],"dataArguments":[]}`.

Events: `{"name":"INPUT_CHANGE","callback":"fn_onInputChange"}`، `{"name":"INPUT_FOCUS","callback":"fn_onInputFocus"}`، `{"name":"INPUT_BLUR","callback":"fn_onInputBlur"}`.

Examples: `input_json_default`، `input_json_nested`، `input_json_invalid_json`.

<a id="input"></a>

## componentInput

شناسه: `component_input`؛ ورودی: `component-manager/lazy/framework`؛ slug: `input`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Inputs.Input`
- `Framework.UI.Category.UI.Fetch.Inputs.V1.Input`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_name` | `string \| null` | `null` |
| `prop_value` | `string \| null` | `null` |
| `prop_isDisable` | `boolean` | `false` |
| `prop_title` | `string \| null` | `null` |
| `prop_backgroundColorForm` | `string` | `"var(--secondaryColor1)"` |
| `prop_formBorderRadius` | `UtilConst.Sizes` | ثبت نشده |
| `prop_colorIcon` | `string \| null` | `null` |
| `prop_inputClass` | `string[]` | `["form-control"]` |
| `prop_inputStyles` | `Record<string, string>` | `{}` |
| `prop_inputBorderColor` | `string \| null` | `null` |
| `prop_inputBorderColorFocus` | `string \| null` | `null` |
| `prop_inputBorderWidth` | `UtilConst.Sizes` | ثبت نشده |
| `prop_inputBorderRadius` | `UtilConst.Sizes \| null` | ثبت نشده |
| `prop_type` | `InputSimpleTypes` | ثبت نشده |
| `prop_placeholder` | `string \| null` | `null` |
| `prop_icon` | `IconDefinition \| null` | `null` |
| `prop_btnAddStatus` | `boolean` | `false` |
| `prop_btnAddWidth` | `number` | `120` |
| `prop_btnAddIcon` | `string` | `"&plus;"` |
| `prop_btnAddTitle` | `string` | `"add item"` |
| `prop_btnAddClass` | `string[]` | `[]` |
| `prop_btnColor` | `ButtonSemantic` | ثبت نشده |
| `prop_hasRules` | `boolean` | `false` |
| `prop_isAbsoluteRule` | `boolean` | `false` |
| `prop_listRules` | `ValidatorRule[]` | `[]` |
| `prop_msgRules` | `Record<string, string> \| null` | `null` |

Callback methods: `{"key":"INPUT_CHANGE","callback":"fn_onInputChange","componentArguments":["VALUE"],"dataArguments":[]}`، `{"key":"INPUT_FOCUS","callback":"fn_onInputFocus","componentArguments":["VALUE"],"dataArguments":[]}`، `{"key":"INPUT_BLUR","callback":"fn_onInputBlur","componentArguments":["VALUE"],"dataArguments":[]}`، `{"key":"CLICK_BUTTON","callback":"fn_onClickButton","componentArguments":["VALUE"],"dataArguments":[]}`.

Events: `{"name":"INPUT_CHANGE","callback":"fn_onInputChange"}`، `{"name":"INPUT_FOCUS","callback":"fn_onInputFocus"}`، `{"name":"INPUT_BLUR","callback":"fn_onInputBlur"}`، `{"name":"CLICK_BUTTON","callback":"fn_onClickButton"}`.

Examples: `input_default`، `input_with_icon`، `input_with_add_button`، `input_with_validation`.

<a id="input-group"></a>

## componentInputGroup

شناسه: `component_input_group`؛ ورودی: `component-manager/lazy/framework`؛ slug: `input-group`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Inputs.InputGroup`
- `Framework.UI.Category.UI.Fetch.Inputs.V1.InputGroup`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_value` | `Record<string, any>` | `{}` |
| `prop_inputs` | `InputGroupDefinition[]` | `[]` |
| `prop_groupSelected` | `string \| null` | `null` |

Callback methods: `{"key":"INPUT_CHANGE","callback":"fn_onInputChange","componentArguments":["VALUE"],"dataArguments":[]}`، `{"key":"INPUT_FOCUS","callback":"fn_onInputFocus","componentArguments":["VALUE"],"dataArguments":[]}`، `{"key":"INPUT_BLUR","callback":"fn_onInputBlur","componentArguments":["VALUE"],"dataArguments":[]}`، `{"key":"CHANGE_GROUP","callback":"fn_onChangeGroup","componentArguments":["VALUE"],"dataArguments":[]}`، `{"key":"CLICK_BUTTON","callback":"fn_onClickButton","componentArguments":["VALUE"],"dataArguments":[]}`.

Events: `{"name":"INPUT_CHANGE","callback":"fn_onInputChange"}`، `{"name":"INPUT_FOCUS","callback":"fn_onInputFocus"}`، `{"name":"INPUT_BLUR","callback":"fn_onInputBlur"}`، `{"name":"CHANGE_GROUP","callback":"fn_onChangeGroup"}`، `{"name":"CLICK_BUTTON","callback":"fn_onClickButton"}`.

Examples: `input_group_default`.

<a id="form"></a>

## componentForm

شناسه: `component_form`؛ ورودی: `component-manager/lazy/framework`؛ slug: `form`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Fetch.Form`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_showBtnSubmit` | `boolean` | ثبت نشده |
| `prop_formBefore` | `any` | ثبت نشده |
| `prop_forms` | `any` | ثبت نشده |
| `prop_formClass` | `string[]` | ثبت نشده |
| `prop_formStyles` | `Record<string, string>` | ثبت نشده |
| `prop_formsMinHeight` | `string \| null` | ثبت نشده |
| `prop_btnformClass` | `string[]` | ثبت نشده |
| `prop_btnformStyles` | `Record<string, string>` | ثبت نشده |
| `prop_btnSubmit` | `SubmitButtonConfig` | ثبت نشده |
| `prop_btnSubmitBackground` | `string \| null` | ثبت نشده |
| `prop_btnSubmitBackgroundHover` | `string \| null` | ثبت نشده |
| `prop_btnSubmitColor` | `string \| null` | ثبت نشده |
| `prop_url` | `string` | ثبت نشده |
| `prop_fetchHeaders` | `HeadersInit` | ثبت نشده |
| `prop_data` | `any` | ثبت نشده |
| `prop_controller` | `ControllerRequest` | ثبت نشده |
| `prop_showErrorStepper` | `boolean` | ثبت نشده |
| `prop_runFetch` | `boolean` | ثبت نشده |
| `prop_borderClass` | `string[]` | ثبت نشده |
| `prop_borderStyles` | `Record<string, string>` | ثبت نشده |
| `prop_componentBorderSelector` | `string \| null` | ثبت نشده |
| `prop_componentBorderAppend` | `boolean` | ثبت نشده |
| `prop_componentBorderClassList` | `string[]` | ثبت نشده |
| `prop_componentBorderElementStyles` | `Record<string, any>` | ثبت نشده |
| `prop_componentBorderShow` | `boolean` | ثبت نشده |
| `prop_componentBorderStructureClass` | `string[] \| null` | ثبت نشده |
| `prop_componentBorderStructureStyles` | `Record<string, string>` | ثبت نشده |
| `prop_componentBorderContentSize` | `UtilConst.Sizes` | ثبت نشده |
| `prop_componentBorderContentColor` | `string \| null` | ثبت نشده |
| `prop_componentBorderContentColorHover` | `string \| null` | ثبت نشده |
| `prop_componentBorderContentBackgroundColor` | `string \| null` | ثبت نشده |
| `prop_componentBorderContentBackgroundColorHover` | `string \| null` | ثبت نشده |
| `prop_componentBorderColor` | `string \| null` | ثبت نشده |
| `prop_componentBorderColorHover` | `string \| null` | ثبت نشده |
| `prop_componentBorderClass` | `string[]` | ثبت نشده |
| `prop_componentBorderStyles` | `Record<string, string>` | ثبت نشده |
| `prop_componentBorderType` | `BorderTypes` | ثبت نشده |
| `prop_componentBorderOpacity` | `number \| null` | ثبت نشده |
| `prop_componentBorderArrowType` | `ArrowTypes \| null` | ثبت نشده |
| `prop_componentBorderArrowWidth` | `number` | ثبت نشده |
| `prop_componentBorderArrowPosition` | `string \| null` | ثبت نشده |
| `prop_componentBorderMinWidth` | `string \| null` | ثبت نشده |
| `prop_componentBorderWidth` | `string \| null` | ثبت نشده |
| `prop_componentBorderTopLeftRadiusHas` | `boolean` | ثبت نشده |
| `prop_componentBorderTopRightRadiusHas` | `boolean` | ثبت نشده |
| `prop_componentBorderBottomLeftRadiusHas` | `boolean` | ثبت نشده |
| `prop_componentBorderBottomRightRadiusHas` | `boolean` | ثبت نشده |
| `prop_componentBorderTopHas` | `boolean` | ثبت نشده |
| `prop_componentBorderRightHas` | `boolean` | ثبت نشده |
| `prop_componentBorderBottomHas` | `boolean` | ثبت نشده |
| `prop_componentBorderLeftHas` | `boolean` | ثبت نشده |

Callback methods: `{"key":"SUBMIT","callback":"fn_onClickSubmit","componentArguments":["URL"],"dataArguments":[]}`، `{"key":"GET_RESPONSE","callback":"fn_onGetResponse","componentArguments":[],"dataArguments":[]}`، `{"key":"RESPONSE","callback":"fn_onClickResponse","componentArguments":[],"dataArguments":[]}`.

Events: `{"name":"SUBMIT","callback":"fn_onClickSubmit"}`، `{"name":"GET_RESPONSE","callback":"fn_onGetResponse"}`، `{"name":"RESPONSE","callback":"fn_onClickResponse"}`.

Examples: `component_form_default`، `component_form_validation`، `component_form_manual_submit`.

<a id="custom-form"></a>

## componentCustomForm

شناسه: `component_custom_form`؛ ورودی: `component-manager/lazy/framework`؛ slug: `custom-form`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Fetch.CustomForm`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_showBtnSubmit` | `boolean` | `true` |
| `prop_customFormStepper` | `CustomFormStepperOptions \| null` | `null` |
| `prop_customFormMode` | `CustomFormMode` | `"EDIT"` |
| `prop_customFormGroups` | `CustomFormGroup[]` | `[]` |
| `prop_customFormValues` | `Record<string, unknown>` | `{}` |
| `prop_customFormFormOptions` | `CustomFormFormOptions` | `{"prop_runFetch":false}` |
| `prop_customFormLayoutClass` | `string[]` | `[]` |
| `prop_customFormLayoutStyles` | `Record<string, string>` | `{}` |

Callback methods: `{"key":"TEMPLATE_CHANGE","callback":"fn_onTemplateChange","componentArguments":[],"dataArguments":[]}`، `{"key":"VALUE_CHANGE","callback":"fn_onValueChange","componentArguments":[],"dataArguments":[]}`، `{"key":"FIELD_EVENT","callback":"fn_onFieldEvent","description":"Field event with the live custom form context","componentArguments":[],"dataArguments":[]}`، `{"key":"SUBMIT","callback":"fn_onSubmit","componentArguments":[],"dataArguments":[]}`، `{"key":"GET_RESPONSE","callback":"fn_onGetResponse","componentArguments":[],"dataArguments":[]}`، `{"key":"RESPONSE","callback":"fn_onResponse","componentArguments":[],"dataArguments":[]}`.

Events: `{"name":"TEMPLATE_CHANGE","callback":"fn_onTemplateChange"}`، `{"name":"VALUE_CHANGE","callback":"fn_onValueChange"}`، `{"name":"FIELD_EVENT","callback":"fn_onFieldEvent"}`، `{"name":"SUBMIT","callback":"fn_onSubmit"}`، `{"name":"GET_RESPONSE","callback":"fn_onGetResponse"}`، `{"name":"RESPONSE","callback":"fn_onResponse"}`.

Examples: `custom_form_edit_mode`، `custom_form_run_mode`، `custom_form_validation`، `custom_form_stepper_mode`.

<a id="widget"></a>

## componentWidget

شناسه: `component_widget`؛ ورودی: `component-manager/lazy/framework`؛ slug: `widget`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Fetch.Widget`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_layoutContent` | `any` | ثبت نشده |
| `prop_widgetClass` | `string[]` | ثبت نشده |
| `prop_widgetStyles` | `Record<string, string>` | ثبت نشده |
| `prop_widgetMinHeight` | `string \| null` | ثبت نشده |
| `prop_widgetWidth` | `string \| null` | ثبت نشده |
| `prop_widgetHeight` | `string \| null` | ثبت نشده |
| `prop_start` | `boolean` | ثبت نشده |
| `prop_requestData` | `unknown` | ثبت نشده |
| `prop_fetch` | `WidgetFetchConfig` | ثبت نشده |
| `prop_controller` | `ControllerRequest` | ثبت نشده |
| `prop_showSuccessMessages` | `boolean` | ثبت نشده |
| `prop_btnMore_icon` | `UiIcons.IIconDefinition \| null` | ثبت نشده |
| `prop_btnMore_show` | `boolean` | ثبت نشده |
| `prop_btnMore_link` | `string \| null` | ثبت نشده |
| `prop_componentBorderSelector` | `string \| null` | ثبت نشده |
| `prop_componentBorderAppend` | `boolean` | ثبت نشده |
| `prop_componentBorderClassList` | `string[]` | ثبت نشده |
| `prop_componentBorderElementStyles` | `Record<string, any>` | ثبت نشده |
| `prop_componentBorderShow` | `boolean` | ثبت نشده |
| `prop_componentBorderStructureClass` | `string[] \| null` | ثبت نشده |
| `prop_componentBorderStructureStyles` | `Record<string, string> \| null` | ثبت نشده |
| `prop_componentBorderContentSize` | `UtilConst.Sizes` | ثبت نشده |
| `prop_componentBorderContentColor` | `string \| null` | ثبت نشده |
| `prop_componentBorderContentColorHover` | `string \| null` | ثبت نشده |
| `prop_componentBorderContentBackgroundColor` | `string \| null` | ثبت نشده |
| `prop_componentBorderContentBackgroundColorHover` | `string \| null` | ثبت نشده |
| `prop_componentBorderColor` | `string \| null` | ثبت نشده |
| `prop_componentBorderColorHover` | `string \| null` | ثبت نشده |
| `prop_componentBorderClass` | `string[]` | ثبت نشده |
| `prop_componentBorderStyles` | `Record<string, string>` | ثبت نشده |
| `prop_componentBorderType` | `BorderTypes` | ثبت نشده |
| `prop_componentBorderOpacity` | `number \| null` | ثبت نشده |
| `prop_componentBorderArrowType` | `ArrowTypes \| null` | ثبت نشده |
| `prop_componentBorderArrowWidth` | `number` | ثبت نشده |
| `prop_componentBorderArrowPosition` | `string \| null` | ثبت نشده |
| `prop_componentBorderMinWidth` | `string \| null` | ثبت نشده |
| `prop_componentBorderWidth` | `string \| null` | ثبت نشده |
| `prop_componentBorderTopLeftRadiusHas` | `boolean` | ثبت نشده |
| `prop_componentBorderTopRightRadiusHas` | `boolean` | ثبت نشده |
| `prop_componentBorderBottomLeftRadiusHas` | `boolean` | ثبت نشده |
| `prop_componentBorderBottomRightRadiusHas` | `boolean` | ثبت نشده |
| `prop_componentBorderTopHas` | `boolean` | ثبت نشده |
| `prop_componentBorderRightHas` | `boolean` | ثبت نشده |
| `prop_componentBorderBottomHas` | `boolean` | ثبت نشده |
| `prop_componentBorderLeftHas` | `boolean` | ثبت نشده |

Callback methods: `{"key":"BEFORE_FETCH","callback":"fn_onBeforeFetch","componentArguments":["FETCH"],"dataArguments":[]}`، `{"key":"GET_RESPONSE","callback":"fn_onGetResponse","componentArguments":[],"dataArguments":[]}`، `{"key":"RESPONSE","callback":"fn_onResponse","componentArguments":[],"dataArguments":[]}`، `{"key":"RENDER_RESPONSE","callback":"fn_onRenderResponse","componentArguments":[],"dataArguments":[]}`، `{"key":"RETRY_CLICK","callback":"fn_onRetryClick","componentArguments":[],"dataArguments":[]}`.

Events: `{"name":"BEFORE_FETCH","callback":"fn_onBeforeFetch"}`، `{"name":"GET_RESPONSE","callback":"fn_onGetResponse"}`، `{"name":"RESPONSE","callback":"fn_onResponse"}`، `{"name":"RENDER_RESPONSE","callback":"fn_onRenderResponse"}`، `{"name":"RETRY_CLICK","callback":"fn_onRetryClick"}`.

Examples: `component_widget_default`.

<a id="iframe"></a>

## componentIframe

شناسه: `component_iframe`؛ ورودی: `component-manager/lazy/framework`؛ slug: `iframe`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Fetch.Iframe`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_url` | `string` | `""` |
| `prop_width` | `string \| number` | `"100%"` |
| `prop_height` | `string \| number` | `"1000"` |
| `prop_heightAuto` | `boolean` | `true` |
| `prop_iframeClass` | `string[]` | `[]` |
| `prop_iframeStyles` | `Record<string, string>` | `{}` |
| `prop_widgetWidth` | `string \| null` | `null` |
| `prop_widgetHeight` | `string \| null` | `null` |
| `prop_componentBorderSelector` | `unknown` | ثبت نشده |
| `prop_componentBorderAppend` | `unknown` | ثبت نشده |
| `prop_componentBorderClassList` | `unknown` | ثبت نشده |
| `prop_componentBorderElementStyles` | `unknown` | ثبت نشده |
| `prop_componentBorderShow` | `unknown` | ثبت نشده |
| `prop_componentBorderStructureClass` | `unknown` | ثبت نشده |
| `prop_componentBorderStructureStyles` | `unknown` | ثبت نشده |
| `prop_componentBorderContentSize` | `unknown` | ثبت نشده |
| `prop_componentBorderContentColor` | `unknown` | ثبت نشده |
| `prop_componentBorderContentColorHover` | `unknown` | ثبت نشده |
| `prop_componentBorderContentBackgroundColor` | `unknown` | ثبت نشده |
| `prop_componentBorderContentBackgroundColorHover` | `unknown` | ثبت نشده |
| `prop_componentBorderColor` | `unknown` | ثبت نشده |
| `prop_componentBorderColorHover` | `unknown` | ثبت نشده |
| `prop_componentBorderClass` | `unknown` | ثبت نشده |
| `prop_componentBorderStyles` | `unknown` | ثبت نشده |
| `prop_componentBorderType` | `unknown` | ثبت نشده |
| `prop_componentBorderOpacity` | `unknown` | ثبت نشده |
| `prop_componentBorderArrowType` | `unknown` | ثبت نشده |
| `prop_componentBorderArrowWidth` | `unknown` | ثبت نشده |
| `prop_componentBorderArrowPosition` | `unknown` | ثبت نشده |
| `prop_componentBorderMinWidth` | `unknown` | ثبت نشده |
| `prop_componentBorderWidth` | `unknown` | ثبت نشده |
| `prop_componentBorderTopLeftRadiusHas` | `unknown` | ثبت نشده |
| `prop_componentBorderTopRightRadiusHas` | `unknown` | ثبت نشده |
| `prop_componentBorderBottomLeftRadiusHas` | `unknown` | ثبت نشده |
| `prop_componentBorderBottomRightRadiusHas` | `unknown` | ثبت نشده |
| `prop_componentBorderTopHas` | `unknown` | ثبت نشده |
| `prop_componentBorderRightHas` | `unknown` | ثبت نشده |
| `prop_componentBorderBottomHas` | `unknown` | ثبت نشده |
| `prop_componentBorderLeftHas` | `unknown` | ثبت نشده |

Callback methods: در manifest ثبت نشده.

Events: در manifest ثبت نشده.

Examples: `component_iframe_default`، `component_iframe_fixed_height`.

<a id="input-price"></a>

## componentInputPrice

شناسه: `component_input_price`؛ ورودی: `component-manager/lazy/framework`؛ slug: `input-price`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Inputs.InputPrice`
- `Framework.UI.Category.UI.Fetch.Inputs.V1.InputPrice`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_btnAddWidth` | `number` | `160` |
| `prop_hasRules` | `boolean` | `true` |
| `prop_value` | `string \| number \| null \| CoreObservable.App<string \| number \| null>` | `null` |
| `prop_calculator` | `CalculatorItem[] \| null` | `null` |
| `prop_calculatorColor` | `string \| null` | `null` |
| `prop_information` | `InformationItem[] \| null` | `null` |

Callback methods: `{"key":"INPUT","callback":"fn_onInput","componentArguments":["VALUE"],"dataArguments":[]}`، `{"key":"FOCUS","callback":"fn_onFocus","componentArguments":["VALUE"],"dataArguments":[]}`، `{"key":"BLUR","callback":"fn_onBlur","componentArguments":["VALUE"],"dataArguments":[]}`، `{"key":"CLICK_BUTTON","callback":"fn_onClickButton","componentArguments":["VALUE"],"dataArguments":[]}`.

Events: `{"name":"INPUT","callback":"fn_onInput"}`، `{"name":"FOCUS","callback":"fn_onFocus"}`، `{"name":"BLUR","callback":"fn_onBlur"}`، `{"name":"CLICK_BUTTON","callback":"fn_onClickButton"}`.

Examples: `input_price_default`، `input_price_calculator`، `input_price_add_button`.

<a id="input-password"></a>

## componentInputPassword

شناسه: `component_input_password`؛ ورودی: `component-manager/lazy/framework`؛ slug: `input-password`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Inputs.InputPassword`
- `Framework.UI.Category.UI.Fetch.Inputs.V1.InputPassword`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_name` | `string \| null` | `null` |
| `prop_value` | `string \| null` | `null` |
| `prop_isDisable` | `boolean` | `false` |
| `prop_title` | `string \| null` | `null` |
| `prop_backgroundColorForm` | `string` | `"var(--secondaryColor1)"` |
| `prop_formBorderRadius` | `UtilConst.Sizes` | ثبت نشده |
| `prop_colorIcon` | `string \| null` | `null` |
| `prop_inputClass` | `string[]` | `["form-control"]` |
| `prop_inputStyles` | `Record<string, string>` | `{}` |
| `prop_placeholder` | `string \| null` | `null` |
| `prop_icon` | `IconDefinition \| null` | `null` |
| `prop_hasRules` | `boolean` | `true` |
| `prop_isAbsoluteRule` | `boolean` | `true` |
| `prop_listRules` | `ValidatorRule[]` | `[]` |
| `prop_msgRules` | `Record<string, string> \| null` | `null` |

Callback methods: `{"key":"INPUT_CHANGE","callback":"fn_onInput","componentArguments":["VALUE"],"dataArguments":[]}`، `{"key":"INPUT_FOCUS","callback":"fn_onFocus","componentArguments":["VALUE"],"dataArguments":[]}`، `{"key":"INPUT_BLUR","callback":"fn_onBlur","componentArguments":["VALUE"],"dataArguments":[]}`، `{"key":"TOGGLE_VISIBILITY","callback":"fn_onVisit","componentArguments":[],"dataArguments":[]}`.

Events: `{"name":"INPUT_CHANGE","callback":"fn_onInput"}`، `{"name":"INPUT_FOCUS","callback":"fn_onFocus"}`، `{"name":"INPUT_BLUR","callback":"fn_onBlur"}`، `{"name":"TOGGLE_VISIBILITY","callback":"fn_onVisit"}`.

Examples: `input_password_default`، `input_password_with_validation`.

<a id="input-email"></a>

## componentInputEmail

شناسه: `component_input_email`؛ ورودی: `component-manager/lazy/framework`؛ slug: `input-email`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Inputs.InputEmail`
- `Framework.UI.Category.UI.Fetch.Inputs.V1.InputEmail`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_name` | `string \| null` | `null` |
| `prop_value` | `string \| null` | `""` |
| `prop_isDisable` | `boolean` | `false` |
| `prop_title` | `string \| null` | `null` |
| `prop_backgroundColorForm` | `string` | `"var(--secondaryColor1)"` |
| `prop_formBorderRadius` | `UtilConst.Sizes` | ثبت نشده |
| `prop_colorIcon` | `string \| null` | `null` |
| `prop_inputClass` | `string[]` | `["form-control"]` |
| `prop_inputStyles` | `Record<string, string>` | `{}` |
| `prop_placeholder` | `string \| null` | `null` |
| `prop_icon` | `IconDefinition \| null` | `null` |
| `prop_iconEmail` | `IconDefinition \| null` | ثبت نشده |
| `prop_hasRules` | `boolean` | `true` |
| `prop_isAbsoluteRule` | `boolean` | `true` |
| `prop_listRules` | `ValidatorRule[]` | `[]` |
| `prop_msgRules` | `Record<string, string> \| null` | `null` |

Callback methods: `{"key":"INPUT_CHANGE","callback":"fn_onInput","componentArguments":["VALUE"],"dataArguments":[]}`، `{"key":"INPUT_FOCUS","callback":"fn_onFocus","componentArguments":["VALUE"],"dataArguments":[]}`، `{"key":"INPUT_BLUR","callback":"fn_onBlur","componentArguments":["VALUE"],"dataArguments":[]}`.

Events: `{"name":"INPUT_CHANGE","callback":"fn_onInput"}`، `{"name":"INPUT_FOCUS","callback":"fn_onFocus"}`، `{"name":"INPUT_BLUR","callback":"fn_onBlur"}`.

Examples: `input_email_default`، `input_email_validation`.

<a id="input-size"></a>

## componentInputSize

شناسه: `component_input_size`؛ ورودی: `component-manager/lazy/framework`؛ slug: `input-size`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Inputs.InputSize`
- `Framework.UI.Category.UI.Fetch.Inputs.V1.InputSize`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_name` | `string \| null` | `null` |
| `prop_value` | `number \| null` | `null` |
| `prop_isDisable` | `boolean` | `false` |
| `prop_title` | `string \| null` | `null` |
| `prop_backgroundColorForm` | `string` | `"var(--secondaryColor1)"` |
| `prop_formBorderRadius` | `UtilConst.Sizes` | ثبت نشده |
| `prop_colorIcon` | `string \| null` | `null` |
| `prop_inputClass` | `string[]` | `["form-control"]` |
| `prop_inputStyles` | `Record<string, string>` | `{}` |
| `prop_placeholder` | `string \| null` | `null` |
| `prop_icon` | `IconDefinition \| null` | `null` |
| `prop_buttonsWidth` | `number` | `45` |
| `prop_iconIncrement` | `IconDefinition` | ثبت نشده |
| `prop_iconDecrement` | `IconDefinition` | ثبت نشده |
| `prop_min` | `number \| null` | `null` |
| `prop_max` | `number \| null` | `null` |
| `prop_hasRules` | `boolean` | `false` |
| `prop_isAbsoluteRule` | `boolean` | `true` |
| `prop_listRules` | `ValidatorRule[]` | `[]` |
| `prop_msgRules` | `Record<string, string> \| null` | `null` |

Callback methods: `{"key":"INPUT_CHANGE","callback":"fn_onInputChange","componentArguments":["VALUE","MIN","MAX"],"dataArguments":[]}`، `{"key":"INPUT_FOCUS","callback":"fn_onInputFocus","componentArguments":["VALUE","MIN","MAX"],"dataArguments":[]}`، `{"key":"INPUT_BLUR","callback":"fn_onInputBlur","componentArguments":["VALUE","MIN","MAX"],"dataArguments":[]}`.

Events: `{"name":"INPUT_CHANGE","callback":"fn_onInputChange"}`، `{"name":"INPUT_FOCUS","callback":"fn_onInputFocus"}`، `{"name":"INPUT_BLUR","callback":"fn_onInputBlur"}`.

Examples: `input_size_default`، `input_size_with_bounds`، `input_size_with_icon`، `input_size_with_validation`.

<a id="input-phone"></a>

## componentInputPhone

شناسه: `component_input_phone`؛ ورودی: `component-manager/lazy/framework`؛ slug: `input-phone`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Inputs.InputPhone`
- `Framework.UI.Category.UI.Fetch.Inputs.V1.InputPhone`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_name` | `string \| null` | `null` |
| `prop_value` | `string \| null` | `""` |
| `prop_isDisable` | `boolean` | `false` |
| `prop_title` | `string \| null` | `null` |
| `prop_backgroundColorForm` | `string` | `"var(--secondaryColor1)"` |
| `prop_formBorderRadius` | `UtilConst.Sizes \| null` | `null` |
| `prop_colorIcon` | `string \| null` | `null` |
| `prop_icon` | `IconDefinition \| null` | ثبت نشده |
| `prop_inputClass` | `string[]` | `["form-control"]` |
| `prop_inputStyles` | `Record<string, string>` | `{}` |
| `prop_placeholder` | `string \| null` | `null` |
| `prop_countryHas` | `boolean` | `true` |
| `prop_countryWidth` | `number` | `80` |
| `prop_countryValue` | `string \| number \| null` | `1` |
| `prop_countryOptions` | `PhoneOption[]` | `[]` |
| `prop_cityHas` | `boolean` | `true` |
| `prop_cityWidth` | `number` | `80` |
| `prop_cityValue` | `string \| number \| null` | `101` |
| `prop_cityOptions` | `PhoneOption[]` | `[]` |
| `prop_hasRules` | `boolean` | `false` |
| `prop_isAbsoluteRule` | `boolean` | `false` |
| `prop_listRules` | `ValidatorRule[]` | `[]` |
| `prop_msgRules` | `Record<string, string> \| null` | `null` |

Callback methods: `{"key":"SELECT_COUNTRY_CHANGE","callback":"fn_onSelectCountryChange","componentArguments":["COUNTRY","CITY","VALUE"],"dataArguments":[]}`، `{"key":"SELECT_CITY_CHANGE","callback":"fn_onSelectCityChange","componentArguments":["COUNTRY","CITY","VALUE"],"dataArguments":[]}`، `{"key":"INPUT_CHANGE","callback":"fn_onInputChange","componentArguments":["COUNTRY","CITY","VALUE"],"dataArguments":[]}`، `{"key":"INPUT_FOCUS","callback":"fn_onInputFocus","componentArguments":["COUNTRY","CITY","VALUE"],"dataArguments":[]}`، `{"key":"INPUT_BLUR","callback":"fn_onInputBlur","componentArguments":["COUNTRY","CITY","VALUE"],"dataArguments":[]}`.

Events: `{"name":"SELECT_COUNTRY_CHANGE","callback":"fn_onSelectCountryChange"}`، `{"name":"SELECT_CITY_CHANGE","callback":"fn_onSelectCityChange"}`، `{"name":"INPUT_CHANGE","callback":"fn_onInputChange"}`، `{"name":"INPUT_FOCUS","callback":"fn_onInputFocus"}`، `{"name":"INPUT_BLUR","callback":"fn_onInputBlur"}`.

Examples: `input_phone_default`، `input_phone_without_location_selectors`.

<a id="input-color"></a>

## componentInputColor

شناسه: `component_input_color`؛ ورودی: `component-manager/lazy/framework`؛ slug: `input-color`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Inputs.InputColor`
- `Framework.UI.Category.UI.Fetch.Inputs.V1.InputColor`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_name` | `string \| null` | `null` |
| `prop_value` | `string \| null` | `null` |
| `prop_isDisable` | `boolean` | `false` |
| `prop_title` | `string \| null` | `null` |
| `prop_colorSelected` | `string \| null` | `null` |
| `prop_showTitleFront` | `boolean` | `true` |
| `prop_colorSelector` | `colorSelector` | `"full"` |
| `prop_borderColor` | `string` | `"var(--primaryColor1)"` |
| `prop_formClass` | `string[]` | `[]` |
| `prop_formStyles` | `Record<string, string>` | `{}` |
| `prop_optionHeight` | `number` | `500` |
| `prop_optionWidth` | `number` | `400` |
| `prop_optionStyles` | `Record<string, string>` | `{}` |
| `prop_backgroundColorBody` | `string` | ثبت نشده |
| `prop_colorBody` | `string` | `"var(--darkColor1)"` |
| `prop_colorIconClear` | `string \| null` | `null` |
| `prop_colorIconEmpty` | `string \| null` | `null` |
| `prop_hasRules` | `boolean` | `true` |
| `prop_isAbsoluteRule` | `boolean` | `true` |
| `prop_listRules` | `ValidatorRule[]` | `[]` |
| `prop_msgRules` | `Record<string, string> \| null` | `null` |

Callback methods: `{"key":"CHANGE","callback":"fn_onChangeColor","componentArguments":["COLOR"],"dataArguments":[]}`.

Events: `{"name":"CHANGE","callback":"fn_onChangeColor"}`.

Examples: `input_color_default`، `input_color_selector_color`، `input_color_selector_color_text`.

<a id="input-file"></a>

## componentInputFile

شناسه: `component_input_file`؛ ورودی: `component-manager/lazy/framework`؛ slug: `input-file`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Inputs.InputFile`
- `Framework.UI.Category.UI.Fetch.Inputs.V1.InputFile`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_name` | `string \| null` | `"NAME"` |
| `prop_isDisable` | `boolean` | `false` |
| `prop_title` | `string \| null` | `null` |
| `prop_accept` | `string` | `"*"` |
| `prop_maxCount` | `number \| null` | `null` |
| `prop_maxSize` | `number \| null` | `null` |
| `prop_textValidateSize` | `string` | ثبت نشده |
| `prop_textValidateAccept` | `string` | ثبت نشده |
| `prop_borderColor` | `string \| null` | ثبت نشده |
| `prop_borderColorHover` | `string \| null` | ثبت نشده |
| `prop_borderHeight` | `string` | `"150px"` |
| `prop_textColor` | `string \| null` | ثبت نشده |
| `prop_text` | `string` | ثبت نشده |
| `prop_showListFiles` | `boolean` | `true` |
| `prop_deleteBody` | `string` | ثبت نشده |
| `prop_deleteBtnCancel` | `string` | ثبت نشده |
| `prop_deleteBtnAccept` | `string` | ثبت نشده |
| `prop_backgroundColor_itemFile` | `string \| null` | ثبت نشده |
| `prop_backgroundColor_itemFile_invalid` | `string \| null` | ثبت نشده |
| `prop_color_itemFile` | `string \| null` | ثبت نشده |
| `prop_color_itemFile_icons` | `string \| null` | ثبت نشده |
| `prop_hasRules` | `boolean` | `true` |
| `prop_isAbsoluteRule` | `boolean` | `true` |
| `prop_listRules` | `ValidatorRule[]` | `[]` |
| `prop_msgRules` | `Record<string, string> \| null` | `null` |

Callback methods: `{"key":"CHANGE_FILES","callback":"fn_onChangeFiles","componentArguments":[],"dataArguments":["FILES","VALID_FILES","INVALID_FILES"]}`، `{"key":"DELETE_FILE","callback":"fn_deleteFile","componentArguments":[],"dataArguments":["FILE_NAME"]}`.

Events: `{"name":"CHANGE_FILES","callback":"fn_onChangeFiles"}`، `{"name":"DELETE_FILE","callback":"fn_deleteFile"}`.

Examples: `input_file_default`، `input_file_multiple`.

<a id="select-custom-simple"></a>

## componentSelectCustomSimple

شناسه: `component_select_custom_simple`؛ ورودی: `component-manager/lazy/framework`؛ slug: `select-custom-simple`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Simples.SelectCustomSimple`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_selectName` | `string \| null` | `null` |
| `prop_selectDisable` | `boolean` | `false` |
| `prop_selectValue` | `string \| number \| null` | `null` |
| `prop_selectClass` | `string[]` | `["form-control"]` |
| `prop_selectStyles` | `Record<string, string>` | `{}` |
| `prop_selectHeaderStylesEnabled` | `boolean` | `true` |
| `prop_selectPlaceholder` | `string \| null` | `null` |
| `prop_selectOptions` | `SelectCustomSimpleOption[] \| null` | `null` |
| `prop_prefixItemsWidth` | `string` | `"40px"` |
| `prop_selectTypeShow` | `SelectTypeShow` | `"both"` |
| `prop_selectBorderTopLeftRadiusHas` | `boolean` | `true` |
| `prop_selectBorderTopRightRadiusHas` | `boolean` | `true` |
| `prop_selectBorderBottomLeftRadiusHas` | `boolean` | `true` |
| `prop_selectBorderBottomRightRadiusHas` | `boolean` | `true` |
| `prop_selectBorderTopHas` | `boolean` | `true` |
| `prop_selectBorderRightHas` | `boolean` | `true` |
| `prop_selectBorderBottomHas` | `boolean` | `true` |
| `prop_selectBorderLeftHas` | `boolean` | `true` |

Callback methods: `{"key":"SELECT_CHANGE","callback":"fn_onSelectChange","componentArguments":["VALUE"],"dataArguments":[]}`، `{"key":"SELECT_SEARCH","callback":"fn_onSelectSearch","componentArguments":["VALUE"],"dataArguments":[]}`، `{"key":"SELECT_OPEN","callback":"fn_onSelectOpen","componentArguments":["VALUE"],"dataArguments":[]}`، `{"key":"SELECT_CLOSE","callback":"fn_onSelectClose","componentArguments":["VALUE"],"dataArguments":[]}`.

Events: `{"name":"SELECT_CHANGE","callback":"fn_onSelectChange"}`، `{"name":"SELECT_SEARCH","callback":"fn_onSelectSearch"}`، `{"name":"SELECT_OPEN","callback":"fn_onSelectOpen"}`، `{"name":"SELECT_CLOSE","callback":"fn_onSelectClose"}`.

Examples: `select_custom_simple_default`.

<a id="input-agreement-check-box"></a>

## componentInputAgreementCheckBox

شناسه: `component_input_agreement_check_box`؛ ورودی: `component-manager/lazy/framework`؛ slug: `input-agreement-check-box`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Inputs.InputAgreementCheckBox`
- `Framework.UI.Category.UI.Fetch.Inputs.V1.InputAgreementCheckBox`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_value` | `any` | `[]` |
| `prop_isDisable` | `boolean` | `false` |
| `prop_name` | `string` | `""` |
| `prop_labelShow` | `boolean` | `true` |
| `prop_labelTitle` | `string` | `""` |
| `prop_labelTooltipDescription` | `string \| null` | `null` |
| `prop_checkBoxAllTitle` | `CoreObservable.App<string> \| string \| null` | `null` |
| `prop_checkBoxList` | `AgreementCheckBoxItem[]` | `[]` |
| `prop_checkBoxOrderStatus` | `boolean` | `true` |
| `prop_checkBoxOrder` | `(string \| number)[]` | `[]` |
| `prop_maxHeightItems` | `string \| null` | ثبت نشده |

Callback methods: `{"key":"CLICK_ALL","callback":"fn_onClickAll","description":"Callback when the 'select all' checkbox is clicked","componentArguments":["IS_DISABLE","LIST","VALUE"],"dataArguments":[]}`، `{"key":"CLICK_ITEM","callback":"fn_onClickItem","description":"Callback when an individual checkbox item is clicked","componentArguments":["IS_DISABLE","LIST","VALUE"],"dataArguments":[]}`.

Events: `{"name":"CLICK_ALL","callback":"fn_onClickAll"}`، `{"name":"CLICK_ITEM","callback":"fn_onClickItem"}`.

Examples: `input_agreement_check_box_default`.

<a id="draggable-orders-y"></a>

## componentDraggableOrdersY

شناسه: `component_draggable_orders_y`؛ ورودی: `component-manager/lazy/framework`؛ slug: `draggable-orders-y`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Tools.Draggable.DraggableOrdersY`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_draggableOrderStatus` | `boolean` | `true` |
| `prop_draggablePinStatus` | `boolean` | `true` |
| `prop_draggableItems` | `DraggableItem[]` | `[]` |
| `prop_draggableOrders` | `Array<string \| number>` | `[]` |

Callback methods: `{"key":"UPDATE","callback":"fn_onUpdateOrder","componentArguments":["ORDER","LIST"],"dataArguments":[]}`.

Events: `{"name":"UPDATE","callback":"fn_onUpdateOrder"}`.

Examples: `draggable_orders_y_default`.

<a id="list-selected-scroller"></a>

## componentListSelectedScroller

شناسه: `component_list_selected_scroller`؛ ورودی: `component-manager/lazy/framework`؛ slug: `list-selected-scroller`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Contents.ListSelectedScroller`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_value` | `any` | `[]` |
| `prop_name` | `string` | `""` |
| `prop_borderBackgroundColor` | `string \| null` | ثبت نشده |
| `prop_borderColor` | `string \| null` | ثبت نشده |
| `prop_borderClass` | `string[]` | `["px-1"]` |
| `prop_borderStyles` | `Record<string, string>` | `{"display":"flow-root"}` |
| `prop_borderWidth` | `UtilConst.Sizes \| number` | ثبت نشده |
| `prop_borderRadius` | `UtilConst.Sizes \| number` | ثبت نشده |
| `prop_borderTopLeftRadiusHas` | `boolean` | `true` |
| `prop_borderTopRightRadiusHas` | `boolean` | `true` |
| `prop_borderBottomLeftRadiusHas` | `boolean` | `true` |
| `prop_borderBottomRightRadiusHas` | `boolean` | `true` |
| `prop_list` | `ListItemType[]` | `[]` |
| `prop_listMaxShow` | `number \| null` | `null` |
| `prop_listType` | `ListTypes` | `"active"` |
| `prop_listFreezeSeparator` | `string` | `"/"` |
| `prop_listBorderBackgroundColor` | `string \| null` | ثبت نشده |
| `prop_listBorderColor` | `string \| null` | ثبت نشده |
| `prop_listBorderClass` | `string[]` | `[]` |
| `prop_listBorderStyles` | `Record<string, string>` | `{}` |
| `prop_listBorderWidth` | `UtilConst.Sizes \| number` | ثبت نشده |
| `prop_listBorderRadius` | `UtilConst.Sizes \| number` | ثبت نشده |
| `prop_listTitleColor` | `string \| null` | ثبت نشده |
| `prop_listTitleClass` | `string[]` | `[]` |
| `prop_listTitleStyles` | `Record<string, string>` | `{}` |
| `prop_listIconCloseClass` | `string[]` | `[]` |
| `prop_listIconCloseStyles` | `Record<string, string>` | `{}` |

Callback methods: `{"key":"DELETE_ITEM","callback":"fn_onDeleteItem","componentArguments":["LIST","VALUE"],"dataArguments":["ID"]}`.

Events: `{"name":"DELETE_ITEM","callback":"fn_onDeleteItem"}`.

Examples: `list_selected_scroller_default`.

<a id="input-list-selector"></a>

## componentInputListSelector

شناسه: `component_input_list_selector`؛ ورودی: `component-manager/lazy/framework`؛ slug: `input-list-selector`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Inputs.InputListSelector`
- `Framework.UI.Category.UI.Fetch.Inputs.V1.InputListSelector`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_inputBackgroundColor` | `string \| null` | ثبت نشده |
| `prop_menuBackgroundColor` | `string \| null` | ثبت نشده |
| `prop_menuBorderColor` | `string \| null` | ثبت نشده |
| `prop_columns` | `ColumnItem[]` | `[]` |
| `prop_icon` | `UiIcons.IIconDefinition \| null` | `null` |
| `prop_showListSelected` | `boolean` | `true` |
| `prop_labelShow` | `boolean` | `true` |
| `prop_labelTitle` | `string \| null` | `null` |
| `prop_labelTooltipDescription` | `string \| null` | `null` |
| `prop_widthBody` | `string \| null` | `"300px"` |
| `prop_heightBody` | `string \| null` | `"300px"` |
| `prop_heightItems` | `number` | `45` |
| `prop_titleAll` | `string` | `"Select All"` |
| `prop_draggable` | `boolean` | `true` |
| `prop_backgroundColorIcon` | `string \| null` | `null` |
| `prop_colorIcon` | `string \| null` | `null` |

Callback methods: `{"key":"CLICK_ICON","callback":"fn_onClickIcon","description":"Callback when the selector icon is clicked","componentArguments":[],"dataArguments":[]}`، `{"key":"CLICK_ACCEPT","callback":"fn_onClickAccept","description":"Callback when the accept button is clicked in the float menu","componentArguments":["COLUMNS"],"dataArguments":[]}`، `{"key":"CLICK_REJECT","callback":"fn_onClickReject","description":"Callback when the reject button is clicked in the float menu","componentArguments":[],"dataArguments":[]}`، `{"key":"CALLBACK_COL_SELECTOR","callback":"fn_onCallbackColSelector","description":"Callback after column selection order is finalized","componentArguments":["ORDER","IS_COMPLETE"],"dataArguments":[]}`، `{"key":"DELETE_SELECTED_ITEM","callback":"fn_onDeleteSelectedItem","description":"Callback when a selected item is deleted from the scroller","componentArguments":["LIST","VALUE"],"dataArguments":[]}`.

Events: `{"name":"CLICK_ICON","callback":"fn_onClickIcon"}`، `{"name":"CLICK_ACCEPT","callback":"fn_onClickAccept"}`، `{"name":"CLICK_REJECT","callback":"fn_onClickReject"}`، `{"name":"CALLBACK_COL_SELECTOR","callback":"fn_onCallbackColSelector"}`، `{"name":"DELETE_SELECTED_ITEM","callback":"fn_onDeleteSelectedItem"}`.

Examples: `input_list_selector_default`، `input_list_selector_icon_only`.

<a id="input-acl"></a>

## componentInputAcl

شناسه: `component_input_acl`؛ ورودی: `component-manager/lazy/framework`؛ slug: `input-acl`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Inputs.InputAcl`
- `Framework.UI.Category.UI.Fetch.Inputs.V1.InputAcl`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_name` | `string` | `""` |
| `prop_value` | `AclItem[] \| CoreObservable.App<AclItem[]>` | `[]` |
| `prop_title` | `string` | `""` |
| `prop_isDisable` | `boolean` | `false` |
| `prop_type` | `AclSourceType` | ثبت نشده |
| `prop_list` | `AclItem[]` | `[]` |
| `prop_requestUrl` | `string` | `""` |
| `prop_requestHeaders` | `HeadersInit \| null` | `null` |
| `prop_requestData` | `Record<string, unknown>` | `{}` |
| `prop_responseItemsPath` | `string` | `""` |
| `prop_requestCount` | `number` | `100` |
| `prop_requestTimout` | `number` | `400` |
| `prop_concat` | `string` | `","` |
| `prop_multiSelect` | `boolean` | `true` |
| `prop_bodyHeight` | `number` | `300` |
| `prop_bodyTop` | `number` | `5` |
| `prop_icon` | `IconDefinition \| null` | ثبت نشده |
| `prop_iconColor` | `string \| null` | `null` |
| `prop_iconSearch` | `IconDefinition \| null` | ثبت نشده |
| `prop_iconSearchColor` | `string \| null` | `null` |
| `prop_backgroundColorHeaderList` | `string \| null` | `null` |
| `prop_backgroundColorBodyHeader` | `string \| null` | `null` |
| `prop_backgroundColorBodyFoter` | `string \| null` | `null` |
| `prop_borderColorSelector` | `string \| null` | `null` |
| `prop_btnColor` | `string \| null` | `null` |
| `prop_itemAclColorUnSelected` | `string \| null` | `null` |
| `prop_itemAclIconColorUnSelected` | `string \| null` | `null` |
| `prop_itemAclBorderColorUnSelected` | `string \| null` | ثبت نشده |
| `prop_itemAclBackgroundColorUnSelected` | `string \| null` | ثبت نشده |
| `prop_itemAclColorUnSelectedHover` | `string \| null` | `null` |
| `prop_itemAclBackgroundColorUnSelectedHover` | `string \| null` | `null` |
| `prop_itemAclColorSelected` | `string \| null` | `null` |
| `prop_itemAclIconColorSelected` | `string \| null` | `null` |
| `prop_itemAclBorderColorSelected` | `string \| null` | ثبت نشده |
| `prop_itemAclBackgroundColorSelected` | `string \| null` | `null` |
| `prop_itemAclColorSelectedHover` | `string \| null` | `null` |
| `prop_itemAclBackgroundColorSelectedHover` | `string \| null` | `null` |
| `prop_hasRules` | `boolean` | `false` |
| `prop_isAbsoluteRule` | `boolean` | `false` |
| `prop_listRules` | `ValidatorRule[]` | `[]` |
| `prop_msgRules` | `Record<string,string>` | `{}` |

Callback methods: `{"key":"CHANGE","callback":"fn_onChange","componentArguments":["VALUE"],"dataArguments":[]}`، `{"key":"OPEN","callback":"fn_onOpen","componentArguments":[],"dataArguments":[]}`، `{"key":"ACCEPT","callback":"fn_onAccept","componentArguments":["VALUE"],"dataArguments":[]}`، `{"key":"CANCEL","callback":"fn_onCancel","componentArguments":[],"dataArguments":[]}`، `{"key":"CLEAR","callback":"fn_onClear","componentArguments":[],"dataArguments":[]}`.

Events: `{"name":"CHANGE","callback":"fn_onChange"}`، `{"name":"OPEN","callback":"fn_onOpen"}`، `{"name":"ACCEPT","callback":"fn_onAccept"}`، `{"name":"CANCEL","callback":"fn_onCancel"}`، `{"name":"CLEAR","callback":"fn_onClear"}`.

Examples: `input_acl_default`، `input_acl_static_multi`، `input_acl_static_single`، `input_acl_server_nested`.

<a id="input-date"></a>

## componentInputDate

شناسه: `component_input_date`؛ ورودی: `component-manager/lazy/framework`؛ slug: `input-date`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Inputs.InputDate`
- `Framework.UI.Category.UI.Fetch.Inputs.V1.InputDate`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_labelTitle` | `string \| null` | `null` |
| `prop_status` | `boolean` | `true` |
| `prop_name` | `string \| null` | `null` |
| `prop_value` | `number \| null` | `null` |
| `prop_initialValuePreset` | `InputDateValuePreset \| null` | `null` |
| `prop_prevYears` | `number` | `100` |
| `prop_nextYears` | `number` | `25` |
| `prop_iconShow` | `boolean` | `true` |
| `prop_type` | `InputDateType \| null` | `null` |

Callback methods: `{"key":"CHANGE","callback":"fn_onChange","componentArguments":["VALUE"],"dataArguments":["DATE","CALENDAR_TYPE"]}`.

Events: `{"name":"CHANGE","callback":"fn_onChange"}`.

Examples: `input_date_with_icon`، `input_date_without_icon`، `input_date_solar_calendar`.

<a id="input-color-simple"></a>

## componentInputColorSimple

شناسه: `component_input_color_simple`؛ ورودی: `component-manager/lazy/framework`؛ slug: `input-color-simple`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Inputs.InputColorSimple`
- `Framework.UI.Category.UI.Fetch.Inputs.V1.InputColorSimple`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_name` | `string \| null` | `null` |
| `prop_value` | `string \| null` | `null` |
| `prop_isDisable` | `boolean` | `false` |
| `prop_placeholder` | `string \| null` | `null` |
| `prop_showColorName` | `boolean` | `true` |
| `prop_allowClear` | `boolean` | `true` |
| `prop_confirmSelection` | `boolean` | `true` |
| `prop_hasRules` | `boolean` | `false` |
| `prop_listRules` | `ValidatorRule[]` | `[]` |
| `prop_msgRules` | `Record<string, string> \| null` | `null` |
| `prop_isAbsoluteRule` | `boolean` | `false` |

Callback methods: `{"key":"CHANGE","callback":"fn_onChangeColorSimple","componentArguments":["COLOR"],"dataArguments":["PREVIOUS_COLOR"]}`.

Events: `{"name":"CHANGE","callback":"fn_onChangeColorSimple"}`.

Examples: `input_color_simple_default`، `input_color_simple_immediate`، `input_color_simple_disabled`، `input_color_simple_validation`.

<a id="input-icon"></a>

## componentInputIcon

شناسه: `component_input_icon`؛ ورودی: `component-manager/lazy/framework`؛ slug: `input-icon`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Inputs.InputIcon`
- `Framework.UI.Category.UI.Fetch.Inputs.V1.InputIcon`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_name` | `string \| null` | `null` |
| `prop_value` | `InputIconValue \| null` | `null` |
| `prop_isDisable` | `boolean` | `false` |
| `prop_placeholder` | `string \| null` | `null` |
| `prop_menuSelector` | `HTMLElement \| ReactiveElement \| null` | `null` |
| `prop_allowClear` | `boolean` | `true` |

Callback methods: `{"key":"CHANGE","callback":"fn_onChangeIcon","componentArguments":["VALUE"],"dataArguments":["PREVIOUS_VALUE"]}`.

Events: `{"name":"CHANGE","callback":"fn_onChangeIcon"}`.

Examples: `input_icon_default`، `input_icon_custom_selector`، `input_icon_disabled`.

<a id="qr-code"></a>

## componentQrCode

شناسه: `component_qr_code`؛ ورودی: `component-manager/lazy/framework`؛ slug: `qr-code`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Contents.QrCode.QrCode`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_value` | `string` | `""` |
| `prop_size` | `number` | `4` |
| `prop_version` | `number` | `3` |
| `prop_formClass` | `string[]` | `["border","rounded","shadow-sm","text-center"]` |
| `prop_formStyles` | `Record<string, string>` | `{}` |

Callback methods: در manifest ثبت نشده.

Events: در manifest ثبت نشده.

Examples: `qr_code_default`.

<a id="camera-qr-code-reader"></a>

## componentCameraQrCodeReader

شناسه: `component_camera_qr_code_reader`؛ ورودی: `component-manager/lazy/framework`؛ slug: `camera-qr-code-reader`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Contents.QrCode.CameraQrCodeReader`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_name` | `string` | `"camera_qr_code"` |
| `prop_value` | `string` | `""` |
| `prop_placeholder` | `string` | `""` |
| `prop_showInput` | `boolean` | `true` |
| `prop_fps` | `number` | `10` |
| `prop_qrbox` | `number` | `250` |
| `prop_formMinHeight` | `string` | `"150px"` |
| `prop_titleErrorNoCamera` | `string` | `""` |
| `prop_titleErrorCameraPermission` | `string` | `""` |
| `prop_titleBtnRetry` | `string` | `""` |

Callback methods: `{"key":"SCAN_SUCCESS","callback":"fn_onScanSuccess","componentArguments":[],"dataArguments":["TEXT"]}`، `{"key":"SCAN_ERROR","callback":"fn_onScanError","componentArguments":[],"dataArguments":["MESSAGE"]}`.

Events: `{"name":"SCAN_SUCCESS","callback":"fn_onScanSuccess"}`، `{"name":"SCAN_ERROR","callback":"fn_onScanError"}`.

Examples: `camera_qr_code_reader_default`.

<a id="upload-qr-code-reader"></a>

## componentUploadQrCodeReader

شناسه: `component_upload_qr_code_reader`؛ ورودی: `component-manager/lazy/framework`؛ slug: `upload-qr-code-reader`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Contents.QrCode.UploadQrCodeReader`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_name` | `string` | `"upload_qr_code"` |
| `prop_value` | `string` | `""` |
| `prop_placeholder` | `string` | `""` |
| `prop_showInput` | `boolean` | `true` |
| `prop_formHeight` | `number` | `150` |
| `prop_titleUpload` | `string` | `""` |
| `prop_titleErrorScan` | `string` | `""` |

Callback methods: `{"key":"SCAN_SUCCESS","callback":"fn_onScanSuccess","componentArguments":[],"dataArguments":["TEXT"]}`، `{"key":"SCAN_ERROR","callback":"fn_onScanError","componentArguments":[],"dataArguments":["MESSAGE"]}`.

Events: `{"name":"SCAN_SUCCESS","callback":"fn_onScanSuccess"}`، `{"name":"SCAN_ERROR","callback":"fn_onScanError"}`.

Examples: `upload_qr_code_reader_default`.

<a id="qr-code-reader"></a>

## componentQrCodeReader

شناسه: `component_qr_code_reader`؛ ورودی: `component-manager/lazy/framework`؛ slug: `qr-code-reader`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Contents.QrCode.QrCodeReader`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_name` | `string` | `""` |
| `prop_value` | `string` | `""` |
| `prop_placeholder` | `string` | `""` |
| `prop_fps` | `number` | `10` |
| `prop_qrbox` | `number` | `250` |
| `prop_formMinHeight` | `string` | `"180px"` |
| `prop_titleTabCamera` | `string` | `""` |
| `prop_titleTabFile` | `string` | `""` |
| `prop_titleTabInput` | `string` | `""` |

Callback methods: `{"key":"SCAN_SUCCESS","callback":"fn_onScanSuccess","componentArguments":[],"dataArguments":["TEXT"]}`، `{"key":"SCAN_ERROR","callback":"fn_onScanError","componentArguments":[],"dataArguments":["MESSAGE"]}`.

Events: `{"name":"SCAN_SUCCESS","callback":"fn_onScanSuccess"}`، `{"name":"SCAN_ERROR","callback":"fn_onScanError"}`.

Examples: `qr_code_reader_default`.

<a id="loading"></a>

## componentLoading

شناسه: `component_loading`؛ ورودی: `component-manager/lazy/framework`؛ slug: `loading`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Contents.Loading`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_type` | `LoadingType` | `"circle"` |
| `prop_icon` | `IconDefinition \| null` | `null` |
| `prop_backgroundLoading` | `string` | ثبت نشده |
| `prop_backgroundShadow` | `string` | ثبت نشده |
| `prop_loadingWidth` | `number` | `80` |
| `prop_loadingHeight` | `number` | `80` |
| `prop_showCancel` | `boolean` | `false` |
| `prop_cancelDelay` | `number` | `2000` |

Callback methods: `{"key":"CANCEL","callback":"fn_onCancelLoading","description":"Callback when loading cancel button is clicked","componentArguments":["SHOW_CANCEL","CANCEL_DELAY"],"dataArguments":[]}`.

Events: `{"name":"CANCEL","callback":"fn_onCancelLoading"}`.

Examples: `loading_default`.

<a id="sidebar"></a>

## componentSidebar

شناسه: `component_sidebar`؛ ورودی: `component-manager/lazy/framework`؛ slug: `sidebar`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Contents.Sidebar`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_blurBackground` | `string \| null` | ثبت نشده |
| `prop_blurHas` | `boolean` | `true` |
| `prop_sidebarBackground` | `string \| null` | ثبت نشده |
| `prop_sidebarBorderRadius` | `UtilConst.Sizes \| number \| null` | `null` |
| `prop_sidebarWidth` | `number \| ReturnType<typeof UtilStyle.Css_SizeUnit> \| null` | `120` |
| `prop_sidebarDirection` | `SidebarDirection` | `"left_to_right"` |
| `prop_sidebarIsOpen` | `boolean` | `true` |
| `prop_sidebarDuration` | `number` | `500` |
| `prop_delayOpen` | `number` | `150` |
| `prop_delayClose` | `number` | `150` |
| `prop_sidebarContent` | `any` | `""` |
| `prop_sidebarPositionStart` | `string \| number \| null` | `null` |
| `prop_sidebarPositionEnd` | `string \| number \| null` | `null` |
| `prop_sidebarMargin` | `string \| null` | `null` |
| `prop_sidebarOpacity` | `number \| null` | `null` |
| `prop_sidebarBtnOpenHas` | `boolean` | `true` |
| `prop_sidebarBtnOpenAtStart` | `boolean` | `false` |
| `prop_sidebarBtnOpenSize` | `number \| null` | `25` |
| `prop_sidebarBtnColor` | `string \| null` | ثبت نشده |

Callback methods: `{"key":"TOGGLE","callback":"fn_onToggleSidebar","description":"Callback when sidebar toggle button is clicked","componentArguments":["IS_OPEN","DIRECTION"],"dataArguments":[]}`.

Events: `{"name":"TOGGLE","callback":"fn_onToggleSidebar"}`.

Examples: `sidebar_default`.

<a id="mouse-scroller"></a>

## componentMouseScroller

شناسه: `component_mouse_scroller`؛ ورودی: `component-manager/lazy/framework`؛ slug: `mouse-scroller`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Contents.MouseScroller`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_borderBackgroundColor_light` | `string \| null` | ثبت نشده |
| `prop_borderBackgroundColor_dark` | `string \| null` | ثبت نشده |
| `prop_borderWidth` | `string \| number \| null` | ثبت نشده |
| `prop_borderRadius` | `string \| number \| null` | ثبت نشده |
| `prop_borderColor` | `string \| null` | ثبت نشده |
| `prop_toolsZoomHas` | `boolean` | `true` |
| `prop_toolsColorModeHas` | `boolean` | `true` |
| `prop_toolsOpacity` | `number \| null` | `40` |
| `prop_colorMode` | `MouseScrollerColorMode` | `"light"` |
| `prop_sideBarsMargin` | `number \| null` | `5` |
| `prop_sideBarHas` | `boolean` | `false` |
| `prop_sideBarWidth` | `number \| null` | `40` |
| `prop_sideBarBtnOpenHas` | `boolean` | `true` |
| `prop_sideBarContent` | `any` | `null` |
| `prop_sideBarTopHas` | `boolean` | `false` |
| `prop_sideBarTopWidth` | `number \| null` | `40` |
| `prop_sideBarTopContent` | `any` | `null` |
| `prop_sideBarBottomHas` | `boolean` | `false` |
| `prop_sideBarBottomWidth` | `number \| null` | `40` |
| `prop_sideBarBottomContent` | `any` | `null` |
| `prop_zoom` | `number` | `1` |
| `prop_zoomMin` | `number` | `0.4` |
| `prop_zoomMax` | `number` | `3` |
| `prop_zoomStep` | `number` | `1.0015` |
| `prop_scrollLeft` | `number` | `0` |
| `prop_scrollTop` | `number` | `0` |
| `prop_content` | `any` | `""` |

Callback methods: `{"key":"ZOOM_IN","callback":"fn_onZoomIn","description":"Callback when zoom in button is clicked","componentArguments":["ZOOM","SCROLL_LEFT","SCROLL_TOP"],"dataArguments":[]}`، `{"key":"ZOOM_OUT","callback":"fn_onZoomOut","description":"Callback when zoom out button is clicked","componentArguments":["ZOOM","SCROLL_LEFT","SCROLL_TOP"],"dataArguments":[]}`، `{"key":"ZOOM_REFRESH","callback":"fn_onZoomRefresh","description":"Callback when zoom refresh button is clicked","componentArguments":["ZOOM","SCROLL_LEFT","SCROLL_TOP"],"dataArguments":[]}`، `{"key":"COLOR_MODE_LIGHT","callback":"fn_onColorModeLight","description":"Callback when light mode button is clicked","componentArguments":["COLOR_MODE"],"dataArguments":[]}`، `{"key":"COLOR_MODE_DARK","callback":"fn_onColorModeDark","description":"Callback when dark mode button is clicked","componentArguments":["COLOR_MODE"],"dataArguments":[]}`.

Events: `{"name":"ZOOM_IN","callback":"fn_onZoomIn"}`، `{"name":"ZOOM_OUT","callback":"fn_onZoomOut"}`، `{"name":"ZOOM_REFRESH","callback":"fn_onZoomRefresh"}`، `{"name":"COLOR_MODE_LIGHT","callback":"fn_onColorModeLight"}`، `{"name":"COLOR_MODE_DARK","callback":"fn_onColorModeDark"}`.

Examples: `mouse_scroller_default`.

<a id="workflow"></a>

## componentWorkflow

شناسه: `component_workflow`؛ ورودی: `component-manager/lazy/framework`؛ slug: `workflow`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Contents.Workflow`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_key` | `string` | `""` |
| `prop_stepTypes` | `WorkflowStepType[]` | ثبت نشده |
| `prop_stepGroups` | `WorkflowStepGroup[]` | `[]` |
| `prop_workflowTitle` | `string` | `""` |
| `prop_workflowName` | `string` | `""` |
| `prop_workflowDescription` | `string` | `""` |
| `prop_configs` | `WorkflowConfig[]` | `[]` |
| `prop_content` | `SVGElement \| null` | `null` |
| `prop_borderBackgroundColor_light` | `unknown` | ثبت نشده |
| `prop_borderBackgroundColor_dark` | `unknown` | ثبت نشده |
| `prop_sideBarHas` | `boolean` | `true` |
| `prop_sideBarWidth` | `number` | `240` |
| `prop_sideBarTopHas` | `boolean` | `true` |
| `prop_sideBarBottomHas` | `boolean` | `true` |
| `prop_workflowSelectedShape` | `string \| null` | `null` |
| `prop_workflowSelectedNode` | `string \| null` | `null` |

Callback methods: `{"key":"CONFIG_CONFIRM","callback":"fn_onConfigConfirm","componentArguments":[],"dataArguments":[]}`، `{"key":"CONFIG_DELETE","callback":"fn_onConfigDelete","componentArguments":[],"dataArguments":[]}`.

Events: `{"name":"CONFIG_CONFIRM","callback":"fn_onConfigConfirm"}`، `{"name":"CONFIG_DELETE","callback":"fn_onConfigDelete"}`.

Examples: در manifest ثبت نشده.

<a id="card-view-info"></a>

## componentCardViewInfo

شناسه: `component_card_view_info`؛ ورودی: `component-manager/lazy/framework`؛ slug: `card-view-info`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Contents.CardViewInfo`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_title` | `string` | `""` |
| `prop_content` | `string \| HTMLElement` | `""` |

Callback methods: در manifest ثبت نشده.

Events: در manifest ثبت نشده.

Examples: `card_view_default`.

<a id="card-row-info"></a>

## componentCardRowInfo

شناسه: `component_card_row_info`؛ ورودی: `component-manager/lazy/framework`؛ slug: `card-row-info`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Contents.CardRowInfo`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_borderClass` | `string[]` | `["border","rounded","shadow-sm"]` |
| `prop_borderStyles` | `Record<string, string>` | `{}` |
| `prop_titleWidth` | `string` | `"120px"` |
| `prop_rows` | `CardRowInfoRow[]` | `[]` |
| `prop_options` | `MenuMoreEntry[]` | `[]` |
| `prop_optionsOpacity` | `number` | `45` |
| `prop_menuBackgroundColor` | `string` | ثبت نشده |
| `prop_itemBackgroundColorHover` | `string` | ثبت نشده |

Callback methods: `{"key":"SELECT_OPTION","callback":"fn_onSelectOption","componentArguments":[],"dataArguments":[]}`.

Events: `{"name":"SELECT_OPTION","callback":"fn_onSelectOption"}`.

Examples: `card_row_info_default`، `card_row_info_with_options`، `card_row_info_custom_content`.

<a id="card-view-clicable"></a>

## componentCardViewClicable

شناسه: `component_card_view_clicable`؛ ورودی: `component-manager/lazy/framework`؛ slug: `card-view-clicable`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Contents.CardViewClicable`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_title` | `string` | `""` |
| `prop_content` | `string` | `""` |
| `prop_imageSrc` | `string` | `""` |

Callback methods: `{"key":"CLICK","callback":"fn_onClickCardViewClicable","description":"Callback when the card is clicked","componentArguments":["TITLE"],"dataArguments":[]}`.

Events: `{"name":"CLICK","callback":"fn_onClickCardViewClicable"}`.

Examples: `card_view_clicable_default`.

<a id="breadcrumb"></a>

## componentBreadcrumb

شناسه: `component_breadcrumb`؛ ورودی: `component-manager/lazy/framework`؛ slug: `breadcrumb`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Breadcrumb.Breadcrumb`
- `Framework.UI.Category.UI.Contents.Breadcrumb.Breadcrumb`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_breadcrumbs` | `Array<BreadcrumbItem \| null>` | `[]` |
| `prop_stepSelected` | `string \| number \| null` | `1` |
| `prop_showBtn` | `boolean` | `true` |
| `prop_unactiveBreadcrumb` | `string` | ثبت نشده |
| `prop_colorUnactive` | `string` | ثبت نشده |
| `prop_activeBreadcrumb` | `string` | ثبت نشده |
| `prop_colorActive` | `string` | ثبت نشده |

Callback methods: `{"key":"SELECT_BREADCRUMB","callback":"fn_onSelectBreadcrumb","componentArguments":[],"dataArguments":[]}`، `{"key":"BACK","callback":"fn_onBackClick","componentArguments":[],"dataArguments":[]}`.

Events: `{"name":"SELECT_BREADCRUMB","callback":"fn_onSelectBreadcrumb"}`، `{"name":"BACK","callback":"fn_onBackClick"}`.

Examples: `breadcrumb_default`، `breadcrumb_with_back_button`.

<a id="breadcrumb-with-arrow"></a>

## componentBreadcrumbWithArrow

شناسه: `component_breadcrumb_with_arrow`؛ ورودی: `component-manager/lazy/framework`؛ slug: `breadcrumb-with-arrow`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Breadcrumb.BreadcrumbWithArrow`
- `Framework.UI.Category.UI.Contents.Breadcrumb.BreadcrumbWithArrow`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_breadcrumbs` | `Array<BreadcrumbArrowItem \| null>` | `[]` |
| `prop_stepSelected` | `number` | `1` |
| `prop_side` | `number` | `20` |
| `prop_length` | `number` | `120` |
| `prop_gap` | `number` | `6` |
| `prop_height` | `number` | `25` |
| `prop_marginMinPerent` | `number` | `10` |
| `prop_unactiveBreadcrumb` | `string` | ثبت نشده |
| `prop_colorUnactive` | `string` | ثبت نشده |
| `prop_activeBreadcrumb` | `string` | ثبت نشده |
| `prop_colorActive` | `string` | ثبت نشده |
| `prop_colorShadow` | `string` | ثبت نشده |

Callback methods: `{"key":"SELECT_BREADCRUMB","callback":"fn_onSelectBreadcrumbWithArrow","componentArguments":[],"dataArguments":[]}`.

Events: `{"name":"SELECT_BREADCRUMB","callback":"fn_onSelectBreadcrumbWithArrow"}`.

Examples: `breadcrumb_with_arrow_default`، `breadcrumb_with_arrow_responsive`.

<a id="breadcrumb-shadow"></a>

## componentBreadcrumbShadow

شناسه: `component_breadcrumb_shadow`؛ ورودی: `component-manager/lazy/framework`؛ slug: `breadcrumb-shadow`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Breadcrumb.BreadcrumbShadow`
- `Framework.UI.Category.UI.Contents.Breadcrumb.BreadcrumbShadow`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_hasBtnBack` | `boolean` | `true` |
| `prop_pageTitle` | `string` | `""` |
| `prop_pageNav` | `BreadcrumbShadowItem[]` | `[]` |
| `prop_colorNav` | `string` | ثبت نشده |
| `prop_backgroundColorNav` | `string` | ثبت نشده |
| `prop_colorHeader` | `string` | ثبت نشده |
| `prop_backgroundColorRoot` | `string` | ثبت نشده |
| `prop_backIconPrimaryColor` | `string` | ثبت نشده |
| `prop_backIconSecondaryColor` | `string` | ثبت نشده |
| `prop_hasDivider` | `boolean` | `true` |
| `prop_widthTitle` | `string` | `"60%"` |
| `prop_hideNavigationBelow` | `number` | `768` |
| `prop_size` | `UtilConst.Sizes \| null` | `null` |

Callback methods: `{"key":"BACK","callback":"fn_onBack","description":"Callback when the breadcrumb back button is clicked","componentArguments":[],"dataArguments":[]}`، `{"key":"SELECT_ITEM","callback":"fn_onSelectItem","componentArguments":[],"dataArguments":[]}`.

Events: `{"name":"BACK","callback":"fn_onBack"}`، `{"name":"SELECT_ITEM","callback":"fn_onSelectItem"}`.

Examples: `breadcrumb_shadow_default`، `breadcrumb_shadow_navigation`، `breadcrumb_shadow_without_back_button`.

<a id="menu-more"></a>

## componentMenuMore

شناسه: `component_menu_more`؛ ورودی: `component-manager/lazy/framework`؛ slug: `menu-more`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Menus.MenuMore`
- `Framework.UI.Category.UI.Pages.Menus.MenuMore`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_orientation` | `MenuMoreOrientation` | `"horizontal"` |
| `prop_isFullWidth` | `boolean` | `true` |
| `prop_direction` | `MenuMoreDirection` | `"auto"` |
| `prop_directionRtl` | `boolean \| null` | `null` |
| `prop_items` | `MenuMoreEntry[]` | `[]` |
| `prop_menuBackgroundColor` | `string` | ثبت نشده |
| `prop_itemBackgroundColorHover` | `string` | ثبت نشده |
| `prop_menuIconColor` | `string` | ثبت نشده |
| `prop_menuIconSecondaryColor` | `string \| null` | `null` |
| `prop_menuBorderRadius` | `UtilConst.Sizes \| null` | `null` |
| `prop_menuBorderWidth` | `UtilConst.Sizes \| null` | `null` |
| `prop_menuBorder` | `boolean` | `false` |

Callback methods: `{"key":"SELECT_ITEM","callback":"fn_onSelectMenuMoreItem","componentArguments":[],"dataArguments":[]}`.

Events: `{"name":"SELECT_ITEM","callback":"fn_onSelectMenuMoreItem"}`.

Examples: `menu_more_default`، `menu_more_vertical`، `menu_more_opposite_direction`، `menu_more_custom_profile`، `menu_more_custom_search`، `menu_more_custom_scrollable`.

<a id="page-header"></a>

## componentPageHeader

شناسه: `component_page_header`؛ ورودی: `component-manager/lazy/framework`؛ slug: `page-header`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Pages.Header.PageHeader`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_size` | `UtilConst.Sizes \| null` | `null` |
| `prop_backgroundForm` | `string` | ثبت نشده |
| `prop_formClass` | `string[]` | `[]` |
| `prop_formStyles` | `Record<string, any>` | `{}` |
| `prop_colorIcon_primary` | `string` | ثبت نشده |
| `prop_colorIcon_secondary` | `string` | ثبت نشده |
| `prop_hasIconBack` | `boolean` | `true` |
| `prop_pageTitle` | `string` | `""` |
| `prop_pageNav` | `BreadcrumbShadowItem[]` | `[]` |
| `prop_colorNav` | `string` | ثبت نشده |
| `prop_backgroundColorNav` | `string` | ثبت نشده |
| `prop_colorHeader` | `string` | ثبت نشده |
| `prop_optionsList` | `MenuMoreEntry[]` | `[]` |
| `prop_hasBtnBack` | `boolean \| null` | `null` |
| `prop_hasDivider` | `boolean \| null` | `null` |
| `prop_widthTitle` | `string \| null` | `null` |
| `prop_hideNavigationBelow` | `number \| null` | `null` |
| `prop_backgroundColorRoot` | `string \| null` | `null` |
| `prop_backIconPrimaryColor` | `string \| null` | `null` |
| `prop_backIconSecondaryColor` | `string \| null` | `null` |
| `prop_menuOrientation` | `MenuMoreOrientation` | `"horizontal"` |
| `prop_menuDirection` | `MenuMoreDirection` | `"auto"` |
| `prop_menuItems` | `MenuMoreEntry[] \| null` | `null` |
| `prop_menuBackgroundColor` | `string \| null` | `null` |
| `prop_menuItemBackgroundColorHover` | `string \| null` | `null` |
| `prop_menuIconColor` | `string \| null` | `null` |
| `prop_menuIconSecondaryColor` | `string \| null` | `null` |
| `prop_menuBorderRadius` | `UtilConst.Sizes \| null` | `null` |
| `prop_menuBorderWidth` | `UtilConst.Sizes \| null` | `null` |
| `prop_menuBorder` | `boolean` | `false` |

Callback methods: `{"key":"BACK","callback":"fn_onBackClick","componentArguments":[],"dataArguments":[]}`، `{"key":"SELECT_NAV_ITEM","callback":"fn_onclickItemNav","componentArguments":[],"dataArguments":[]}`، `{"key":"SELECT_OPTION","callback":"fn_onOptionClick","componentArguments":[],"dataArguments":[]}`.

Events: `{"name":"BACK","callback":"fn_onBackClick"}`، `{"name":"SELECT_NAV_ITEM","callback":"fn_onclickItemNav"}`، `{"name":"SELECT_OPTION","callback":"fn_onOptionClick"}`.

Examples: `page_header_default`، `page_header_navigation`، `page_header_options`، `page_header_without_back`.

<a id="page-card-info"></a>

## componentPageCardInfo

شناسه: `component_page_card_info`؛ ورودی: `component-manager/lazy/framework`؛ slug: `page-card-info`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Pages.Sections.PageCardInfo`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_formClass` | `string[]` | `[]` |
| `prop_formStyles` | `Record<string, any>` | `{}` |
| `prop_description` | `string` | `""` |
| `prop_icon` | `IconDefinition \| null` | `null` |
| `prop_iconColor` | `string` | ثبت نشده |
| `prop_iconSize` | `number` | `120` |
| `prop_hasBtn` | `boolean` | `true` |
| `prop_titleBtn` | `string` | ثبت نشده |
| `prop_iconBtn` | `IconDefinition \| null` | ثبت نشده |
| `prop_colorIconBtn` | `string` | ثبت نشده |

Callback methods: `{"key":"CLICK","callback":"fn_onClickPageCardInfo","componentArguments":[],"dataArguments":[]}`.

Events: `{"name":"CLICK","callback":"fn_onClickPageCardInfo"}`.

Examples: `page_card_info_default`، `page_card_info_without_button`.

<a id="page"></a>

## componentPage

شناسه: `component_page`؛ ورودی: `component-manager/lazy/framework`؛ slug: `page`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Pages.Page`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_setting` | `PageSlot` | `null` |
| `prop_header` | `PageSlot` | `null` |
| `prop_navigation` | `PageSlot` | `null` |
| `prop_content` | `PageSlot` | `""` |
| `prop_contentBackgroundColor` | `string` | ثبت نشده |
| `prop_isFullHeight` | `boolean` | `true` |
| `prop_aside` | `PageSlot` | `null` |
| `prop_asideWidth` | `ReturnType<typeof UtilStyle.Css_SizeUnit>` | ثبت نشده |
| `prop_footer` | `PageSlot` | `null` |

Callback methods: در manifest ثبت نشده.

Events: در manifest ثبت نشده.

Examples: `page_default`، `page_navigation_aside`، `page_content_only`، `page_core_event_setting`، `page_workflow_composition`.

<a id="effective"></a>

## componentEffective

شناسه: `component_effective`؛ ورودی: `component-manager/lazy/framework`؛ slug: `effective`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Effects.Effective`
- `Framework.UI.Category.UI.Tools.Effects.Effective`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_isVisible` | `boolean` | `true` |
| `prop_showMode` | `EffectiveMode` | `"fade"` |
| `prop_hideMode` | `EffectiveMode` | `"fade"` |
| `prop_showDuration` | `number` | `200` |
| `prop_hideDuration` | `number` | `200` |
| `prop_easing` | `string` | `"ease"` |
| `prop_collapseSpaceWhenHidden` | `boolean` | `true` |

Callback methods: در manifest ثبت نشده.

Events: در manifest ثبت نشده.

Examples: `effective_default`، `effective_separate_show_hide_modes`.

<a id="effect-change"></a>

## componentEffectChange

شناسه: `component_effect_change`؛ ورودی: `component-manager/lazy/framework`؛ slug: `effect-change`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Effects.EffectChange`
- `Framework.UI.Category.UI.Tools.Effects.EffectChange`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_content` | `EffectChangeContent` | `null` |
| `prop_mode` | `ObservableMode` | `"fade"` |
| `prop_changeDirection` | `ObservableDirection` | `"forward"` |
| `prop_duration` | `number` | `300` |
| `prop_easing` | `string` | `"ease-in-out"` |
| `prop_respectReducedMotion` | `boolean` | `true` |

Callback methods: `{"key":"TRANSITION_START","callback":"fn_onTransitionStart","description":"Called when an animated content transition starts.","componentArguments":[],"dataArguments":[]}`، `{"key":"TRANSITION_END","callback":"fn_onTransitionEnd","description":"Called when the latest content transition ends.","componentArguments":[],"dataArguments":[]}`.

Events: `{"name":"TRANSITION_START","callback":"fn_onTransitionStart"}`، `{"name":"TRANSITION_END","callback":"fn_onTransitionEnd"}`.

Examples: `effect_change_default`، `effect_change_page_change`، `effect_change_slider`، `effect_change_loading`.

<a id="layout"></a>

## componentLayout

شناسه: `component_layout`؛ ورودی: `component-manager/lazy/framework`؛ slug: `layout`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Basic.Layout`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_col` | `LayoutColumn` | `"COL_12"` |
| `prop_layoutClass` | `string[]` | `[]` |
| `prop_layoutStyles` | `Record<string, string>` | `{}` |
| `prop_layoutContent` | `LayoutContentItem[] \| null` | `null` |

Callback methods: در manifest ثبت نشده.

Events: در manifest ثبت نشده.

Examples: `layout_default`، `layout_slotted_content`، `layout_reactive_content`.

<a id="element-creator"></a>

## componentElementCreator

شناسه: `component_element_creator`؛ ورودی: `component-manager/lazy/framework`؛ slug: `element-creator`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Basic.Builder.ElementCreator`
- `Framework.UI.Category.UI.Basic.ElementCreator`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_mode` | `ElementCreatorMode` | `"RENDER"` |
| `prop_component` | `Function \| null` | `null` |
| `prop_components` | `Function[] \| null` | `null` |
| `prop_componentProperties` | `Record<string, any>` | `{"prop_labelTitle":"Input component","prop_placeholder":"Type something"}` |
| `prop_hasHeaderSetting` | `boolean` | `true` |
| `prop_hasHeaderDelete` | `boolean` | `true` |
| `prop_hasHeaderColumn` | `boolean` | `true` |
| `prop_hasHeaderChildrenMode` | `boolean` | `false` |
| `prop_hasTabComponent` | `boolean` | `true` |
| `prop_hasTabProps` | `boolean` | `true` |
| `prop_settingsUsePageSetting` | `boolean` | `false` |
| `prop_settingsUseExternalPageSetting` | `boolean` | `false` |

Callback methods: `{"key":"CLICK_SETTINGS","callback":"fn_clickSettings","description":"Callback when the settings option is clicked","componentArguments":[],"dataArguments":[]}`، `{"key":"CLICK_DELETE","callback":"fn_clickDelete","description":"Callback after the delete action is confirmed","componentArguments":[],"dataArguments":[]}`، `{"key":"COLUMN_CHANGE","callback":"fn_onColumnChange","description":"Callback when a layout column option is selected","componentArguments":[],"dataArguments":["COLUMN"]}`، `{"key":"CHILDREN_DISPLAY_CHANGE","callback":"fn_onChildrenDisplayChange","description":"Callback when the child component display mode changes","componentArguments":[],"dataArguments":["MODE"]}`، `{"key":"SETTINGS_APPLY","callback":"fn_onSettingsApply","description":"Callback after the reference component settings are applied","componentArguments":[],"dataArguments":["COMPONENT","PROPERTIES"]}`، `{"key":"STYLE_CHANGE","callback":"fn_onStyleChange","description":"Callback after reference component styles are changed","componentArguments":[],"dataArguments":["COMPONENT","PROPERTIES"]}`، `{"key":"SETTINGS_OPEN","callback":"fn_onSettingsOpen","description":"Callback with the settings content when opening component settings","componentArguments":[],"dataArguments":["CONTENT","MODE"]}`، `{"key":"SETTINGS_CLOSE","callback":"fn_onSettingsClose","description":"Callback when component settings are canceled or applied","componentArguments":[],"dataArguments":[]}`.

Events: `{"name":"CLICK_SETTINGS","callback":"fn_clickSettings"}`، `{"name":"CLICK_DELETE","callback":"fn_clickDelete"}`، `{"name":"COLUMN_CHANGE","callback":"fn_onColumnChange"}`، `{"name":"CHILDREN_DISPLAY_CHANGE","callback":"fn_onChildrenDisplayChange"}`، `{"name":"SETTINGS_APPLY","callback":"fn_onSettingsApply"}`، `{"name":"STYLE_CHANGE","callback":"fn_onStyleChange"}`، `{"name":"SETTINGS_OPEN","callback":"fn_onSettingsOpen"}`، `{"name":"SETTINGS_CLOSE","callback":"fn_onSettingsClose"}`.

Examples: `element_creator_render`، `element_creator_edit`، `element_creator_setting`.

<a id="layout-creator"></a>

## componentLayoutCreator

شناسه: `component_layout_creator`؛ ورودی: `component-manager/lazy/framework`؛ slug: `layout-creator`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Basic.Builder.LayoutCreator`
- `Framework.UI.Category.UI.Basic.LayoutCreator`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_mode` | `LayoutCreatorMode` | `"RENDER"` |
| `prop_components` | `Function[] \| null` | `null` |
| `prop_defaultColumn` | `LayoutColumn \| null` | `null` |
| `prop_initialLayoutContent` | `LayoutCreatorContentItem[] \| null` | `null` |

Callback methods: `{"key":"DELETE_LAYOUT","callback":"fn_onDeleteLayout","componentArguments":[],"dataArguments":[]}`، `{"key":"DELETE_COLUMN","callback":"fn_onDeleteColumn","componentArguments":[],"dataArguments":["COLUMN_INDEX"]}`، `{"key":"CONTENT_CHANGE","callback":"fn_onContentChange","componentArguments":[],"dataArguments":["ITEMS"]}`.

Events: `{"name":"DELETE_LAYOUT","callback":"fn_onDeleteLayout"}`، `{"name":"DELETE_COLUMN","callback":"fn_onDeleteColumn"}`، `{"name":"CONTENT_CHANGE","callback":"fn_onContentChange"}`.

Examples: `layout_creator_render`، `layout_creator_edit`، `layout_creator_allowed_components`.

<a id="styles"></a>

## componentStyles

شناسه: `component_styles`؛ ورودی: `component-manager/lazy/framework`؛ slug: `styles`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Basic.Styles`
- `Framework.UI.Category.UI.Menus.Styles`
- `Framework.UI.Category.UI.Pages.Menus.Styles`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_styleGroups` | `ComponentStyleGroups` | `[]` |
| `prop_value` | `ComponentStyleValues` | `{}` |

Callback methods: در manifest ثبت نشده.

Events: در manifest ثبت نشده.

Examples: `component_styles_default`.

<a id="page-setting"></a>

## componentPageSetting

شناسه: `component_page_setting`؛ ورودی: `component-manager/lazy/framework`؛ slug: `page-setting`.

مسیرهای تایپ‌شده (با `.load()`):

- `Framework.UI.Category.UI.Basic.PageSetting`
- `Framework.UI.Category.UI.Menus.PageSetting`
- `Framework.UI.Category.UI.Pages.Menus.PageSetting`

| Prop | نوع TypeScript / JSON | پیش‌فرض ثبت‌شده |
| --- | --- | --- |
| `selector` | `string \| null` | `null` |
| `append` | `boolean` | `false` |
| `classList` | `string[]` | `[]` |
| `styles` | `Record<string, any>` | `{}` |
| `prop_show` | `boolean` | `true` |
| `prop_structureClass` | `string[]` | `[]` |
| `prop_structureStyles` | `Record<string, any>` | `{}` |
| `prop_workflowChildName` | `string \| null` | `null` |
| `prop_content` | `CoreReactive.App \| ComponentWorkflowChild \| string \| HTMLElement \| null` | `""` |
| `prop_contentScrollY` | `boolean` | `true` |
| `prop_sidebarWidth` | `number \| string` | `320` |
| `prop_sidebarIsOpen` | `boolean` | `false` |
| `prop_sidebarHasOpenIcon` | `boolean` | `true` |

Callback methods: در manifest ثبت نشده.

Events: در manifest ثبت نشده.

Examples: `component_page_setting_default`.

## فهرست کامل آیکون‌ها

آیکون را از مسیر مستقیم ستون دوم import کنید یا از مسیرهای Framework با `.load()` بگیرید. برای نمونه‌های استفاده و دسته‌بندی به [راهنمای آیکون‌ها](./icons/README.md) مراجعه کنید.

| slug | ورودی مستقیم | مسیرهای Framework |
| --- | --- | --- |
| `arrowChevronDown` | `component-manager/icons/arrowChevronDown` | `Framework.Icons.ArrowChevronDown` |
| `arrowChevronLeft` | `component-manager/icons/arrowChevronLeft` | `Framework.Icons.ArrowChevronLeft` |
| `arrowChevronRight` | `component-manager/icons/arrowChevronRight` | `Framework.Icons.ArrowChevronRight` |
| `arrowChevronUp` | `component-manager/icons/arrowChevronUp` | `Framework.Icons.ArrowChevronUp` |
| `arrowDoubleDown` | `component-manager/icons/arrowDoubleDown` | `Framework.Icons.ArrowDoubleDown` |
| `arrowDoubleLeft` | `component-manager/icons/arrowDoubleLeft` | `Framework.Icons.ArrowDoubleLeft` |
| `arrowDoubleRight` | `component-manager/icons/arrowDoubleRight` | `Framework.Icons.ArrowDoubleRight` |
| `arrowDoubleUp` | `component-manager/icons/arrowDoubleUp` | `Framework.Icons.ArrowDoubleUp` |
| `arrowDown` | `component-manager/icons/arrowDown` | `Framework.Icons.ArrowDown` |
| `arrowLeft` | `component-manager/icons/arrowLeft` | `Framework.Icons.ArrowLeft` |
| `arrowRight` | `component-manager/icons/arrowRight` | `Framework.Icons.ArrowRight` |
| `arrowUp` | `component-manager/icons/arrowUp` | `Framework.Icons.ArrowUp` |
| `calcCross` | `component-manager/icons/calcCross` | `Framework.Icons.CalcCross` |
| `calcDivide` | `component-manager/icons/calcDivide` | `Framework.Icons.CalcDivide` |
| `calcMinus` | `component-manager/icons/calcMinus` | `Framework.Icons.CalcMinus` |
| `calcPlus` | `component-manager/icons/calcPlus` | `Framework.Icons.CalcPlus` |
| `eventWorkflow` | `component-manager/icons/eventWorkflow` | `Framework.Icons.EventWorkflow` |
| `fileApplication` | `component-manager/icons/fileApplication` | `Framework.Icons.FileApplication` |
| `fileAttachment` | `component-manager/icons/fileAttachment` | `Framework.Icons.FileAttachment` |
| `fileCategory` | `component-manager/icons/fileCategory` | `Framework.Icons.FileCategory` |
| `fileClearBroom` | `component-manager/icons/fileClearBroom` | `Framework.Icons.FileClearBroom` |
| `fileCopy` | `component-manager/icons/fileCopy` | `Framework.Icons.FileCopy` |
| `fileEmpty` | `component-manager/icons/fileEmpty` | `Framework.Icons.FileEmpty` |
| `fileFilter` | `component-manager/icons/fileFilter` | `Framework.Icons.FileFilter` |
| `fileMenu` | `component-manager/icons/fileMenu` | `Framework.Icons.FileMenu` |
| `fileReload` | `component-manager/icons/fileReload` | `Framework.Icons.FileReload` |
| `filesDelete` | `component-manager/icons/filesDelete` | `Framework.Icons.FilesDelete` |
| `fileSearch` | `component-manager/icons/fileSearch` | `Framework.Icons.FileSearch` |
| `filesEdit` | `component-manager/icons/filesEdit` | `Framework.Icons.FilesEdit` |
| `fileSetting` | `component-manager/icons/fileSetting` | `Framework.Icons.FileSetting` |
| `filesExcel` | `component-manager/icons/filesExcel` | `Framework.Icons.FilesExcel` |
| `filesPrint` | `component-manager/icons/filesPrint` | `Framework.Icons.FilesPrint` |
| `fileStatusComplete` | `component-manager/icons/fileStatusComplete` | `Framework.Icons.FileStatusComplete` |
| `filesZoom` | `component-manager/icons/filesZoom` | `Framework.Icons.FilesZoom` |
| `filesZoomIn` | `component-manager/icons/filesZoomIn` | `Framework.Icons.FilesZoomIn` |
| `filesZoomOut` | `component-manager/icons/filesZoomOut` | `Framework.Icons.FilesZoomOut` |
| `filesZoomRefresh` | `component-manager/icons/filesZoomRefresh` | `Framework.Icons.FilesZoomRefresh` |
| `fileTage` | `component-manager/icons/fileTage` | `Framework.Icons.FileTage` |
| `fileType` | `component-manager/icons/fileType` | `Framework.Icons.FileType` |
| `fileTypeNote` | `component-manager/icons/fileTypeNote` | `Framework.Icons.FileTypeNote` |
| `fileWindowClose` | `component-manager/icons/fileWindowClose` | `Framework.Icons.FileWindowClose` |
| `fileWindowMinimize` | `component-manager/icons/fileWindowMinimize` | `Framework.Icons.FileWindowMinimize` |
| `fileWindowResizeMax` | `component-manager/icons/fileWindowResizeMax` | `Framework.Icons.FileWindowResizeMax` |
| `fileWindowResizeMin` | `component-manager/icons/fileWindowResizeMin` | `Framework.Icons.FileWindowResizeMin` |
| `inputAcl` | `component-manager/icons/inputAcl` | `Framework.Icons.InputAcl` |
| `inputCalender` | `component-manager/icons/inputCalender` | `Framework.Icons.InputCalender` |
| `inputClock` | `component-manager/icons/inputClock` | `Framework.Icons.InputClock` |
| `inputColorEmpty` | `component-manager/icons/inputColorEmpty` | `Framework.Icons.InputColorEmpty` |
| `inputNumber` | `component-manager/icons/inputNumber` | `Framework.Icons.InputNumber` |
| `inputQrCode` | `component-manager/icons/inputQrCode` | `Framework.Icons.InputQrCode` |
| `inputSelectColumn` | `component-manager/icons/inputSelectColumn` | `Framework.Icons.InputSelectColumn` |
| `inputSelectOption` | `component-manager/icons/inputSelectOption` | `Framework.Icons.InputSelectOption` |
| `inputTitle` | `component-manager/icons/inputTitle` | `Framework.Icons.InputTitle` |
| `insideError` | `component-manager/icons/insideError` | `Framework.Icons.InsideError` |
| `languageArabic` | `component-manager/icons/languageArabic` | `Framework.Icons.LanguageArabic` |
| `languageChinese` | `component-manager/icons/languageChinese` | `Framework.Icons.LanguageChinese` |
| `languageEnglish` | `component-manager/icons/languageEnglish` | `Framework.Icons.LanguageEnglish` |
| `languageFrench` | `component-manager/icons/languageFrench` | `Framework.Icons.LanguageFrench` |
| `languagePersian` | `component-manager/icons/languagePersian` | `Framework.Icons.LanguagePersian` |
| `languageSpanish` | `component-manager/icons/languageSpanish` | `Framework.Icons.LanguageSpanish` |
| `loading` | `component-manager/icons/loading` | `Framework.Icons.Loading` |
| `loadingBarsHorizontal` | `component-manager/icons/loadingBarsHorizontal` | `Framework.Icons.LoadingBarsHorizontal` |
| `loadingBarsVertical` | `component-manager/icons/loadingBarsVertical` | `Framework.Icons.LoadingBarsVertical` |
| `loadingDotsHorizontal` | `component-manager/icons/loadingDotsHorizontal` | `Framework.Icons.LoadingDotsHorizontal` |
| `loadingDotsVertical` | `component-manager/icons/loadingDotsVertical` | `Framework.Icons.LoadingDotsVertical` |
| `loadingOrbit` | `component-manager/icons/loadingOrbit` | `Framework.Icons.LoadingOrbit` |
| `loadingPulse` | `component-manager/icons/loadingPulse` | `Framework.Icons.LoadingPulse` |
| `menuDownload` | `component-manager/icons/menuDownload` | `Framework.Icons.MenuDownload` |
| `menuFloat` | `component-manager/icons/menuFloat` | `Framework.Icons.MenuFloat` |
| `menuHamburger` | `component-manager/icons/menuHamburger` | `Framework.Icons.MenuHamburger` |
| `menuLanguage` | `component-manager/icons/menuLanguage` | `Framework.Icons.MenuLanguage` |
| `menuLogout` | `component-manager/icons/menuLogout` | `Framework.Icons.MenuLogout` |
| `menuNested` | `component-manager/icons/menuNested` | `Framework.Icons.MenuNested` |
| `menuSidebar` | `component-manager/icons/menuSidebar` | `Framework.Icons.MenuSidebar` |
| `menuUpload` | `component-manager/icons/menuUpload` | `Framework.Icons.MenuUpload` |
| `panelCategories` | `component-manager/icons/panelCategories` | `Framework.Icons.PanelCategories` |
| `panelCategory` | `component-manager/icons/panelCategory` | `Framework.Icons.PanelCategory` |
| `panelCategoryModuleGroup` | `component-manager/icons/panelCategoryModuleGroup` | `Framework.Icons.PanelCategoryModuleGroup` |
| `panelDatabaseCreate` | `component-manager/icons/panelDatabaseCreate` | `Framework.Icons.PanelDatabaseCreate` |
| `panelDatabaseModule` | `component-manager/icons/panelDatabaseModule` | `Framework.Icons.PanelDatabaseModule` |
| `panelDatabaseModuleGroup` | `component-manager/icons/panelDatabaseModuleGroup` | `Framework.Icons.PanelDatabaseModuleGroup` |
| `panelDebugLog` | `component-manager/icons/panelDebugLog` | `Framework.Icons.PanelDebugLog` |
| `panelDebugLogList` | `component-manager/icons/panelDebugLogList` | `Framework.Icons.PanelDebugLogList` |
| `panelDebugModuleGroup` | `component-manager/icons/panelDebugModuleGroup` | `Framework.Icons.PanelDebugModuleGroup` |
| `panelDocumentModuleGroup` | `component-manager/icons/panelDocumentModuleGroup` | `Framework.Icons.PanelDocumentModuleGroup` |
| `panelDocumentSiteUrlModule` | `component-manager/icons/panelDocumentSiteUrlModule` | `Framework.Icons.PanelDocumentSiteUrlModule` |
| `panelFileManager` | `component-manager/icons/panelFileManager` | `Framework.Icons.PanelFileManager` |
| `panelFileManagerModuleGroup` | `component-manager/icons/panelFileManagerModuleGroup` | `Framework.Icons.PanelFileManagerModuleGroup` |
| `panelFileUser` | `component-manager/icons/panelFileUser` | `Framework.Icons.PanelFileUser` |
| `panelHierarchies` | `component-manager/icons/panelHierarchies` | `Framework.Icons.PanelHierarchies` |
| `panelHierarchy` | `component-manager/icons/panelHierarchy` | `Framework.Icons.PanelHierarchy` |
| `panelHierarchyModuleGroup` | `component-manager/icons/panelHierarchyModuleGroup` | `Framework.Icons.PanelHierarchyModuleGroup` |
| `panelHierarchyModules` | `component-manager/icons/panelHierarchyModules` | `Framework.Icons.PanelHierarchyModules` |
| `panelHierarchyPassword` | `component-manager/icons/panelHierarchyPassword` | `Framework.Icons.PanelHierarchyPassword` |
| `panelHierarchyUser` | `component-manager/icons/panelHierarchyUser` | `Framework.Icons.PanelHierarchyUser` |
| `panelHome` | `component-manager/icons/panelHome` | `Framework.Icons.PanelHome` |
| `panelMusicModuleGroup` | `component-manager/icons/panelMusicModuleGroup` | `Framework.Icons.PanelMusicModuleGroup` |
| `panelMusicMusic` | `component-manager/icons/panelMusicMusic` | `Framework.Icons.PanelMusicMusic` |
| `panelMusicMusicPage` | `component-manager/icons/panelMusicMusicPage` | `Framework.Icons.PanelMusicMusicPage` |
| `panelMusicSinger` | `component-manager/icons/panelMusicSinger` | `Framework.Icons.PanelMusicSinger` |
| `panelMusicSingerPage` | `component-manager/icons/panelMusicSingerPage` | `Framework.Icons.PanelMusicSingerPage` |
| `panelProjectManagerLog` | `component-manager/icons/panelProjectManagerLog` | `Framework.Icons.PanelProjectManagerLog` |
| `panelProjectManagers` | `component-manager/icons/panelProjectManagers` | `Framework.Icons.PanelProjectManagers` |
| `panelProjectModule` | `component-manager/icons/panelProjectModule` | `Framework.Icons.PanelProjectModule` |
| `panelProjectModuleGroup` | `component-manager/icons/panelProjectModuleGroup` | `Framework.Icons.PanelProjectModuleGroup` |
| `panelProjectModules` | `component-manager/icons/panelProjectModules` | `Framework.Icons.PanelProjectModules` |
| `panelProjects` | `component-manager/icons/panelProjects` | `Framework.Icons.PanelProjects` |
| `panelProjectUser` | `component-manager/icons/panelProjectUser` | `Framework.Icons.PanelProjectUser` |
| `panelSeoGroup` | `component-manager/icons/panelSeoGroup` | `Framework.Icons.PanelSeoGroup` |
| `panelSeoSiteMapModule` | `component-manager/icons/panelSeoSiteMapModule` | `Framework.Icons.PanelSeoSiteMapModule` |
| `panelSeoSiteSeoModule` | `component-manager/icons/panelSeoSiteSeoModule` | `Framework.Icons.PanelSeoSiteSeoModule` |
| `panelSettingCustomForm` | `component-manager/icons/panelSettingCustomForm` | `Framework.Icons.PanelSettingCustomForm` |
| `panelSettingLanguage` | `component-manager/icons/panelSettingLanguage` | `Framework.Icons.PanelSettingLanguage` |
| `panelSettingLanguageKeys` | `component-manager/icons/panelSettingLanguageKeys` | `Framework.Icons.PanelSettingLanguageKeys` |
| `panelSettingLogin` | `component-manager/icons/panelSettingLogin` | `Framework.Icons.PanelSettingLogin` |
| `panelSettingLoginPriority` | `component-manager/icons/panelSettingLoginPriority` | `Framework.Icons.PanelSettingLoginPriority` |
| `panelSettingLoginRule` | `component-manager/icons/panelSettingLoginRule` | `Framework.Icons.PanelSettingLoginRule` |
| `panelSettingModuleGroup` | `component-manager/icons/panelSettingModuleGroup` | `Framework.Icons.PanelSettingModuleGroup` |
| `panelSettingModules` | `component-manager/icons/panelSettingModules` | `Framework.Icons.PanelSettingModules` |
| `panelSettingStructure` | `component-manager/icons/panelSettingStructure` | `Framework.Icons.PanelSettingStructure` |
| `panelSiteModuleGroup` | `component-manager/icons/panelSiteModuleGroup` | `Framework.Icons.PanelSiteModuleGroup` |
| `panelSiteRelease` | `component-manager/icons/panelSiteRelease` | `Framework.Icons.PanelSiteRelease` |
| `panelSitesModule` | `component-manager/icons/panelSitesModule` | `Framework.Icons.PanelSitesModule` |
| `panelSitesModuleGroup` | `component-manager/icons/panelSitesModuleGroup` | `Framework.Icons.PanelSitesModuleGroup` |
| `panelSiteUrl` | `component-manager/icons/panelSiteUrl` | `Framework.Icons.PanelSiteUrl` |
| `panelSiteUrlPattern` | `component-manager/icons/panelSiteUrlPattern` | `Framework.Icons.PanelSiteUrlPattern` |
| `panelTable` | `component-manager/icons/panelTable` | `Framework.Icons.PanelTable` |
| `panelTableColumn` | `component-manager/icons/panelTableColumn` | `Framework.Icons.PanelTableColumn` |
| `panelTableColumnRelation` | `component-manager/icons/panelTableColumnRelation` | `Framework.Icons.PanelTableColumnRelation` |
| `panelTableColumnValue` | `component-manager/icons/panelTableColumnValue` | `Framework.Icons.PanelTableColumnValue` |
| `panelTableDiagram` | `component-manager/icons/panelTableDiagram` | `Framework.Icons.PanelTableDiagram` |
| `panelUserLoginHistory` | `component-manager/icons/panelUserLoginHistory` | `Framework.Icons.PanelUserLoginHistory` |
| `panelUserLoginRemote` | `component-manager/icons/panelUserLoginRemote` | `Framework.Icons.PanelUserLoginRemote` |
| `panelUserLogins` | `component-manager/icons/panelUserLogins` | `Framework.Icons.PanelUserLogins` |
| `panelUserModuleGroup` | `component-manager/icons/panelUserModuleGroup` | `Framework.Icons.PanelUserModuleGroup` |
| `panelUserPost` | `component-manager/icons/panelUserPost` | `Framework.Icons.PanelUserPost` |
| `panelUserPosts` | `component-manager/icons/panelUserPosts` | `Framework.Icons.PanelUserPosts` |
| `panelUserPostUser` | `component-manager/icons/panelUserPostUser` | `Framework.Icons.PanelUserPostUser` |
| `panelUserRemote` | `component-manager/icons/panelUserRemote` | `Framework.Icons.PanelUserRemote` |
| `panelUsers` | `component-manager/icons/panelUsers` | `Framework.Icons.PanelUsers` |
| `panelUserStatus` | `component-manager/icons/panelUserStatus` | `Framework.Icons.PanelUserStatus` |
| `paymentAmount` | `component-manager/icons/paymentAmount` | `Framework.Icons.PaymentAmount` |
| `paymentCardNumber` | `component-manager/icons/paymentCardNumber` | `Framework.Icons.PaymentCardNumber` |
| `paymentCash` | `component-manager/icons/paymentCash` | `Framework.Icons.PaymentCash` |
| `paymentCashCurrency` | `component-manager/icons/paymentCashCurrency` | `Framework.Icons.PaymentCashCurrency` |
| `paymentCoinCurrency` | `component-manager/icons/paymentCoinCurrency` | `Framework.Icons.PaymentCoinCurrency` |
| `paymentDeposit` | `component-manager/icons/paymentDeposit` | `Framework.Icons.PaymentDeposit` |
| `paymentDerham` | `component-manager/icons/paymentDerham` | `Framework.Icons.PaymentDerham` |
| `paymentLeverage` | `component-manager/icons/paymentLeverage` | `Framework.Icons.PaymentLeverage` |
| `paymentLeverage2` | `component-manager/icons/paymentLeverage2` | `Framework.Icons.PaymentLeverage2` |
| `paymentRate` | `component-manager/icons/paymentRate` | `Framework.Icons.PaymentRate` |
| `paymentRial` | `component-manager/icons/paymentRial` | `Framework.Icons.PaymentRial` |
| `paymentTether` | `component-manager/icons/paymentTether` | `Framework.Icons.PaymentTether` |
| `paymentTransaction` | `component-manager/icons/paymentTransaction` | `Framework.Icons.PaymentTransaction` |
| `paymentWallet1` | `component-manager/icons/paymentWallet1` | `Framework.Icons.PaymentWallet1` |
| `paymentWallet2` | `component-manager/icons/paymentWallet2` | `Framework.Icons.PaymentWallet2` |
| `paymentWalletAdd` | `component-manager/icons/paymentWalletAdd` | `Framework.Icons.PaymentWalletAdd` |
| `paymentWithDrawal` | `component-manager/icons/paymentWithDrawal` | `Framework.Icons.PaymentWithDrawal` |
| `programmingLanguage` | `component-manager/icons/programmingLanguage` | `Framework.Icons.ProgrammingLanguage.Html`<br>`Framework.Icons.ProgrammingLanguage.Css`<br>`Framework.Icons.ProgrammingLanguage.JavaScript`<br>`Framework.Icons.ProgrammingLanguage.TypeScript`<br>`Framework.Icons.ProgrammingLanguage.Python`<br>`Framework.Icons.ProgrammingLanguage.Java`<br>`Framework.Icons.ProgrammingLanguage.CSharp`<br>`Framework.Icons.ProgrammingLanguage.Php`<br>`Framework.Icons.ProgrammingLanguage.Go`<br>`Framework.Icons.ProgrammingLanguage.Rust`<br>`Framework.Icons.ProgrammingLanguage.Cpp`<br>`Framework.Icons.ProgrammingLanguage.Ruby`<br>`Framework.Icons.MarkupHtml`<br>`Framework.Icons.ProgrammingCss`<br>`Framework.Icons.ProgrammingJavaScript`<br>`Framework.Icons.ProgrammingTypeScript`<br>`Framework.Icons.ProgrammingPython`<br>`Framework.Icons.ProgrammingJava`<br>`Framework.Icons.ProgrammingCSharp`<br>`Framework.Icons.ProgrammingPhp`<br>`Framework.Icons.ProgrammingGo`<br>`Framework.Icons.ProgrammingRust`<br>`Framework.Icons.ProgrammingCpp`<br>`Framework.Icons.ProgrammingRuby` |
| `separatorHorizontal` | `component-manager/icons/separatorHorizontal` | `Framework.Icons.SeparatorHorizontal` |
| `separatorVertical` | `component-manager/icons/separatorVertical` | `Framework.Icons.SeparatorVertical` |
| `shapeCircle` | `component-manager/icons/shapeCircle` | `Framework.Icons.ShapeCircle` |
| `shapePlay` | `component-manager/icons/shapePlay` | `Framework.Icons.ShapePlay` |
| `site` | `component-manager/icons/site` | `Framework.Icons.Site` |
| `statusChecked` | `component-manager/icons/statusChecked` | `Framework.Icons.StatusChecked` |
| `statusDebug` | `component-manager/icons/statusDebug` | `Framework.Icons.StatusDebug` |
| `statusError` | `component-manager/icons/statusError` | `Framework.Icons.StatusError` |
| `statusIsFalse` | `component-manager/icons/statusIsFalse` | `Framework.Icons.StatusIsFalse` |
| `statusIsTrue` | `component-manager/icons/statusIsTrue` | `Framework.Icons.StatusIsTrue` |
| `statusLockedClose` | `component-manager/icons/statusLockedClose` | `Framework.Icons.StatusLockedClose` |
| `statusLockedOpen` | `component-manager/icons/statusLockedOpen` | `Framework.Icons.StatusLockedOpen` |
| `statusMoon` | `component-manager/icons/statusMoon` | `Framework.Icons.StatusMoon` |
| `statusPin2Open` | `component-manager/icons/statusPin2Open` | `Framework.Icons.StatusPin2Open` |
| `statusPinClose` | `component-manager/icons/statusPinClose` | `Framework.Icons.StatusPinClose` |
| `statusPinOpen` | `component-manager/icons/statusPinOpen` | `Framework.Icons.StatusPinOpen` |
| `statusSun` | `component-manager/icons/statusSun` | `Framework.Icons.StatusSun` |
| `statusTheme` | `component-manager/icons/statusTheme` | `Framework.Icons.StatusTheme` |
| `statusUnchecked` | `component-manager/icons/statusUnchecked` | `Framework.Icons.StatusUnchecked` |
| `statusUnVisit` | `component-manager/icons/statusUnVisit` | `Framework.Icons.StatusUnVisit` |
| `statusVisit` | `component-manager/icons/statusVisit` | `Framework.Icons.StatusVisit` |
| `symbolExclumationSquare` | `component-manager/icons/symbolExclumationSquare` | `Framework.Icons.SymbolExclumationSquare` |
| `symbolExclumationWarning` | `component-manager/icons/symbolExclumationWarning` | `Framework.Icons.SymbolExclumationWarning` |
| `treeNodeCollapse` | `component-manager/icons/treeNodeCollapse` | `Framework.Icons.TreeNodeCollapse` |
| `treeNodeExpand` | `component-manager/icons/treeNodeExpand` | `Framework.Icons.TreeNodeExpand` |
| `userAccount` | `component-manager/icons/userAccount` | `Framework.Icons.UserAccount` |
| `userAccountAdd` | `component-manager/icons/userAccountAdd` | `Framework.Icons.UserAccountAdd` |
| `userAccountGroupAdd` | `component-manager/icons/userAccountGroupAdd` | `Framework.Icons.UserAccountGroupAdd` |
| `userAccountReference` | `component-manager/icons/userAccountReference` | `Framework.Icons.UserAccountReference` |
| `userAccountReffrence` | `component-manager/icons/userAccountReffrence` | `Framework.Icons.UserAccountReffrence` |
| `userChangePassword` | `component-manager/icons/userChangePassword` | `Framework.Icons.UserChangePassword` |
| `userEmail1` | `component-manager/icons/userEmail1` | `Framework.Icons.UserEmail1` |
| `userEmail2` | `component-manager/icons/userEmail2` | `Framework.Icons.UserEmail2` |
| `userPassword` | `component-manager/icons/userPassword` | `Framework.Icons.UserPassword` |
| `userPhone` | `component-manager/icons/userPhone` | `Framework.Icons.UserPhone` |
| `webCode100` | `component-manager/icons/webCode100` | `Framework.Icons.WebCode100` |
| `webCode101` | `component-manager/icons/webCode101` | `Framework.Icons.WebCode101` |
| `webCode200` | `component-manager/icons/webCode200` | `Framework.Icons.WebCode200` |
| `webCode201` | `component-manager/icons/webCode201` | `Framework.Icons.WebCode201` |
| `webCode204` | `component-manager/icons/webCode204` | `Framework.Icons.WebCode204` |
| `webCode301` | `component-manager/icons/webCode301` | `Framework.Icons.WebCode301` |
| `webCode304` | `component-manager/icons/webCode304` | `Framework.Icons.WebCode304` |
| `webCode400` | `component-manager/icons/webCode400` | `Framework.Icons.WebCode400` |
| `webCode401` | `component-manager/icons/webCode401` | `Framework.Icons.WebCode401` |
| `webCode403` | `component-manager/icons/webCode403` | `Framework.Icons.WebCode403` |
| `webCode404` | `component-manager/icons/webCode404` | `Framework.Icons.WebCode404` |
| `webCode405` | `component-manager/icons/webCode405` | `Framework.Icons.WebCode405` |
| `webCode408` | `component-manager/icons/webCode408` | `Framework.Icons.WebCode408` |
| `webCode410` | `component-manager/icons/webCode410` | `Framework.Icons.WebCode410` |
| `webCode429` | `component-manager/icons/webCode429` | `Framework.Icons.WebCode429` |
| `webCode500` | `component-manager/icons/webCode500` | `Framework.Icons.WebCode500` |
| `webCode502` | `component-manager/icons/webCode502` | `Framework.Icons.WebCode502` |
| `webCode503` | `component-manager/icons/webCode503` | `Framework.Icons.WebCode503` |
| `webCode504` | `component-manager/icons/webCode504` | `Framework.Icons.WebCode504` |
