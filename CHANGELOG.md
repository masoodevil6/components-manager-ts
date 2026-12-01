# Changelog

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
