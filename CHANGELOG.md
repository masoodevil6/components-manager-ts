# Changelog

## Unreleased

## 0.0.41 — 2026-12-12

- Added TitleBar with responsive RTL/LTR geometry, SelectionCard with accessible action callbacks and stable decorative layouts, and MessagePosition with timed dismissal and animated cleanup.
- Added Workflow step types with per-type programs, grouped/searchable palettes, response fields, service result models, and conditional routes. Replaced `prop_program` with each step type's `programs`; consumers using the previous API must migrate to `prop_stepTypes`.
- Added table pagination and configurable selection behavior, and refreshed the consumer catalog, API reference, MCP discovery metadata, and version-matched source snapshots.
- Aligned utility declaration bundling with the other entry points so Workflow palette CSS does not interrupt package builds.
- Restored documented Input corners for both directions, removed disposed InputSize DOM, and restored the internal JSON input runtime entry.
- Excluded hidden schema-upload controls from form performance counts and reduced icon-gallery construction work by rendering static preview cards directly.

- Preserved table row DOM, input focus, and text selection when changing the selected cell; grouped row/column selection updates before `SELECT_COL`.
- Released replaced table-body computations and used snapshot translation reads for fixed inline icon titles without creating subscriptions.
- Kept InputPrice calculator structure when only the amount or color changes, with independent cleanup for replaced calculation definitions.
- Reused Text nodes for direct reactive string/number updates and deferred interaction-state Observable allocation until first access.
- Added synchronous, opt-in `Framework.Observable.App.batch()` with documented nested batches, derived reads, callback ordering, errors, async boundaries, and disposal.
- Documented measured rendering results and limitations, and refreshed consumer guides and the version-matched MCP documentation/source snapshot. Interaction-state resource counts decreased; initial construction speed has not improved in the recorded benchmark.
- Compacted icon bundle whitespace to restore the existing gzip budget without raising its thresholds.

## 0.0.39 — 2026-12-08

- Added `prop_marginAfterHoverRow` to `componentTableResponsible` (default `false`) to opt into reserving last-cell space for row options on row hover; `componentTableEdit` enables it for its internal responsible table.
- Added independent `prop_hasBtnAdd` and `prop_hasOptionDelete` visibility props to `componentTableEdit`, both defaulting to `true`.
- Added a Start-stage `keys` tab to Workflow with warning/error/success collapses, editable numeric code and message tables, required validation, and schema import/export persistence.

## 0.0.38 — 2026-12-07

- Added InputIcon with searchable icon selection, appearance tabs, size and primary/secondary colors, draft confirmation/cancellation, and keyboard support.
- Added custom menu selectors through `prop_menuSelector` and a localized `input_icon_custom_selector` example that opens the picker with ComponentButton.
- Documented native and framework button selectors, ownership and disposal, and refreshed the generated consumer API reference and version-matched MCP discovery, guides, and source snapshots.

## 0.0.37 — 2026-12-07

- Added reactive `prop_showBtnSubmit` to Form and CustomForm so parents can hide the built-in submit button and submit through `fn_submit()` while retaining validation.
- Added Workflow public title/name settings and runtime configuration management with confirmation/deletion callbacks and configuration selection in the render window. Runtime configurations stay separate from the graph schema.
- Validated both Start-stage field tables before saving and preserved input-component settings, defaults, and localized validation feedback.
- Refreshed consumer API documentation, component source links, and the version-matched MCP documentation and source snapshot for this release.

- Rendered saved Start-stage Forms rows inside the Workflow render window using a lazy RUN CustomForm, preserving field settings and selection options, isolating entered values from the workflow schema, and cleaning up replaced or disposed forms.

- Added a `render` ComponentButton to the default Workflow bottom sidebar, opening a reusable ComponentWindow that is disposed with the workflow.

- Added a `render` ComponentButton to the custom-form EDIT bottom toolbar, opening a reusable ComponentWindow and cleaning it up when the editor rebuilds or is disposed.

## 0.0.36 — 2026-12-07

- Added a generated consumer API reference covering every published component, category path, prop type/default, callback, event, example, and icon, with guide coverage and freshness checks in the release verification pipeline.
- Expanded MCP consumer-document search to full guide text so APIs and features documented beyond titles and summaries can be discovered.
- Refreshed consumer entry points and MCP usage documentation, documented missing QR reader placeholders and editable-table options, and added packed MCP checks for full-text discovery and versioned source integrity.

- Moved custom-form steppers inside the internal ComponentForm frame through the `prop_formBefore` content slot, keeping draft controls and draft validation markers separate from native form submission.
- Rendered custom-form step content and navigation inside the active ComponentStepper body, preserving the stepper instance across transitions and keeping error bodies visible for correction.
- Added RUN-only `prop_customFormStepper` to custom forms, with per-step render contexts, isolated JSON drafts, async validation/finalization, cancellation, cleanup, and final-value-only submission through the existing form validation gate. Added a two-step example and consumer API documentation.
- Shared the custom-form validation contract with editable table columns, including typed rules, custom messages, accessible live feedback, JSON schema checks, and form submission blocking for invalid cells; documented legacy settings and custom editor validation types.
- Added JSON-serializable per-field validation to `componentCustomForm`, including required messages, text/email/numeric/date rules, acceptance, collection counts, and file size/type checks through the existing validator engine and form submission gate.
- Added a Persian/English field-validation editor to each custom-form group, preserved rules across layout changes and JSON import/export, and documented configuration, compatibility, and runtime behavior for consumers.
- Kept custom-form hidden submission values reactive and initialized their hidden type before binding values, so edited table rows and other composite values serialize consistently.

## 0.0.35 — 2026-12-05

- Added QR code generation, camera scanning, image-upload scanning, and a combined camera/file/manual reader under **Content Components → QR Code**, with Persian/English translations, consumer guides, and scan callbacks.
- Composed `componentQrCodeReader` with `componentTabs` and `componentUploadQrCodeReader` with `componentInputFile`, including child cleanup and single-image selection.
- Added `componentInputColorSimple` under **Fetch Components → Inputs → V1** with a localized 16-color palette, optional selection confirmation, keyboard navigation, clearing, and form validation.
- Added `componentProgressStepper` under **Fetch Components → Steppers** for sequential request steps, retries, conditional progression, shared parameters, horizontal or vertical status display, and step/completion callbacks.
- Fixed `componentInputColor` to return a reactive section around its conditional selector content.
- Aligned the `before`/`after` chevrons in `componentBreadcrumb` and `componentBreadcrumbShadow`, kept Shadow separator edges parallel, and synchronized arrow fills with custom navigation and root backgrounds.
- Added regression coverage for QR reader composition and breadcrumb alignment across component sizes and RTL/LTR directions.
- Updated lazy discovery checks for 89 registered components and 132 category paths, and refreshed BreadcrumbWithArrow tests to account for connector highlight layers.
- Kept bundled QR libraries as build-time dependencies so the published package remains free of external runtime dependencies; completed version-matched MCP links for the simple color input guide.

## 0.0.34 — 2026-12-05

- Added `componentStepper` under **Fetch Components → Steppers**: a vertical step indicator recreating the legacy `ComponentStepper` behavior with active, completed, pending, and error states, optional per-step `condition(params)`, step bodies, warning/error messages, and `CHANGE`/`CLICK` methods.
- Exposed helper methods `goTo`, `next`, `previous`, `reset`, `setParam`, and `getStepStatus`, plus configurable size, colors, clickable headers, and body visibility.
- Registered the new `steppers` category group in the fetch `Definition`, `RegistryLoader`, and lazy registry (83 components, 125 category paths), and added Persian/English translations.
- Added the component creation plan and consumer guide, and updated the consumer docs manifest (254 documents).
- Corrected the stale lazy-manifest component count (82 → 83) and the fetch v1 registry test count (19 → 21) to match the existing registry.

## 0.0.33 — 2026-12-04

- Added 32 module-page icons under **Module Icons → Groups**, covering database tables and columns, users and login history, settings, debug logs, projects, hierarchies, categories, files, music, and site URLs, with consumer export names and lazy icon paths.
- Fixed `componentInputListSelector` icon centering and kept the selected-list border at the standard height using `borderWidth + padding + height + padding + borderWidth` tokens.
- Reworked `componentInputCheckBox` tick rendering to synchronous SVG so the check mark appears immediately; border color falls back to the primary theme color and explicit directional corner radii are respected.
- Improved `componentInputDate` checkbox corners per direction, blocked menu opening while the date filter is disabled, and restored the selected day after re-enabling.
- `componentPositionMenu` now ignores clicks marked `data-float-menu-trigger-ignore`, so nested controls can prevent the menu from opening.
- `componentTable` and `componentTableResponsible` header column selectors now size from `prop_size` tokens and paint the background on the selector input so the rounded `ComponentBorder` corners remain visible.
- Updated consumer guides, MCP consumer documentation, and tests for these changes.

## 0.0.32 — 2026-12-03

- Added `componentPageNumber` under **Content Components → Page Init**: a pagination strip with previous/next arrows, a configurable visible range (`prop_pageGap`), selected/unselected colors, RTL-aware arrow direction, and a `CHANGE_PAGE` method carrying the new `PAGE` value.
- Added `componentPageData` under **Content Components → Page Init**: a localized “from X to Y of Z” summary with `prop_langSelected`, `prop_langs`, and reactive data props.
- Added the `pageInit` category group and registered both components in `ComponentManager`, `UiCategory.UI.Contents.PageInit`, and the lazy registry (82 components).
- Added Persian/English translations, consumer guides, MCP consumer-document entries, and tests for pagination rendering, navigation, RTL, and reactive updates.

## 0.0.31 — 2026-12-03

- Fixed `[CoreEvent] A workflow cannot be attached across event runtime boundaries` when a component child is created after an async runtime import (for example `componentInputAcl` labels and menus, or checkbox icons).
- `conditionWhen` branches now run inside the composition context that created them, so reactive children are built in their owner's event runtime.
- `CoreEvent.SubEvent` now moves a step subtree created without an active runtime, including its emit handlers, into the runtime of the component that attaches it.
- `componentInputAcl` keeps its owner composition while it builds the menu body after the menu runtime resolves.

## 0.0.30 — 2026-12-03

- Added standardized `لینک‌های مرتبط` sections to component consumer guides, including version-matched MCP document, discovery, and source snapshot URIs.
- Added migration and validation commands for keeping component documentation links synchronized with the published MCP source manifest.
- Expanded MCP and publishing documentation for consumer documentation resources and versioned source snapshots.

## 0.0.28 — 2026-12-02

- Added `InputDateValuePreset` and `prop_initialValuePreset` for current calendar year, season, month, week boundaries, and today. Presets resolve once to the existing Unix timestamp value contract, with Gregorian weeks starting Sunday and Solar weeks starting Saturday.
- Documented date presets for standalone `componentInputDate` and `componentCustomForm` DATE fields.

## 0.0.27 — 2026-12-02

- Added `ACL` and `DATE` field types to `componentCustomForm` in edit and run modes, including initial values, change events, and native form submission.
- Added a custom label override to `componentInputDate` so custom-form date fields use their schema label while standalone date inputs keep the translated default.

## 0.0.26 — 2026-12-01

- Added controlled startup to `componentWidget` with `prop_start` and the `fn_start()` helper, while keeping automatic startup enabled by default.
- Added a `HELPER METHODS` section to the consumer component template and documented component helper methods in the component guides.

## 0.0.24 — 2026-11-29

- Added scroll ownership for custom ComponentMenuMore submenus: custom content manages its own scrolling by default, while scrollMode: "menu" retains menu-panel scrolling.
- Added a ComponentButtonRound RecyclerView example.

## 0.0.23 — 2026-11-29

- Added configurable normal and hover colors for `ComponentButtonRound` title text and circular border.
- Centered the circular border above its title.

## 0.0.22 — 2026-11-28

- Added 33 SVG icons for Diagram Relations module groups and modules under `Module Icons`, with consumer-facing export names and documentation.

## 0.0.21 — 2026-11-28

- Fixed `ComponentPage` sidebar placement so RTL pages show it on the right and LTR pages show it on the left.
- Added the `Language Icons` category with Persian, English, Arabic, Spanish, French, and Chinese language codes drawn as SVG paths.

## 0.0.20 — 2026-11-28

- Fixed lazy `ComponentPageHeader` options menus to use the page header's CoreEvent runtime, including custom submenus.
- Separated menu module-load errors from menu-render errors for clearer diagnostics.

## 0.0.19 — 2026-11-28

- Fixed lazy custom submenu rendering so `ComponentMenuMore` keeps submenu components in the owning CoreEvent runtime.
- Separated submenu module-load errors from submenu-render errors for clearer diagnostics.

## 0.0.18 — 2026-11-27

- Added the `MenuLanguage` icon to `Menu Icons`, with consumer documentation and lazy package metadata.

## 0.0.17 — 2026-11-27

- Added the `Menu Icons` category with `MenuHamburger`, `MenuSidebar`, `MenuFloat`, and `MenuNested` icons.
- Added consumer documentation and lazy package entries for the menu icons.

## 0.0.16 — 2026-11-27

- Added fixed-size custom submenus to componentMenuMore, rendered through a callback with a close handler.

## 0.0.15 — 2026-11-26

- Made successful `componentWidget` response messages opt-in with `prop_showSuccessMessages`, keeping them separate from error-page display.

## 0.0.14 — 2026-11-26

- Added custom HTTP headers to `UtilTools.Fetch.Request` and forwarded them through `componentWidget`, `componentForm`, and `componentCustomForm`.
- Added `componentWidget.prop_showSuccessMessages` so success notices are opt-in and stay independent from error-page display.
- Expanded consumer documentation with request-header usage and completed missing component prop references.

## 0.0.13 — 2026-11-26

- Added `RENDER_RESPONSE` to `componentWidget` so consumers can turn HTTP or controller JSON responses into rendered widget content.
- Documented the JSON response rendering flow and consumer example.

## 0.0.12 — 2026-11-25

- Formatted consumer error messages with the title, code, description, and Markdown troubleshooting reference.
- Removed the reserved error-prefix range; consumer error families may use any three-digit prefix.

## 0.0.11 — 2026-11-25

- Added `app.errors.createCustom()` so consumers can throw unregistered errors through the standard logging and page-display pipeline with a custom message, troubleshooting reference, context, and cause.
- Documented registered and ad hoc consumer error handling.

## 0.0.10 — 2026-11-24

- Expanded the consumer style guide with the published CSS token catalog, default values, font behavior, library selectors, and the separate Bootstrap stylesheet.

## 0.0.9 — 2026-11-22

- Expanded the consumer Config guide with setting defaults, shared and app-scoped state, locale and direction behavior, font application, subscriptions, and lifecycle details.
- Updated the consumer documentation index and MCP documentation discovery for the Config guide.

## 0.0.8 — 2026-11-21

- Added a consumer guide for using `ReactiveElement` and `Observable` through the public eager Framework entry.
- Included the reactivity guide in the consumer documentation index bundled with the MCP server.

## 0.0.7 — 2026-11-21

- Added consumer-ready `ComponentButtonRound` and `ComponentTitleMagnific`, plus the `Site` module icon.
- Improved `ComponentTitleMagnific` vertical spacing so its title and icon stay comfortably inside the SVG design; documented the `prop_paddingHeight` behavior for consumers.
- Updated component and icon registries, lazy exports, and consumer discovery metadata for the new entries.

## 0.0.6 — 2026-11-21

- Fixed `ComponentMessages` creating per-message CoreEvent scopes outside the owning consumer runtime when async widget or fetch updates arrive.

## 0.0.5 — 2026-11-21

- Fixed ComponentButton creating its asynchronously loaded icon workflow in the default event runtime instead of the owning consumer runtime.

## 0.0.4 — 2026-11-21

- Fixed ComponentWidget lazy feedback components being created outside their owning CoreEvent runtime after asynchronous loading.

## 0.0.3 — 2026-11-18

- Added the read-only `component-manager-mcp` stdio server to the package, with consumer guide resources and component/icon discovery tools.

## 0.0.2 — 2026-11-18

- Expanded the consumer API with shared configuration, language registration, workflow events, controller and page registries, and application lifecycle management.
- Added the public `component-manager/util` entry with generated TypeScript declarations.
- Added machine-readable MCP discovery for consumer documentation and strengthened packed-consumer checks.

## 0.0.1 — 2026-11-08

- First consumer-ready ESM package version.
- Public root, consumer, icon, lazy-loading, and stylesheet exports.
- Added a packed-consumer smoke check for the package tarball and its public exports.
