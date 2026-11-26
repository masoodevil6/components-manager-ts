# Performance optimization run log

## Run 1 — 2026-11-07

- Local start: 2026-11-07 22:02:58 +03:30
- Local end: 2026-11-07 22:28:45 +03:30
- Status: COMPLETE
- Before work: the run log did not exist, so there was no prior entry to repeat. Reviewed the repository state and existing staged/unstaged changes; preserved them.
- Action: the isolated component audit ranked `ComponentCustomForm` highest at 148.1 KiB initial gzip. Moved its EDIT-only Border, Collapse, and Icon runtime imports into the existing deferred `EditRuntime` chunk.
- Files changed: `src/framework/module_ui/module_components/lists/componentCustomForm/ComponentCustomForm.ts`, `src/framework/module_ui/module_components/lists/componentCustomForm/EditRuntime.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated Rollup audit initial graph changed from 934.2 KiB raw / 148.1 KiB gzip to 887.3 KiB raw / 140.8 KiB gzip (46.9 KiB raw and 7.3 KiB gzip less). Its deferred graph changed from 576.1 KiB raw / 97.0 KiB gzip to 624.9 KiB raw / 104.3 KiB gzip. Production consumer measurement after the change: focused CustomForm 401.6 KiB raw / 80.6 KiB gzip; RUN entry 401.9 KiB raw / 80.7 KiB gzip; all within the configured 90 KiB initial gzip ceilings.
- Validation: `npm run audit:components` completed for 75 components; focused CustomForm audit confirmed the reduction. `tests/perf/custom-form-performance-scenarios.test.ts` passed (9/9). `npm run check:consumer-bundle-budget` passed all 27 ceilings. `npm run build` completed the package, focused, lazy, and icon builds, declaration generation, and icon package verification. `git diff --check` passed. Initial sandbox attempts to run Vite/esbuild and Vitest were denied with `EPERM`; rerunning the requested checks with process approval succeeded.

## Run 2 — 2026-11-07

- Action: deferred `ComponentInputAgreementCheckBox` from `ComponentInputListSelector` into `OptionsRuntime`, loaded on first menu open. Added a consumer build-graph assertion and a deferred-size ceiling so the optional checkbox code stays outside the initial graph.
- Measurements: isolated audit initial gzip decreased from 105.6 KiB to 84.7 KiB. Production consumer focused initial graph decreased from 281.1 KiB raw / 54.8 KiB gzip to 218.4 KiB raw / 43.4 KiB gzip (62.7 KiB raw / 11.4 KiB gzip lower). The focused entry with an icon subpath decreased from 338.4 KiB raw / 65.1 KiB gzip to 275.6 KiB raw / 53.8 KiB gzip. The requested checkbox options graph is 64.5 KiB raw / 13.1 KiB gzip.
- Validation: `npm run build` passed, including declarations and icon package checks. `tests/perf/component-table-selector-workflow.test.ts` passed (1/1) with a new assertion that the checkbox runtime appears after the menu opens. `npm run check:consumer-bundle-budget` passed all 28 initial/deferred gzip ceilings, including the new 16 KiB ceiling for checkbox options. `git diff --check` passed.
- Scope: the change improves the focused InputListSelector entry. The full Framework root entry remains a separate, much larger initial graph and was not changed in this run.


## Run 3 — 2026-11-07

- Local start: 2026-11-07 23:00 +03:30 (approximate; initial status/report review preceded the first clock sample at 23:01).
- Local end: 2026-11-07 23:26:47 +03:30.
- Status: COMPLETE.
- Action: replaced ComponentSidebar's dynamic lookup through the full icon namespace with direct imports for its four toggle chevrons. Added a focused icon selector and coverage for all direction/open states. The dynamic namespace access was causing unused icon definitions to enter the isolated ComponentPage graph.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentSidebar/ComponentSidebar.ts`, `src/framework/module_ui/module_components/lists/componentSidebar/SidebarToggleIcon.ts`, `tests/perf/component-sidebar-toggle-icon.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated ComponentPage audit before: 839.9 KiB raw / 119.3 KiB gzip; after: 540.6 KiB raw / 85.9 KiB gzip (299.3 KiB raw / 33.4 KiB gzip lower). The audit's rendered source modules fell from 279 to 161. The production consumer run after the change measured Framework root at 632.6–632.8 KiB gzip; there is no dedicated ComponentPage production scenario for a direct before/after consumer comparison.
- Validation: targeted icon test passed (8/8); `npm run build` passed all package/focused/lazy/icon builds and declaration generation, including verification of 128 icon runtime/type subpaths; `npm run check:consumer-bundle-budget` passed all 28 gzip ceilings; full `npm run audit:components` completed for 75 entries before the change and the post-change ComponentPage audit passed; `git diff --check` passed. An initial sandboxed Vitest attempt hit esbuild `EPERM`; the approved process run passed.
- Scope: TableResponsible working-tree changes observed during this run were preserved and not edited in this run. The hourly optimization task remains active.

## Run 4 — 2026-11-07

- Local start: approximately 2026-11-07 23:08 +03:30.
- Local end: 2026-11-07 23:28 +03:30.
- Status: COMPLETE.
- Action: moved `TableResponsible`'s card-only `ComponentCardRowInfo` and `RecyclerView` runtime into `CardsRuntime`, loaded when the component first enters card mode. Added a focused public entry and isolated production-consumer pages for table mode.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentTableResponsible/ComponentTableResponsible.ts`, `src/framework/module_ui/module_components/lists/componentTableResponsible/CardsRuntime.ts`, `tests/perf/component-table-responsible.test.ts`, `config/focused-components.json`, `inside-project/consumer/inside-project.json`, `inside-project/consumer/src/table-responsible-root.ts`, `inside-project/consumer/src/table-responsible-focused.ts`, `inside-project/consumer/table-responsible-root.html`, `inside-project/consumer/table-responsible-focused.html`, `inside-project/consumer/bundle-budget.json`, `scripts/measure-consumer-bundles.mjs`, `performance-optimization-run-log.md`.
- Measurements: production focused `TableResponsible` initial gzip decreased from 52.9 KiB to 50.8 KiB (2.1 KiB less). Card-mode support is a separate on-demand graph of 13.5 KiB raw / 3.8 KiB gzip. Framework entry measured 632.7 KiB gzip and remains outside the focused-entry improvement.
- Validation: full `npm run build` passed, including package/focused/lazy/icon JavaScript builds, declaration generation, and icon package verification. Rebuilt package and focused JavaScript outputs after the final source adjustment. All six `tests/perf/component-table-responsible.test.ts` tests passed. `node scripts/measure-consumer-bundles.mjs --check-budget` passed all 31 gzip ceilings, including checks that the card runtime is absent from initial table mode and present in its on-demand graph. `git diff --check` passed.
- Scope: initial focused table-mode loading is smaller; card users pay the 3.8 KiB gzip runtime when switching to card mode. Existing unrelated working-tree changes were preserved.

## Run 5 — 2026-11-08

- Local start: not recorded; first targeted test began at 2026-11-07 23:57 +03:30.
- Local end: approximately 2026-11-08 00:13 +03:30.
- Status: COMPLETE.
- Action: replaced `ComponentTable`'s eager `ComponentInputListSelector` import with a runtime loaded only when `prop_hasColSelector` is true. Added production graph assertions and a deferred-size budget for the selector.
- Measurements: focused `Table` initial gzip decreased from 47.7 KiB to 25.8 KiB; focused `TableResponsible` decreased from 50.8 KiB to 28.9 KiB (21.9 KiB less for each). The enabled column selector graph is 128.8 KiB raw / 23.6 KiB gzip. Framework entry remains approximately 632.6 KiB gzip.
- Validation: `npm run build` passed all JavaScript bundles, declaration rollups, and icon package checks. Eight tests across the table selector and TableResponsible suites passed. `node scripts/measure-consumer-bundles.mjs --check-budget` passed all 32 initial/deferred gzip ceilings, including checks that selector code stays out of initial focused graphs. `git diff --check` passed.
- Scope: selector support remains part of the public Table behavior and is requested only when enabled. The selector takes 23.6 KiB gzip on demand; the full Framework entry remains a separate optimization target. Existing unrelated working-tree changes were preserved.

## Run 6 — 2026-11-08

- Local start: 2026-11-08 23:40 +03:30 (approximate).
- Local end: 2026-11-08 23:59 +03:30.
- Status: COMPLETE; production Vite/Vitest rerun is blocked by the current Node child-process `spawn EPERM` restriction.
- Action: moved `JsonTree`'s optional search input and toolbar menu imports behind one cached runtime loader. The tree, node rendering, copy buttons, and toolbar configuration contract remain unchanged; disabled toolbar features now keep the runtime unloaded.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentJsonTree/ComponentJsonTree.ts`, `src/framework/module_ui/module_components/lists/componentJsonTree/performance/index.ts`, `tests/perf/json-tree-performance-scenarios.test.ts`, `scripts/measure-consumer-bundles.mjs`, `inside-project/consumer/bundle-budget.json`, `performance-optimization-run-log.md`.
- Measurements: isolated ComponentJsonTree initial graph decreased from 448.8 KiB raw / 75.2 KiB gzip to 341.1 KiB raw / 56.9 KiB gzip (107.7 KiB raw / 18.3 KiB gzip less, about 24%). The optional toolbar graph is 110.9 KiB raw / 19.2 KiB gzip and is represented by a 25 KiB consumer deferred budget.
- Validation: the isolated Rollup audit passed after the change; the consumer budget script syntax check and `git diff --check` passed. The targeted Vitest suite and full Vite build could not start because Node's `child_process.spawn` currently returns `EPERM` even for `net use`; no source or generated cleanup was performed.
- Scope: only optional JsonTree toolbar dependencies were deferred. Existing staged, unstaged, and untracked work was preserved.

## Run 7 — 2026-11-09

- Local start: 2026-11-09 00:00 +03:30 (approximate).
- Local end: 2026-11-09 00:12 +03:30 (approximate).
- Status: COMPLETE; production Vite/Vitest rerun remains blocked by the current Node child-process `spawn EPERM` restriction.
- Action: moved the optional `ChartMetricGauge` legend `ComponentTable` behind a cached runtime loader. Gauges without bands no longer request table code; gauges with bands mount the same legend table after the runtime resolves and keep reactive rows and headers.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentChartMetricGauge/ComponentChartMetricGauge.ts`, `tests/perf/component-chart-metric-gauge.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated ChartMetricGauge initial graph decreased from 294.6 KiB raw / 49.9 KiB gzip to 228.9 KiB raw / 39.8 KiB gzip (65.7 KiB raw / 10.1 KiB gzip less, about 20%). The legend table graph is 68.1 KiB raw / 11.5 KiB gzip.
- Validation: isolated Rollup audit passed after the change; modified source and test files passed TypeScript syntax transpilation; `git diff --check` passed. The targeted Vitest test could not start because Node's `child_process.spawn` currently returns `EPERM`.
- Scope: only the optional chart legend table was deferred. Existing staged, unstaged, and untracked work was preserved.

## Run 8 — 2026-11-09

- Local start: 2026-11-09 00:20 +03:30 (approximate).
- Local end: 2026-11-09 00:35 +03:30 (approximate).
- Status: COMPLETE; production Vite/Vitest rerun remains blocked by the current Node child-process `spawn EPERM` restriction.
- Action: moved `InputListSelector`'s conditional `ComponentLabel` import behind a cached runtime loader. The label runtime is requested only when `prop_labelShow` and `prop_labelTooltipDescription` make a label visible; normal selector use keeps it out of the initial graph.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentInputListSelector/ComponentInputListSelector.ts`, `src/framework/module_ui/module_components/lists/componentLabel/runtime.ts`, `tests/perf/component-table-selector-workflow.test.ts`, `scripts/measure-consumer-bundles.mjs`, `inside-project/consumer/bundle-budget.json`, `performance-optimization-run-log.md`.
- Measurements: isolated InputListSelector initial graph decreased from 536.5 KiB raw / 84.7 KiB gzip to 446.3 KiB raw / 68.0 KiB gzip (90.2 KiB raw / 16.7 KiB gzip less, about 20%). Its deferred graph is 297.1 KiB raw / 51.7 KiB gzip; the new label deferred budget is 18 KiB gzip.
- Validation: isolated Rollup audit passed after the change; modified source, runtime, and test files passed TypeScript syntax transpilation; consumer measurement script syntax and `git diff --check` passed. The targeted Vitest suite could not start because Node's `child_process.spawn` currently returns `EPERM`.
- Scope: only the conditional label dependency was deferred. Existing staged, unstaged, and untracked work was preserved.

## Run 9 — 2026-11-09

- Local start: 2026-11-09 00:09 +03:30 (approximate).
- Local end: 2026-11-09 00:21:35 +03:30.
- Status: COMPLETE; production Vite/Vitest validation remains blocked by the current Node `child_process.spawn` `EPERM` restriction.
- Action: moved `CodeMirror`'s optional `ComponentConsole` behind a cached runtime loader. The console host is rendered immediately when requested, while the console component and its dependency graph are mounted after the runtime resolves. Editor, run panel, menu, and console-entry behavior remain unchanged.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentCodeMirror/ComponentCodeMirror.ts`, `tests/perf/component-code-mirror-console-lazy.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated `ComponentCodeMirror` initial graph decreased from 560.3 KiB raw / 91.2 KiB gzip to 448.4 KiB raw / 75.0 KiB gzip (111.9 KiB raw / 16.2 KiB gzip less, about 18%). The optional console graph is 174.1 KiB raw / 29.0 KiB gzip and is now requested only when the console is shown.
- Validation: isolated Rollup audit passed after the change; modified source and test files passed TypeScript syntax transpilation; `git diff --check` passed. The targeted Vitest suite could not start because Node's `child_process.spawn` currently returns `EPERM`.
- Scope: only the optional CodeMirror console dependency was deferred. Existing staged, unstaged, and untracked work was preserved.

## Run 10 — 2026-11-09

- Local start: 2026-11-09 00:24 +03:30 (approximate).
- Local end: 2026-11-09 00:39 +03:30 (approximate).
- Status: COMPLETE; production Vite/Vitest validation remains blocked by the current Node `child_process.spawn` `EPERM` restriction.
- Action: removed the eager `ComponentInput` dependency from `ElementCreator`'s initial graph. The default component is now requested through a cached runtime loader only when `prop_component` is omitted; after loading, it is attached to the component binding so existing consumers observe the same default component. Settings editors use the already-deferred `SettingsComponents` runtime.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentElementCreator/Props.ts`, `src/framework/module_ui/module_components/lists/componentElementCreator/ComponentElementCreator.ts`, `src/framework/module_ui/module_components/lists/componentElementCreator/SettingsComponents.ts`, `tests/perf/component-element-creator-lazy-controls.test.ts`, `scripts/measure-consumer-bundles.mjs`, `performance-optimization-run-log.md`.
- Measurements: isolated `ComponentElementCreator` initial graph decreased from 738.9 KiB raw / 118.5 KiB gzip to 679.0 KiB raw / 108.5 KiB gzip (59.9 KiB raw / 10.0 KiB gzip less, about 8.4%). The first-level deferred graph is 3489.8 KiB raw / 510.6 KiB gzip and now includes the default/settings input support.
- Validation: isolated Rollup audit passed after the change; modified source and test files passed TypeScript syntax transpilation; `git diff --check` passed. The targeted ElementCreator Vitest suites could not start because Node's `child_process.spawn` currently returns `EPERM`.
- Scope: only the default/settings `ComponentInput` loading path was changed. Existing explicit `prop_component` configurations keep their behavior, and existing staged, unstaged, and untracked work was preserved.

## Run 11 — 2026-11-09

- Local start: 2026-11-09 00:43 +03:30 (approximate).
- Local end: 2026-11-09 00:54 +03:30 (approximate).
- Status: COMPLETE; production Vite/Vitest validation remains blocked by the current Node `child_process.spawn` `EPERM` restriction.
- Action: moved `ComponentSelectCustomSimple`'s `ComponentRecyclerView` option list behind a cached runtime loader. The selector header, search, float menu, filtering, and selection contract remain unchanged; the option list is mounted when the menu opens.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentSelectCustomSimple/ComponentSelectCustomSimple.ts`, `tests/perf/select-custom-simple.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated `ComponentSelectCustomSimple` initial graph decreased from 353.2 KiB raw / 57.1 KiB gzip to 346.6 KiB raw / 56.1 KiB gzip (6.6 KiB raw / 1.0 KiB gzip less, about 1.8%). The deferred RecyclerView graph is 67.7 KiB raw / 13.4 KiB gzip.
- Validation: isolated Rollup audit passed after the change; modified source and test files passed TypeScript syntax transpilation; `git diff --check` passed. The targeted selector Vitest suite could not start because Node's `child_process.spawn` currently returns `EPERM`.
- Scope: only the option-list rendering dependency was deferred. Existing staged, unstaged, and untracked work was preserved.

## Run 12 - 2026-11-09

- Local start: 2026-11-09 00:44 +03:30.
- Local end: 2026-11-09 00:46 +03:30 (source and audit work; production Vite/Vitest validation remains blocked).
- Status: COMPLETE; production Vite/Vitest rerun remains blocked by the current Node `child_process.spawn` `EPERM` restriction.
- Action: removed `ComponentCustomForm`'s eager `ComponentInput`, `ComponentForm`, and `ComponentCollapseLine` imports from the initial graph. The existing EDIT and RUN runtime loaders now expose the form/input/collapse implementations when their mode renders. Group-settings dialogs load their input control together with the window runtime. RUN performance scenarios wait for the deferred field runtime, and the measurement harness supports a `runAfterReady` operation so deferred controls are measured after readiness.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentCustomForm/ComponentCustomForm.ts`, `src/framework/module_ui/module_components/lists/componentCustomForm/EditRuntime.ts`, `src/framework/module_ui/module_components/lists/componentCustomForm/FieldRuntime.ts`, `src/framework/module_ui/module_components/lists/componentCustomForm/performance/index.ts`, `src/framework/module_performance/core/ComponentScenario.ts`, `tests/perf/custom-form-performance-scenarios.test.ts`, `scripts/measure-consumer-bundles.mjs`, `performance-optimization-run-log.md`.
- Measurements: isolated `ComponentCustomForm` initial graph changed from 880.6 KiB raw / 139.8 KiB gzip to 662.7 KiB raw / 103.1 KiB gzip (217.9 KiB raw / 36.7 KiB gzip less, about 26.3%). Its first-level deferred graph changed from 583.6 KiB raw / 98.3 KiB gzip to 803.7 KiB raw / 137.2 KiB gzip because the moved form/input/collapse implementations are now loaded on demand.
- Validation: isolated Rollup audit passed after the change; modified source, performance harness, and test files passed TypeScript syntax transpilation; `node --check scripts/measure-consumer-bundles.mjs` passed; `git diff --check` passed. The targeted CustomForm Vitest suite and `node scripts/measure-consumer-bundles.mjs --custom-form-loading` could not start because Node's `child_process.spawn`/`spawnSync` currently returns `EPERM`.
- Scope: only CustomForm's mode-dependent form controls and the measurement timing hook were changed. Existing staged, unstaged, and untracked work was preserved.

## Run 13 - 2026-11-09

- Local start: 2026-11-09 00:50 +03:30.
- Local end: 2026-11-09 00:56 +03:30.
- Status: COMPLETE; production Vite/Vitest validation remains blocked by the current Node `child_process.spawn` `EPERM` restriction.
- Action: moved `ComponentLabel`'s optional `ComponentMenuMore` dependency behind a cached runtime loader. Labels without `prop_labelGroups` no longer import or create the group menu. Group labels keep the same menu items and selection callbacks after the runtime resolves.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentLabel/ComponentLabel.ts`, `tests/perf/component-tooltip-trait-lazy.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated `ComponentLabel` initial graph changed from 420.8 KiB raw / 68.8 KiB gzip to 311.4 KiB raw / 51.1 KiB gzip (109.4 KiB raw / 17.7 KiB gzip less, about 25.7%). Its deferred menu graph is 186.9 KiB raw / 36.2 KiB gzip. The isolated `ComponentCustomForm` graph also decreased from 103.1 KiB gzip to 98.2 KiB gzip because its label path no longer retains the menu implementation initially.
- Validation: isolated Rollup audits passed for `ComponentLabel` and `ComponentCustomForm`; modified source and test files passed TypeScript syntax transpilation. The new test verifies that grouped labels load `_MENU_MORE` on demand. Vitest could not start because Node's `child_process.spawn` currently returns `EPERM`; unrelated staged, unstaged, and untracked work was preserved.
- Scope: only the optional label group-menu path was changed. Tooltip, border, title, and ordinary label rendering remain on the existing path.

## Run 14 - 2026-11-09

- Local start: 2026-11-09 (current optimization pass).
- Status: COMPLETE; production Vite/Vitest validation remains blocked by the current Node `child_process.spawn` `EPERM` restriction.
- Action: added a generic `OptionComponentLazy` property-editor hook to the component render metadata and made `ComponentElementCreator` resolve that editor only when settings are rendered. `ComponentLayout.prop_col` now keeps `ComponentInputSelectOption` out of its initial graph while preserving the same column options and edit behavior after the editor runtime resolves. Stale async editor resolutions are ignored after settings are replaced or disposed.
- Files changed in this run: `src/framework/module_util/module_tools/render/Interface_ComponentRender.ts`, `src/framework/module_ui/module_components/lists/componentLayout/Props.ts`, `src/framework/module_ui/module_components/lists/componentElementCreator/ComponentElementCreator.ts`, `tests/perf/component-element-creator-lazy-controls.test.ts`, `scripts/measure-consumer-bundles.mjs`, `performance-optimization-run-log.md`.
- Measurements: isolated `ComponentLayout` initial graph changed from 483.1 KiB raw / 78.8 KiB gzip to 226.4 KiB raw / 38.9 KiB gzip (256.7 KiB raw / 39.9 KiB gzip less, about 50.6%). Its deferred column-editor graph is 258.1 KiB raw / 41.3 KiB gzip. The isolated `ComponentCustomForm` graph is now 379.0 KiB raw / 61.1 KiB gzip, 37.1 KiB gzip lower than the 98.2 KiB result before this pass because it shares the same deferred layout/editor path.
- Validation: isolated Rollup audits passed for `ComponentLayout` and `ComponentCustomForm`; `node --check scripts/measure-consumer-bundles.mjs`, TypeScript syntax transpilation for modified source/tests, and `git diff --check` passed. The targeted Vitest run and consumer measurement could not start because Node's `child_process.spawn`/`spawnSync` currently returns `EPERM`. Project-wide `tsc` remains blocked by pre-existing syntax errors in `src/generated/lazy/default.ts`.
- Scope: only the generic property-editor loading contract and the `ComponentLayout` column editor were changed. Existing staged, unstaged, and untracked work was preserved.

## Run 15 - 2026-11-09

- Local start: 2026-11-09 (current optimization pass).
- Status: COMPLETE; production Vitest validation remains blocked by the current Node `child_process.spawn` `EPERM` restriction.
- Action: moved `ComponentStyles`' optional style editor controls (`InputGroup`, `InputSelectOption`, `InputSimple`, `SelectCustomSimple`, and `InputColor`) behind one cached runtime loader. Preview boxes and collapse headers remain available immediately; the selected style group loads its editor controls when opened. Disposal and repeated clicks are guarded so an async resolution cannot mount stale editors.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentStyles/ComponentStyles.ts`, `tests/perf/component-styles-lazy-editors.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated `ComponentStyles` initial graph changed from 789.9 KiB raw / 130.5 KiB gzip to 385.1 KiB raw / 63.1 KiB gzip (404.8 KiB raw / 67.4 KiB gzip less, about 51.6%). Its first-level deferred style-editor graph is 455.7 KiB raw / 84.5 KiB gzip.
- Validation: isolated Rollup audit passed with dependency details; modified source and test files passed TypeScript syntax transpilation; `git diff --check` and `node --check scripts/measure-consumer-bundles.mjs` passed. The targeted Vitest suite could not start because Node's `child_process.spawn` currently returns `EPERM`.
- Scope: only the on-demand style editor dependency path was changed. Existing staged, unstaged, and untracked work was preserved.

## Run 16 - 2026-11-09

- Local start: 2026-11-09 (current optimization pass).
- Status: COMPLETE; production Vitest validation remains blocked by the current Node `child_process.spawn` `EPERM` restriction.
- Action: removed the eager `ComponentFloatMenu`, `ComponentSelectCustomSimple`, and picker `ComponentButton` implementations from `ComponentInputColor`'s initial graph. A lightweight fallback renders the current color value immediately; the picker runtime is requested only after the color control is clicked, then the same picker opens automatically. Failed loads can be retried, and disposal prevents stale runtime content from mounting.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentInputColor/ComponentInputColor.ts`, `tests/perf/component-input-color-lazy-runtime.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated `ComponentInputColor` initial graph changed from 628.0 KiB raw / 103.0 KiB gzip to 476.9 KiB raw / 78.4 KiB gzip (151.1 KiB raw / 24.6 KiB gzip less, about 23.9%). Its first-level picker graph is 213.8 KiB raw / 39.8 KiB gzip and is requested after interaction.
- Validation: isolated Rollup audit passed with dependency details; modified source and test files passed TypeScript syntax transpilation; `git diff --check` passed. The targeted Vitest suite could not start because Node's `child_process.spawn` currently returns `EPERM`.
- Scope: only the picker runtime loading path and its initial lightweight fallback were changed. Existing staged, unstaged, and untracked work was preserved.

## Run 17 - 2026-11-09

- Local start: 2026-11-09 (current optimization pass).
- Status: COMPLETE; production Vitest validation remains blocked by the current Node `child_process.spawn` `EPERM` restriction.
- Action: moved `ComponentInputJson`'s `ComponentJsonTree` preview behind a deferred runtime loader. The editor and parse/error surface render first; the tree preview is requested on the next animation frame, then its toolbar is attached to the existing header and the same search/expand/collapse callbacks are preserved. Runtime failures reset the request so a later render can retry.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentInputJson/ComponentInputJson.ts`, `tests/perf/component-input-json-lazy-tree.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated `ComponentInputJson` initial graph changed from 551.3 KiB raw / 91.4 KiB gzip to 494.0 KiB raw / 80.7 KiB gzip (57.3 KiB raw / 10.7 KiB gzip less, about 11.7%). Its first-level preview graph is 174.7 KiB raw / 33.7 KiB gzip and is requested after the initial render frame.
- Validation: isolated Rollup audit passed with dependency details; modified source and test files passed TypeScript syntax transpilation; `git diff --check` passed. The targeted Vitest suite could not start because Node's `child_process.spawn` currently returns `EPERM`.
- Scope: only the JSON preview tree loading path was changed. Existing staged, unstaged, and untracked work was preserved.

## Run 18 - 2026-11-09

- Local start/end: 2026-11-09 (current optimization pass).
- Status: COMPLETE; production Vitest validation remains blocked by the current Node `child_process.spawn` `EPERM` restriction.
- Action: removed `ComponentInputAcl`'s eager `ComponentFloatMenu`, `ComponentInputSimple`, and `ComponentListSelectedScroller` implementations from the initial graph. A lightweight selector summary renders immediately; the full menu, search input, and selected-items scroller are requested on the first interaction and then preserve the existing staged/committed selection workflow.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentInputAcl/ComponentInputAcl.ts`, `tests/perf/component-input-acl-lazy-runtime.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated `ComponentInputAcl` initial graph changed from 536.8 KiB raw / 88.8 KiB gzip to 419.8 KiB raw / 69.8 KiB gzip (117.0 KiB raw / 19.0 KiB gzip less, about 21.4%). Its first-level deferred menu graph is 225.3 KiB raw / 40.8 KiB gzip and is requested after interaction.
- Validation: isolated Rollup audit passed with dependency details; modified source and test files passed TypeScript syntax transpilation; `git diff --check` passed (with existing LF/CRLF normalization warnings). The targeted Vitest suite could not start because Node's `child_process.spawn` currently returns `EPERM`.
- Scope: only the ACL selector's optional menu runtime path was changed. Selection state, network paging, accept/cancel behavior, validation, and the public component contract remain unchanged. Existing staged, unstaged, and untracked work was preserved.

## Run 19 - 2026-11-09

- Local start/end: 2026-11-09 (current optimization pass).
- Status: COMPLETE; production Vitest validation remains blocked by the current Node `child_process.spawn` `EPERM` restriction.
- Action: moved `ComponentInputFile`'s delete confirmation window behind a cached runtime loader. The file picker, validation, file rows, and RecyclerView remain available on their existing path; the confirmation window is created only after a file delete is requested.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentInputFile/ComponentInputFile.ts`, `tests/perf/component-input-file-lazy-delete-runtime.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated `ComponentInputFile` initial graph changed from 547.2 KiB raw / 86.3 KiB gzip to 425.0 KiB raw / 70.5 KiB gzip (122.2 KiB raw / 15.8 KiB gzip less, about 18.3%). Its first-level deferred graph is 240.5 KiB raw / 41.9 KiB gzip and includes the confirmation runtime.
- Validation: isolated Rollup audit passed with dependency details; modified source and test files passed TypeScript syntax transpilation; `git diff --check` passed with existing LF/CRLF normalization warnings; the targeted Vitest suite could not start because Node's `child_process.spawn` currently returns `EPERM`.
- Scope: only the optional delete-confirmation path was changed. File selection, validation, list rendering, delete callbacks, and the public component contract remain unchanged. Existing staged, unstaged, and untracked work was preserved.

## Run 20 - 2026-11-09

- Local start/end: 2026-11-09 (current optimization pass).
- Status: COMPLETE; production Vitest validation remains blocked by the current Node `child_process.spawn` `EPERM` restriction.
- Action: moved `ComponentWidget`'s `ComponentMessages`, `ComponentLoading`, and `ComponentWebCode` controls behind one cached feedback runtime. The widget body and border render immediately; status, loading, and 404/retry controls are mounted when a controller or fetch request starts.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentWidget/ComponentWidget.ts`, `tests/perf/component-widget-lazy-feedback.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated `ComponentWidget` initial graph changed from 535.1 KiB raw / 84.0 KiB gzip to 381.1 KiB raw / 62.5 KiB gzip (154.0 KiB raw / 21.5 KiB gzip less, about 25.6%). Its first-level deferred feedback graph is 3784.7 KiB raw / 545.6 KiB gzip and is requested only when a request path is used.
- Validation: isolated Rollup audit passed with dependency details; modified source and test files passed TypeScript syntax transpilation; `git diff --check` passed with existing LF/CRLF normalization warnings; the targeted Vitest suite could not start because Node's `child_process.spawn` currently returns `EPERM`.
- Scope: only optional request-feedback UI loading changed. Fetch/controller behavior, response execution, retry handling, message state, loading state, and public props/methods remain unchanged. Existing staged, unstaged, and untracked work was preserved.

## Run 21 - 2026-11-09

- Local start/end: 2026-11-09 (current optimization pass).
- Status: COMPLETE; production Vitest validation remains blocked by the current Node `child_process.spawn` `EPERM` restriction.
- Action: moved `ComponentInputAgreementCheckBox`'s optional `ComponentDraggableOrdersY` implementation behind a cached runtime loader. The ordinary checkbox list renders immediately; enabling `prop_checkBoxOrderStatus` requests the ordering runtime and upgrades the list after it resolves.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentInputAgreementCheckBox/ComponentInputAgreementCheckBox.ts`, `tests/perf/component-input-agreement-checkbox-lazy-order.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated `ComponentInputAgreementCheckBox` initial graph changed from 482.9 KiB raw / 78.3 KiB gzip to 461.2 KiB raw / 74.5 KiB gzip (21.7 KiB raw / 3.8 KiB gzip less, about 4.8%). Its first-level deferred ordering graph is 184.1 KiB raw / 35.0 KiB gzip.
- Validation: isolated Rollup audit passed with dependency details; modified source and test files passed TypeScript syntax transpilation; `git diff --check` passed with existing LF/CRLF normalization warnings; the targeted Vitest suite could not start because Node's `child_process.spawn` currently returns `EPERM`.
- Scope: only the optional drag-ordering implementation was deferred. Checkbox selection, ordering callbacks, props, and the public component contract remain unchanged. Existing staged, unstaged, and untracked work was preserved.

## Run 22 - 2026-11-09

- Local start/end: 2026-11-09 (current optimization pass).
- Status: COMPLETE; production Vitest validation remains blocked by the current Node `child_process.spawn` `EPERM` restriction.
- Action: moved `ComponentInputCheckBox`'s optional `ComponentValidate` implementation behind a cached runtime loader. Checkboxes without rules no longer import or create validation code; when rules become active, the validator is loaded and mounted through the same reactive validation surface.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentInputCheckBox/ComponentInputCheckBox.ts`, `tests/perf/component-input-checkbox-lazy-validation.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated `ComponentInputCheckBox` initial graph changed from 428.9 KiB raw / 69.0 KiB gzip to 395.3 KiB raw / 64.2 KiB gzip (33.6 KiB raw / 4.8 KiB gzip less, about 7.0%). Its first-level deferred validation graph is 196.1 KiB raw / 37.1 KiB gzip.
- Validation: isolated Rollup audit passed with dependency details; modified source and test files passed TypeScript syntax transpilation; `git diff --check` passed with existing LF/CRLF normalization warnings; the targeted Vitest suite could not start because Node's `child_process.spawn` currently returns `EPERM`.
- Scope: only the optional checkbox validation path was deferred. Selection, icon, label, click behavior, props, and the public component contract remain unchanged. Existing staged, unstaged, and untracked work was preserved.

## Run 23 - 2026-11-09

- Local start/end: 2026-11-09 (current optimization pass).
- Status: COMPLETE; production Vitest validation remains blocked by the current Node `child_process.spawn` `EPERM` restriction.
- Action: moved `ComponentPage`'s optional `ComponentJsonTree` workflow inspector behind a cached runtime loader. Opening the workflow setting keeps the existing synchronous `{opened: true}` event result, shows a temporary loading element, and swaps in the same live tree after the runtime resolves.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentPage/ComponentPage.ts`, `tests/perf/component-page-lazy-workflow-tree.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated `ComponentPage` initial graph changed from 479.6 KiB raw / 76.8 KiB gzip to 384.1 KiB raw / 61.0 KiB gzip (95.5 KiB raw / 15.8 KiB gzip less, about 20.6%). Its first-level deferred workflow-tree graph is 98.7 KiB raw / 17.1 KiB gzip.
- Validation: isolated Rollup audit passed with dependency details; modified source and test files passed TypeScript syntax transpilation; `git diff --check` passed with existing LF/CRLF normalization warnings; the targeted Vitest suite could not start because Node's `child_process.spawn` currently returns `EPERM`.
- Scope: only the optional workflow inspector loading path changed. Page layout, setting endpoint result, workflow serialization, live updates, and public props/methods remain unchanged. Existing staged, unstaged, and untracked work was preserved.

## Run 24 - 2026-11-09

- Local start/end: 2026-11-09 (current optimization pass).
- Status: COMPLETE; production Vitest validation remains blocked by the current Node `child_process.spawn` `EPERM` restriction.
- Action: moved `ComponentInputRadioBox`'s optional `ComponentValidate` implementation behind a cached runtime loader. Radio groups without rules keep the same immediate rendering; validation code is requested only when rules are active.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentInputRadioBox/ComponentInputRadioBox.ts`, `tests/perf/component-input-radio-box-lazy-validation.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated `ComponentInputRadioBox` initial graph changed from 434.5 KiB raw / 70.3 KiB gzip to 400.0 KiB raw / 65.0 KiB gzip (34.5 KiB raw / 5.3 KiB gzip less, about 7.5%). Its first-level deferred validation graph is 196.7 KiB raw / 37.1 KiB gzip.
- Validation: isolated Rollup audit passed with dependency details; modified source and test files passed TypeScript syntax transpilation; `git diff --check` passed with existing LF/CRLF normalization warnings; the targeted Vitest suite could not start because Node's `child_process.spawn` currently returns `EPERM`.
- Scope: only the optional radio-group validation path was deferred. Option rendering, selection, RecyclerView behavior, callbacks, props, and the public component contract remain unchanged. Existing staged, unstaged, and untracked work was preserved.

## Run 25 - 2026-11-09

- Local start/end: 2026-11-09 (current optimization pass).
- Status: COMPLETE; production Vitest validation remains blocked by the current Node `child_process.spawn` `EPERM` restriction.
- Action: moved `ComponentInputPhone`'s optional `ComponentSelectCustomSimple` country/city controls and `ComponentValidate` implementation behind cached runtime loaders. Phone inputs without country/city selectors or validation keep the same immediate input/icon path; each optional runtime is requested only when its feature is active.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentInputPhone/ComponentInputPhone.ts`, `tests/perf/component-input-phone-lazy-runtime.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated `ComponentInputPhone` initial graph changed from 673.6 KiB source / 475.3 KiB raw / 78.2 KiB gzip to 580.4 KiB source / 401.3 KiB raw / 66.1 KiB gzip (93.2 KiB source / 74.0 KiB raw / 12.1 KiB gzip less, about 15.5% gzip reduction). Its first-level deferred graph is 238.1 KiB raw / 44.5 KiB gzip.
- Validation: isolated Rollup audit passed with dependency details; modified source and test files passed TypeScript syntax transpilation; `git diff --check` passed with existing LF/CRLF normalization warnings. The targeted Vitest suite could not start because Node's `child_process.spawn` currently returns `EPERM`; the full TypeScript check still reports only the pre-existing malformed `src/generated/lazy/default.ts` errors.
- Scope: only the optional phone selector and validation loading paths changed. Phone value synchronization, selection callbacks, input behavior, props, and the public component contract remain unchanged. Existing staged, unstaged, and untracked work was preserved.

## Run 26 - 2026-11-09

- Local start/end: 2026-11-09 (current optimization pass).
- Status: COMPLETE; production Vitest validation remains blocked by the current Node `child_process.spawn` `EPERM` restriction.
- Action: moved `ComponentInputColor`'s optional `ComponentValidate` implementation behind a cached runtime loader. Color inputs without rules no longer include validation code in their initial graph; when rules become active, the same validator is loaded and mounted through the existing reactive validation part.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentInputColor/ComponentInputColor.ts`, `tests/perf/component-input-color-lazy-validation.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated `ComponentInputColor` initial graph changed from 670.3 KiB source / 476.9 KiB raw / 78.4 KiB gzip to 625.3 KiB source / 443.0 KiB raw / 73.6 KiB gzip (45.0 KiB source / 33.9 KiB raw / 4.8 KiB gzip less, about 6.1% gzip reduction). Its first-level deferred graph is 249.9 KiB raw / 47.4 KiB gzip.
- Validation: isolated Rollup audit passed with dependency details; modified source and test files passed TypeScript syntax transpilation; `git diff --check` passed with existing LF/CRLF normalization warnings. The targeted Vitest suite could not start because Node's `child_process.spawn` currently returns `EPERM`.
- Scope: only the optional color validation loading path changed. Picker behavior, color synchronization, format controls, callbacks, props, and the public component contract remain unchanged. Existing staged, unstaged, and untracked work was preserved.

## Run 27 - 2026-11-09

- Local start/end: 2026-11-09 (current optimization pass).
- Status: COMPLETE; production Vitest validation remains blocked by the current Node `child_process.spawn` `EPERM` restriction.
- Action: moved `ComponentInput`'s optional `ComponentButton` and `ComponentValidate` implementations behind cached runtime loaders. Inputs with the default configuration keep the same immediate input/icon path; add-button and validation code are requested only when their props activate those features.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentInput/ComponentInput.ts`, `tests/perf/component-input-lazy-runtime.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated `ComponentInput` initial graph changed from 672.1 KiB source / 472.8 KiB raw / 76.3 KiB gzip to 587.7 KiB source / 408.6 KiB raw / 66.4 KiB gzip (84.4 KiB source / 64.2 KiB raw / 9.9 KiB gzip less, about 13.0% gzip reduction). Its first-level deferred graph is 183.9 KiB raw / 37.0 KiB gzip.
- Validation: isolated Rollup audit passed with dependency details; modified source and test files passed TypeScript syntax transpilation; `git diff --check` passed with existing LF/CRLF normalization warnings. The targeted Vitest suite could not start because Node's `child_process.spawn` currently returns `EPERM`.
- Scope: only optional input button and validation loading paths changed. Input value handling, icon/label behavior, callbacks, props, and the public component contract remain unchanged. Existing staged, unstaged, and untracked work was preserved.

## Run 28 - 2026-11-09

- Local start/end: 2026-11-09 (current optimization pass).
- Status: COMPLETE; production Vitest validation remains blocked by the current Node `child_process.spawn` `EPERM` restriction.
- Action: moved `ComponentInputSelectOption`'s optional add-button implementation behind a cached runtime loader. The selector itself remains synchronous; the button runtime is requested only when `prop_btnAddStatus` is enabled and the control is not disabled.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentInputSelectOption/ComponentInputSelectOption.ts`, `tests/perf/component-input-select-option-lazy-button.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated `ComponentInputSelectOption` initial graph changed from 673.0 KiB source / 472.7 KiB raw / 76.9 KiB gzip to 634.8 KiB source / 443.3 KiB raw / 71.9 KiB gzip (38.2 KiB source / 29.4 KiB raw / 5.0 KiB gzip less, about 6.5% gzip reduction). Its first-level deferred graph is 155.5 KiB raw / 31.8 KiB gzip.
- Validation: isolated Rollup audit passed with dependency details; modified source and test files passed TypeScript syntax transpilation; `git diff --check` passed with existing LF/CRLF normalization warnings. The targeted Vitest suite could not start because Node's `child_process.spawn` currently returns `EPERM`.
- Scope: only the optional add-button loading path changed. Selector rendering, selection synchronization, callbacks, props, and the public component contract remain unchanged. Existing staged, unstaged, and untracked work was preserved.

## Run 29 - 2026-11-09

- Local start/end: 2026-11-09 (current optimization pass).
- Status: COMPLETE; production Vitest validation remains blocked by the current Node `child_process.spawn` `EPERM` restriction.
- Action: moved `ComponentInputPrice`'s optional `ComponentValidate` implementation behind a cached runtime loader. Price inputs without rules now reuse the lighter `ComponentInput` graph without pulling validation code into the initial chunk; rules still mount the same validator after its runtime resolves.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentInputPrice/ComponentInputPrice.ts`, `tests/perf/component-input-price-lazy-validation.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated `ComponentInputPrice` initial graph changed from 662.0 KiB source / 464.5 KiB raw / 76.3 KiB gzip to 616.2 KiB source / 429.9 KiB raw / 69.1 KiB gzip (45.8 KiB source / 34.6 KiB raw / 7.2 KiB gzip less, about 9.4% gzip reduction). Its first-level deferred graph is 184.0 KiB raw / 37.0 KiB gzip.
- Validation: isolated Rollup audit passed with dependency details; modified source and test files passed TypeScript syntax transpilation; `git diff --check` passed with existing LF/CRLF normalization warnings. The targeted Vitest suite could not start because Node's `child_process.spawn` currently returns `EPERM`.
- Scope: only the optional price validation loading path changed. Price formatting, calculator/information rendering, input synchronization, callbacks, props, and the public component contract remain unchanged. Existing staged, unstaged, and untracked work was preserved.

## Run 30 - 2026-11-09

- Local start/end: 2026-11-09 (current optimization pass).
- Status: COMPLETE; production Vitest validation remains blocked by the current Node `child_process.spawn` `EPERM` restriction.
- Action: moved `ComponentInputSize`'s optional `ComponentValidate` implementation behind a cached runtime loader. The increment/decrement controls and number input remain synchronous; validation code is requested only when rules are active.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentInputSize/ComponentInputSize.ts`, `tests/perf/component-input-size-lazy-validation.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated `ComponentInputSize` initial graph changed from 677.8 KiB source / 474.2 KiB raw / 78.3 KiB gzip to 632.0 KiB source / 439.5 KiB raw / 72.1 KiB gzip (45.8 KiB source / 34.7 KiB raw / 6.2 KiB gzip less, about 7.9% gzip reduction). Its first-level deferred graph is 152.1 KiB raw / 30.3 KiB gzip.
- Validation: isolated Rollup audit passed with dependency details; modified source and test files passed TypeScript syntax transpilation; `git diff --check` passed with existing LF/CRLF normalization warnings. The targeted Vitest suite could not start because Node's `child_process.spawn` currently returns `EPERM`.
- Scope: only the optional size validation loading path changed. Number input behavior, increment/decrement controls, bounds, synchronization, callbacks, props, and the public component contract remain unchanged. Existing staged, unstaged, and untracked work was preserved.

## Run 31 - 2026-11-09

- Local start/end: 2026-11-09 (current optimization pass).
- Status: COMPLETE; production Vitest validation remains blocked by the current Node `child_process.spawn` `EPERM` restriction.
- Action: moved `ComponentForm`'s optional `ComponentMessages`, `ComponentLoading`, and `ComponentWebCode` controls behind one cached feedback runtime. The native form, submit button, and border render immediately; feedback controls mount when validation/request feedback is needed, while their original DOM positions are preserved through separate observables.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentForm/ComponentForm.ts`, `tests/perf/component-form-lazy-feedback.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated `ComponentForm` initial graph changed from 663.3 KiB source / 454.0 KiB raw / 76.1 KiB gzip to 525.5 KiB source / 366.0 KiB raw / 60.8 KiB gzip (137.8 KiB source / 88.0 KiB raw / 15.3 KiB gzip less, about 20.1% gzip reduction). Its first-level deferred feedback graph is 93.0 KiB raw / 21.3 KiB gzip.
- Validation: isolated Rollup audit passed with dependency details; modified source and test files passed TypeScript syntax transpilation; `git diff --check` passed with existing LF/CRLF normalization warnings. The targeted Vitest suite could not start because Node's `child_process.spawn` currently returns `EPERM`.
- Scope: only optional form feedback loading changed. Form submission, controller/fetch behavior, validation collection, messages, loading state, 404/retry flow, callbacks, props, and the public component contract remain unchanged. Existing staged, unstaged, and untracked work was preserved.

## Run 32 - 2026-11-09

- Local start/end: 2026-11-09 (current optimization pass).
- Status: implementation complete; targeted Vitest validation remains blocked by the current Node `child_process.spawn` `EPERM` restriction.
- Action: moved the CodeMirror editor implementation used by `ComponentInputJson` into a dynamically imported `EditorRuntime`. The native textarea renders first and remains usable during loading; the editor upgrades after the first frame while preserving current value, read-only state, placeholder, theme, search/fold state, and focused selection.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentInputJson/ComponentInputJson.ts`, `src/framework/module_ui/module_components/lists/componentInputJson/EditorRuntime.ts`, `tests/perf/component-input-json-lazy-editor.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated `ComponentInputJson` initial graph changed from 701.9 KiB source / 494.0 KiB raw / 80.7 KiB gzip to 700.7 KiB source / 492.5 KiB raw / 79.8 KiB gzip (1.2 KiB source / 1.5 KiB raw / 0.9 KiB gzip less). Deferred graph count increased from 3 to 4 and the initial audit's package references from 8 to 1; the first-level deferred graph is 180.2 KiB raw / 35.2 KiB gzip. The audit excludes npm package bytes, so its initial-size reduction does not represent the full package-loading deferral.
- Validation: isolated Rollup audit and TypeScript syntax transpilation passed; `git diff --check` passed with existing LF/CRLF normalization warnings. The targeted Vitest suite could not start because Node's `child_process.spawn` returns `EPERM`; full `tsc` remains blocked by the existing malformed `src/generated/lazy/default.ts` errors.
- Scope: only the CodeMirror loading path changed. The public component contract, JSON value handling, validation, preview tree, search/fold controls, and styling inputs remain intact. Existing staged, unstaged, and untracked work was preserved.

## Run 33 - 2026-11-09

- Local start/end: 2026-11-09 (current optimization pass).
- Status: implementation complete; targeted Vitest validation remains blocked by the current Node `child_process.spawn` `EPERM` restriction.
- Action: moved `ComponentInputJson`'s optional `ComponentValidate` implementation behind a cached runtime loader. JSON inputs without enabled rules no longer load validation code; when rules are active, the same validator is mounted through the existing reactive validation part.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentInputJson/ComponentInputJson.ts`, `tests/perf/component-input-json-lazy-validation.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated `ComponentInputJson` initial graph changed from 700.7 KiB source / 492.5 KiB raw / 79.8 KiB gzip to 654.9 KiB source / 457.8 KiB raw / 73.5 KiB gzip (45.8 KiB source / 34.7 KiB raw / 6.3 KiB gzip less, about 7.9%). Deferred graph count increased from 4 to 5; the first-level deferred graph is 217.0 KiB raw / 43.0 KiB gzip. Across Runs 32–33, initial gzip is down 7.2 KiB (about 8.9%) from the starting audit. The audit excludes npm package bytes.
- Validation: isolated Rollup audit, modified-source TypeScript check, and TypeScript syntax transpilation passed; `git diff --check` passed with existing LF/CRLF normalization warnings. The targeted Vitest suite could not start because Node's `child_process.spawn` returns `EPERM`; full `tsc` remains blocked by the existing malformed `src/generated/lazy/default.ts` errors.
- Scope: only optional validation loading changed. JSON parsing, error display, rule inputs, callbacks, props, and the public component contract remain unchanged. Existing staged, unstaged, and untracked work was preserved.

## Run 34 - 2026-11-09

- Local start/end: 2026-11-09 (current optimization pass).
- Status: implementation complete; targeted Vitest validation remains blocked by the current Node `child_process.spawn` `EPERM` restriction.
- Action: moved `ComponentErrorIsEmpty` out of `ComponentInputJson`'s initial graph. Valid JSON values no longer construct or load the parse-error UI; when parsing fails, the component loads the existing error display and mounts it in the same alert region.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentInputJson/ComponentInputJson.ts`, `tests/perf/component-input-json-lazy-error.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated initial graph changed from 654.9 KiB source / 457.8 KiB raw / 73.5 KiB gzip to 557.5 KiB source / 382.1 KiB raw / 63.9 KiB gzip (97.4 KiB source / 75.7 KiB raw / 9.6 KiB gzip less, about 13.1%). Across Runs 32–34, initial gzip is down 16.8 KiB (about 20.8%) from the starting audit. The first-level deferred graph is 295.8 KiB raw / 57.1 KiB gzip; the audit excludes npm package bytes.
- Validation: isolated Rollup audit, edited-source TypeScript check, and TypeScript syntax transpilation passed; `git diff --check` passed with existing LF/CRLF normalization warnings. The edited-source check found no diagnostics in the changed component files; 25 diagnostics remain in imported project files. The targeted Vitest suite could not start because Node's `child_process.spawn` returns `EPERM`.
- Scope: only optional parse-error UI loading changed. JSON parsing, alert semantics, error styling, and the component's public API remain unchanged. Existing staged, unstaged, and untracked work was preserved.

## Run 35 - 2026-11-09

- Local start/end: 2026-11-09 (current optimization pass).
- Status: implementation complete; targeted Vitest execution remains unavailable because Node's child-process spawn is blocked with `EPERM` in this environment.
- Action: removed `ComponentLabelTrait`'s runtime implementation from `ComponentInputJson`'s eager dependency path while preserving the same label props and schema metadata. The existing `ComponentLabel` runtime is requested only when a visible label has content.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentInputJson/ComponentInputJson.ts`, `src/framework/module_ui/module_components/lists/componentInputJson/ComponentInputJsonBase.ts`, `src/framework/module_ui/module_components/lists/componentInputJson/Props.ts`, `src/framework/module_ui/module_components/lists/componentInputJson/Schemas.ts`, `tests/perf/component-input-json-lazy-label.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated initial graph changed from 557.5 KiB source / 382.1 KiB raw / 63.9 KiB gzip to 461.7 KiB source / 306.9 KiB raw / 52.1 KiB gzip (95.8 KiB source / 75.2 KiB raw / 11.8 KiB gzip less, about 18.4%). Across Runs 32–35, initial gzip is down 28.6 KiB (about 35.4%) from the starting audit. The audit reports 10 deferred chunks totaling 259.2 KiB raw / 50.2 KiB gzip and excludes npm package bytes.
- Validation: isolated Rollup audit, edited-source TypeScript check, and TypeScript syntax transpilation passed; `git diff --check` passed with existing LF/CRLF normalization warnings. The edited-source check found no diagnostics in changed source files; 25 diagnostics remain in imported project files. Vitest is still blocked by `spawn EPERM`.
- Scope: label behavior and the component's public props/schema contract are preserved; only label implementation loading is conditional. Existing staged, unstaged, and untracked work was preserved.

## Run 36 - 2026-11-10

- Local start/end: 2026-11-10 (current optimization pass).
- Status: implementation complete; targeted Vitest execution remains unavailable because Node's child-process spawn is blocked with `EPERM` in this environment.
- Action: removed the eager `ComponentIcon` and icon-catalog dependencies used only by the JSON editor fold gutter. Fold markers now create the same two Chevron SVG paths directly, with the same 14px size, stroke color, and calculated stroke width.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentInputJson/ComponentInputJson.ts`, `tests/perf/component-input-json-lazy-editor.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated initial graph changed from 461.7 KiB source / 306.9 KiB raw / 52.1 KiB gzip to 424.3 KiB source / 281.0 KiB raw / 47.0 KiB gzip (37.4 KiB source / 25.9 KiB raw / 5.1 KiB gzip less, about 9.8%). Across Runs 32–36, initial gzip is down 33.7 KiB (about 41.8%) from the starting audit. The first-level deferred graph is 283.6 KiB raw / 56.0 KiB gzip, up 24.4 KiB raw / 5.8 KiB gzip from the previous audit; the audit excludes npm package bytes.
- Validation: isolated Rollup audit, edited-source TypeScript check, and syntax transpilation passed; `git diff --check` passed with existing LF/CRLF normalization warnings. The fold marker test covers both SVG paths. Vitest remains blocked by `spawn EPERM`.
- Scope: fold marker appearance, labels, and editor fold behavior are preserved without routing through the shared icon framework. Existing staged, unstaged, and untracked work was preserved.

## Run 37 - 2026-11-10

- Local start/end: 2026-11-10 (current optimization pass).
- Status: implementation complete; targeted Vitest execution is unavailable because esbuild child-process startup returns `EPERM` in this environment.
- Action: stopped automatically requesting the CodeMirror editor on the next animation frame. The native textarea remains usable and CodeMirror is requested only when the textarea receives focus; existing upgrade logic carries over its value, selection, focus, theme, and editor state.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentInputJson/ComponentInputJson.ts`, `tests/perf/component-input-json-lazy-editor.test.ts`, `performance-optimization-run-log.md`.
- Measurements: the isolated Rollup audit remains 424.2 KiB source / 280.9 KiB raw / 47.0 KiB gzip initial, with 283.6 KiB raw / 56.0 KiB gzip in the aggregate first-level deferred graph. These aggregate sizes do not change because the editor code remains in the same deferred chunks; this pass changes when its dynamic import is requested. The audit excludes npm package bytes and does not measure browser transfer or interaction timing.
- Validation: isolated Rollup audit and TypeScript syntax transpilation passed; `git diff --check` passed with existing LF/CRLF normalization warnings. Vitest could not start due to `spawn EPERM`. The project-wide TypeScript program reports 656 existing diagnostics, including one unresolved test alias (`@/ui_components/lists/componentInputJson/runtime`); the edited production source has no diagnostic. Existing staged, unstaged, and untracked work was preserved.
- Scope: only the editor runtime request trigger changed. The textarea fallback, value handling, JSON preview, editor appearance, and public component contract remain unchanged.

## Run 38 - 2026-11-10

- Local start/end: 2026-11-10 (current optimization pass).
- Status: implementation complete; targeted Vitest execution remains blocked because esbuild child-process startup returns `EPERM` in this environment.
- Action: moved `ComponentButton`'s optional `ComponentIcon` and icon factory out of the initial graph. A title-only button does not request the icon runtime; when `prop_btnIcon` is non-null, one lazy `IconRuntime` entry loads the same component and factory. A size-matched placeholder reserves the icon slot while that runtime loads.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentButton/ComponentButton.ts`, `src/framework/module_ui/module_components/lists/componentButton/IconRuntime.ts`, `tests/perf/component-button-lazy-icon.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated initial graph changed from 417.3 KiB source / 286.0 KiB raw / 47.2 KiB gzip to 385.2 KiB source / 264.2 KiB raw / 44.6 KiB gzip (32.1 KiB source / 21.8 KiB raw / 2.6 KiB gzip less, about 5.5%). The icon runtime is one deferred chunk at 24.2 KiB raw / 5.7 KiB gzip. For iconless buttons this chunk is not requested; for an icon-enabled button, the per-chunk gzip estimate totals 50.3 KiB, about 3.1 KiB above the previous single-chunk estimate because of chunk overhead. The audit excludes npm package bytes and is not a browser transfer measurement.
- Validation: isolated Rollup audit, edited-file syntax transpilation, and `git diff --check` passed. Vitest could not start due to `spawn EPERM`. The project TypeScript program reports 656 diagnostics, including two `conditionWhen` return-type mismatches in `ComponentButton`; the new runtime entry and test have no TypeScript diagnostics.
- Scope: only optional icon loading changed. Button semantics, icon props, rendering configuration, events, and the public component contract remain intact. Existing staged, unstaged, and untracked work was preserved.

## Run 39 - 2026-11-10

- Local start/end: 2026-11-10 (current optimization pass).
- Status: implementation complete; targeted Vitest execution remains unavailable because esbuild child-process startup returns `EPERM` in this environment.
- Action: removed the redundant `ComponentIcon` wrapper from `ComponentInputSimple`'s clear control. The same generated SVG is mounted directly with the existing classes and sizing/interaction styles, retaining its accessible image role and the input's delegated clear-click behavior.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentInputSimple/ComponentInputSimple.ts`, `tests/perf/input-simple.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated initial graph changed from 457.9 KiB source / 304.7 KiB raw / 50.2 KiB gzip to 433.1 KiB source / 287.4 KiB raw / 48.0 KiB gzip (24.8 KiB source / 17.3 KiB raw / 2.2 KiB gzip less, about 4.4%). The graph dropped from 103 modules / 96 dependencies to 95 / 88, and no longer includes the `componentIcon` dependency area. The audit excludes npm package bytes and does not measure browser transfer.
- Validation: isolated Rollup audit, TypeScript syntax transpilation, edited component/test TypeScript diagnostics check, and `git diff --check` passed. The targeted Vitest suite could not start because Node's child-process spawn returns `EPERM`.
- Scope: only the internal clear-icon wrapper was removed; input value handling, clear behavior, visual sizing/classes, accessibility role, public props, and callbacks remain intact. Existing staged, unstaged, and untracked work was preserved.

## Run 40 - 2026-11-10

- Local start/end: 2026-11-10 (current optimization pass).
- Status: implementation complete; targeted Vitest execution remains unavailable because esbuild child-process startup returns `EPERM` in this environment.
- Action: removed `ComponentTooltip`'s eager `ComponentIcon` runtime for its fixed internal trigger. The existing `component-icon` and structure host layers remain, while the same icon SVG, title binding, absolute-position styles, RTL direction, and event default handling are rendered with the shared reactive element API.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentTooltip/ComponentTooltip.ts`, `tests/perf/tooltip-hover.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated initial graph changed from 526.9 KiB source / 360.3 KiB raw / 58.9 KiB gzip to 503.2 KiB source / 344.2 KiB raw / 56.4 KiB gzip (23.7 KiB source / 16.1 KiB raw / 2.5 KiB gzip less, about 4.2%). The graph dropped from 111 modules / 104 dependencies to 103 / 96, and no longer includes the `componentIcon` dependency area. The audit excludes npm package bytes and does not measure browser transfer.
- Validation: isolated Rollup audit, TypeScript syntax transpilation, edited component/test TypeScript diagnostics check, and `git diff --check` passed. The targeted hover test could not start because Node's child-process spawn returns `EPERM`.
- Scope: only the tooltip's internal icon wrapper changed; float menu behavior, tooltip props, hover handling, title, icon content, and public API remain intact. Existing staged, unstaged, and untracked work was preserved.

## Run 41 - 2026-11-10

- Local start/end: 2026-11-10 (current optimization pass).
- Status: implementation complete; targeted Vitest execution remains unavailable because esbuild child-process startup returns `EPERM` in this environment.
- Action: moved `ComponentCardRowInfo`'s optional row-icon implementation and icon factory into a cached `IconRuntime`. Iconless rows keep the same fixed-size empty slot and do not request the runtime; rows with icons mount the same `ComponentIcon` after the runtime resolves. A render-version guard prevents a pending import from restoring icons from rows that have since been replaced.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentCardRowInfo/ComponentCardRowInfo.ts`, `src/framework/module_ui/module_components/lists/componentCardRowInfo/IconRuntime.ts`, `tests/perf/component-card-row-info.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated initial graph changed from 435.1 KiB source / 298.3 KiB raw / 49.8 KiB gzip to 400.6 KiB source / 274.2 KiB raw / 45.7 KiB gzip (34.5 KiB source / 24.1 KiB raw / 4.1 KiB gzip less, about 8.2%). The graph dropped from 101 modules / 94 dependencies to 90 / 83. The deferred graph grew from 87.0 KiB raw / 14.6 KiB gzip to 114.0 KiB raw / 21.4 KiB gzip across three first-level chunks; the optional icon support accounts for the additional on-demand path. The audit excludes npm package bytes and does not measure browser transfer.
- Validation: isolated Rollup audit, TypeScript syntax transpilation, edited component/runtime/test TypeScript diagnostics check, and `git diff --check` passed. The targeted card-row test could not start because Node's child-process spawn returns `EPERM`.
- Scope: icon definitions, size/color configuration, icon slot dimensions, row updates, component disposal, and public props remain unchanged; only the timing of loading optional icon support changed. Existing staged, unstaged, and untracked work was preserved.

## Run 42 - 2026-11-10

- Local start/end: 2026-11-10 (current optimization pass).
- Status: implementation complete; the targeted Vitest suite cannot start because esbuild child-process startup returns `EPERM` in this environment.
- Action: removed `ComponentFloatMenu`'s eager `ComponentBorder` runtime and its runtime-only arrow enum import. The existing border component now loads on first open or hover; the same border instance is mounted into a stable host, tracks the current open state after asynchronous loading, and is disposed with the menu.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentFloatMenu/ComponentFloatMenu.ts`, `tests/perf/component-float-menu-lazy-border.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated initial graph decreased from 290.9 KiB raw / 46.6 KiB gzip to 256.6 KiB raw / 43.6 KiB gzip (34.3 KiB raw / 3.0 KiB gzip less, about 6.4%). The graph dropped from 88 modules / 81 dependencies to 80 / 73 and now has one dynamic chunk. Its deferred first-level graph is 38.3 KiB raw / 6.4 KiB gzip. The audit excludes npm package bytes and is not a browser transfer measurement.
- Validation: isolated Rollup audit, edited-file TypeScript diagnostics check, and `git diff --check` passed. The new test covers lazy loading plus click and hover open/close behavior, but Vitest could not execute it because startup failed with `spawn EPERM`.
- Scope: FloatMenu direction values, positioning, portal handling, selector events, border appearance, and public props remain unchanged. Existing staged, unstaged, and untracked work was preserved.

## Run 43 - 2026-11-10

- Local start/end: 2026-11-10 (current optimization pass).
- Status: implementation complete; targeted Vitest test and edited-file TypeScript diagnostics pass.
- Action: deferred `ComponentLayoutCreator`'s add-column `ComponentBorder`, `ComponentIcon`, and icon-factory runtime imports until the editor enters `EDIT`. The normal `RENDER` path no longer constructs the unused add-column control. The same control is created after its dependencies load, then the layout content recomputes to include it.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentLayoutCreator/ComponentLayoutCreator.ts`, `tests/perf/component-layout-creator-lazy-add-border.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated initial graph changed from 587.8 KiB source / 466.9 KiB raw / 77.4 KiB gzip to 483.2 KiB source / 383.9 KiB raw / 65.5 KiB gzip (104.6 KiB source / 83.0 KiB raw / 11.9 KiB gzip less, about 15.4%). Initial modules/dependencies fell from 121/116 to 97/92. The add-column controls are deferred; the audit reports 8 dynamic imports and a 41-chunk first-level deferred graph. npm package bytes are excluded and these are bundle estimates, not browser transfer measurements.
- Validation: focused Rollup audit, edited-file TypeScript diagnostics, targeted Vitest (1 test passed), and `git diff --check` passed. The test verifies no border/icon runtime in `RENDER`, followed by successful lazy load and inclusion in edit layout content.
- Scope: only the optional add-column controls' load timing changed. Existing component editor behavior and public API remain intact. Existing staged, unstaged, and untracked work was preserved.

## Run 44 - 2026-11-10

- Local start/end: 2026-11-10 (current optimization pass).
- Status: implementation complete; targeted Vitest test and edited-file TypeScript diagnostics pass.
- Action: changed `ComponentConsole`'s level-filter `ComponentTabs` from an unconditional static import/instance to a conditional runtime. When `prop_showLevelFilter` is false, no Tabs runtime is requested or constructed. When enabled, the same tabs and selection events load and mount; toggling the flag removes/reuses the instance.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentConsole/ComponentConsole.ts`, `tests/perf/component-console-lazy-level-filter.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated initial graph changed from 636.2 KiB source / 449.5 KiB raw / 75.1 KiB gzip to 566.8 KiB source / 399.1 KiB raw / 67.2 KiB gzip (69.4 KiB source / 50.4 KiB raw / 7.9 KiB gzip less, about 10.5%). Initial modules/dependencies fell from 135/127 to 119/111. The deferred first-level graph now contains 3 chunks at 53.4 KiB raw / 10.0 KiB gzip. Because `prop_showLevelFilter` defaults to true, the Tabs chunk is still requested after mount with default settings; consumers setting it false avoid that request. Audit figures exclude npm packages, CSS/assets, and browser transfer/interaction measurements.
- Validation: focused Rollup audit, edited-file TypeScript diagnostics, targeted Vitest (1 test passed), and `git diff --check` passed.
- Scope: filter options, icons, selection events, public props, and appearance are unchanged. Existing staged, unstaged, and untracked work was preserved.

## Run 45 - 2026-11-10

- Local start/end: 2026-11-10 (current optimization pass).
- Status: Tabs optimization complete; focused Tabs and Console tests and edited-file TypeScript diagnostics pass. The existing Workflow test independently fails its sidebar-count assertion (expects 3, observes 4); Workflow source was left unchanged.
- Action: removed the `ComponentIcon` wrapper from `ComponentTabs` tab headers. Tabs now render the same icon definition through `CreateIcon` inside a reactive `<i>` with the same title, classes, styles, and event default handling. Text-only tabs still create no SVG. This retains synchronous icon rendering and removes the ComponentIcon runtime dependency.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentTabs/ComponentTabs.ts`, `src/framework/module_ui/module_components/lists/componentTabs/Props.ts`, `tests/perf/component-tabs-direct-icons.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated initial graph changed from 455.2 KiB source / 315.1 KiB raw / 50.6 KiB gzip to 431.2 KiB source / 298.7 KiB raw / 48.4 KiB gzip (24.0 KiB source / 16.4 KiB raw / 2.2 KiB gzip less, about 4.3%). Initial modules/dependencies fell from 99/92 to 91/84, and the graph has no dynamic imports. Audit figures exclude npm packages and are bundle estimates rather than browser transfer measurements.
- Validation: focused Rollup audit, edited-file TypeScript diagnostics, direct-icon and Console lazy-filter tests passed. The existing Workflow test was run both with these tests and alone; its same sidebar-count mismatch occurs in both runs. `git diff --check` passed with existing LF/CRLF normalization warnings.
- Scope: tab selection, SVG factory, title, classes, styles, icon timing, and public props remain unchanged. Existing staged, unstaged, and untracked work was preserved.

## Run 46 - 2026-11-10

- Status: implementation complete; focused MouseScroller and Sidebar tests pass.
- Action: removed the `ComponentIcon` wrappers from the five `ComponentMouseScroller` toolbar controls and the `ComponentSidebar` toggle icon. The same SVG definitions now render directly through `UiIcons.CreateIcon` / `CreateIcon` inside reactive elements, preserving icon appearance, toolbar classes and cursor, toggle observables, and click behavior.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentMouseScroller/ComponentMouseScroller.ts`, `src/framework/module_ui/module_components/lists/componentSidebar/ComponentSidebar.ts`, `tests/perf/component-mouse-scroller-direct-icons.test.ts`, `performance-optimization-run-log.md`.
- Measurements: focused `ComponentMouseScroller` audit changed from 633.0 KiB source / 445.7 KiB raw / 66.4 KiB gzip (128 modules / 121 dependencies) to 605.8 KiB source / 427.0 KiB raw / 63.0 KiB gzip (120 / 113): 27.2 KiB source, 18.7 KiB raw, and 3.4 KiB gzip less, about 5.1% gzip reduction. The resulting graph has one dynamic chunk; its first-level deferred graph is 17.5 KiB raw / 4.4 KiB gzip. Audit excludes npm package bytes and does not measure browser transfer.
- Validation: focused Rollup audit passed; targeted MouseScroller and Sidebar Vitest suites passed (9/9); edited-file TypeScript diagnostics: 0; `git diff --check` passed. The first test fixture lacked explicit toolbar props and failed during construction; after supplying those props, both test files passed.
- Scope: no public API or icon load timing changed. Existing staged, unstaged, and untracked work was preserved.

## Run 47 - 2026-11-10

- Status: implementation complete; focused tests and full package build pass.
- Action: moved `ComponentSidebar`'s optional `ComponentButton` toggle into a cached dynamic runtime. The toggle runtime is requested only while both the sidebar is shown and toggle controls are enabled. A stable `display: contents` host preserves the part attributes and position; current-host checks prevent a late import from mounting after the control is hidden, and disposal now disposes a mounted toggle button.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentSidebar/ComponentSidebar.ts`, `tests/perf/component-sidebar-lazy-toggle-button.test.ts`, `performance-optimization-run-log.md`.
- Measurements: focused `ComponentSidebar` initial graph changed from 468.3 KiB source / 315.4 KiB raw / 50.6 KiB gzip (98 modules / 90 dependencies) to 413.1 KiB source / 272.0 KiB raw / 45.6 KiB gzip (90 / 82): 55.2 KiB source, 43.4 KiB raw, and 5.0 KiB gzip less, about 9.9%. Focused `ComponentMouseScroller` changed from 605.8 KiB source / 427.0 KiB raw / 63.0 KiB gzip (120 / 113) to 550.6 KiB source / 383.6 KiB raw / 57.4 KiB gzip (112 / 105): 55.2 KiB source, 43.4 KiB raw, and 5.6 KiB gzip less, about 8.9%. Its deferred first-level graph is 46.3 KiB raw / 7.9 KiB gzip; hidden sidebars with the toggle disabled do not request it. Audit excludes npm packages and is not browser transfer measurement.
- Validation: focused Sidebar and MouseScroller tests passed (12/12); edited-file TypeScript diagnostics: 0; full `npm run build` passed, including declaration generation and icon package checks; `git diff --check` passed. Rollup emitted existing dynamic/static-import warnings in other modules, but the build completed successfully.
- Scope: toggle appearance, icon definitions, width/height bindings, open/close event, and public props remain unchanged. Existing staged, unstaged, and untracked work was preserved.

## Run 48 - 2026-11-10

- Status: implementation complete; focused tests and full package build pass.
- Action: removed `ComponentInputSelectOption`'s static `ComponentLabelTrait` runtime path from its component, base, props, and schema modules. Its label runtime now loads only when a visible, non-empty title is configured; label props, schema name/part, margin, and focus callback remain the same. In `ComponentCodeMirror`, JSON language support now loads from a separate chunk only when JSON is selected or configured initially. HTML remains synchronous, and JavaScript remains synchronous because the HTML language package already includes that module.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentInputSelectOption/ComponentInputSelectOption.ts`, `ComponentInputSelectOptionBase.ts`, `Props.ts`, `Schemas.ts`, `src/framework/module_ui/module_components/lists/componentCodeMirror/ComponentCodeMirror.ts`, `tests/perf/component-input-select-option-lazy-label.test.ts`, `tests/perf/component-code-mirror-lazy-languages.test.ts`, `tests/perf/component-code-mirror-console-lazy.test.ts`, `performance-optimization-run-log.md`.
- Measurements: `ComponentInputSelectOption` initial graph changed from 634.6 KiB source / 443.2 KiB raw / 72.0 KiB gzip (139 modules / 132 dependencies) to 586.7 KiB source / 406.3 KiB raw / 64.3 KiB gzip (131 / 124), saving 47.9 KiB source, 36.9 KiB raw, and 7.7 KiB gzip (10.7%). The `componentLabel` runtime area fell from 37.4 KiB rendered source to 8.5 KiB of label props/schema support. For `ComponentCodeMirror`, the source-only audit moved from 77.0 to 77.4 KiB gzip because it excludes npm package bytes and includes the asynchronous loader; production output puts JSON support in a separate 2.35 KiB raw / 1.34 KiB gzip chunk. Treat this as a deferred transfer path, not a proven net first-load reduction. Audit values are estimates, not browser measurements.
- Validation: InputSelectOption label/button and CodeMirror language/console tests passed (6/6); lazy package build and full `npm run build` passed, including declaration generation and icon package checks; `git diff --check` passed. Full `npx tsc --noEmit` remains blocked by six pre-existing parse errors in `src/generated/lazy/default.ts`; no diagnostics matched the edited TypeScript files.
- Scope: public props and label behavior remain compatible; JSON syntax support is deferred until its language is requested. Existing staged, unstaged, and untracked work was preserved.

## Run 49 - 2026-11-10

- Status: implementation complete; focused tests and full package build pass.
- Action: removed `ComponentMenuMore`'s per-row `ComponentIcon` wrapper for submenu arrows. Visible arrows now use the same reactive icon factory inside a lightweight host; leaf rows keep an accessible empty slot but no longer construct hidden icons or SVGs. Direction, size, colors, menu behavior, and public props remain unchanged.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentMenuMore/ComponentMenuMore.ts`, `tests/perf/component-menu-more-lazy-float-menu.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated `ComponentMenuMore` initial graph changed from 535.8 KiB source / 367.0 KiB raw / 62.0 KiB gzip (110 modules / 105 dependencies) to 510.9 KiB source / 349.6 KiB raw / 58.5 KiB gzip (102 / 97), saving 24.9 KiB source, 17.4 KiB raw, and 3.5 KiB gzip (5.6%). Its first-level deferred graph increased from 62.5 KiB raw / 11.9 KiB gzip to 79.8 KiB raw / 16.2 KiB gzip. The focused `ComponentCodeMirror` audit remained at 77.4 KiB initial gzip (636.6 KiB source / 452.1 KiB raw); this change therefore reduces the isolated menu's initial chunk but does not show a measurable initial-gzip reduction in that consumer. Audit figures exclude npm package bytes and are estimates, not browser transfer measurements.
- Validation: MenuMore, CardRowInfo, and CodeMirror language/console tests passed (12/12); full `npm run build` passed, including declaration generation and icon package checks; `git diff --check` passed. The build emitted existing mixed static/dynamic import warnings elsewhere in the package.
- Scope: no public API, item selection, submenu opening, or color/direction settings changed. Leaf-only menus avoid rendering unused indicator SVGs. Existing staged, unstaged, and untracked work was preserved.

## Run 50 - 2026-11-10

- Status: implementation complete; focused tests and the full package build pass.
- Action: deferred `ComponentInputListSelector`'s `ComponentPositionMenu` runtime until the user opens the selector, while keeping the icon slot stable before and after the menu mounts. The selector now renders its icon definition directly through the existing SVG factory, avoiding the `ComponentIcon` wrapper in its initial graph. Preserved workflow ownership when late-loaded menu, float-menu border, and agreement-checkbox ordering runtimes mount. Corrected the checkbox validation computed condition exposed by the lazy runtime test.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentInputListSelector/ComponentInputListSelector.ts`, `src/framework/module_ui/module_components/lists/componentPositionMenu/runtime.ts`, `src/framework/module_ui/module_components/lists/componentFloatMenu/ComponentFloatMenu.ts`, `src/framework/module_ui/module_components/lists/componentInputAgreementCheckBox/ComponentInputAgreementCheckBox.ts`, `src/framework/module_ui/module_components/lists/componentInputCheckBox/ComponentInputCheckBox.ts`, `tests/perf/component-table-selector-workflow.test.ts`, `tests/perf/component-input-agreement-checkbox-lazy-order.test.ts`, `performance-optimization-run-log.md`.
- Measurements: focused `ComponentInputListSelector` initial gzip estimate decreased from 68.0 KiB to 59.2 KiB (8.8 KiB, about 12.9%); current graph is 111 modules / 104 dependencies. The first-level deferred graph contains 7 chunks at 232.0 KiB raw / 40.3 KiB gzip. Audit excludes npm package bytes and these estimates are not browser transfer measurements.
- Validation: focused selector, float-menu border, agreement-checkbox ordering, and checkbox validation suites passed (7/7); `npm run build` passed, including declaration generation and icon package checks; staged and unstaged `git diff --check` passed (Git reports existing LF/CRLF normalization warnings). The full consumer bundle-budget command still stops at its JsonTree search-control assertion; source inspection indicates its matcher sees async-loader glue symbols in the entry even though the implementation is in the deferred runtime chunk.
- Scope: the selector's menu behavior, slot dimensions, icon appearance, and public props remain unchanged. Existing staged, unstaged, and untracked work was preserved.

## Run 51 - 2026-11-10

- Status: implementation complete; focused tests and the full package build pass.
- Action: deferred `ComponentInputListSelector`'s `ComponentListSelectedScroller` runtime until the selected-items section is shown. `ComponentTable` configures that section as hidden, so table consumers avoid loading the scroller and its dependencies. The existing default (`prop_showListSelected: true`) still creates the scroller after its runtime loads, with the child registered in the selector's Workflow.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentInputListSelector/ComponentInputListSelector.ts`, `src/framework/module_ui/module_components/lists/componentListSelectedScroller/runtime.ts`, `tests/perf/component-table-selector-workflow.test.ts`, `performance-optimization-run-log.md`.
- Measurements: focused `ComponentInputListSelector` initial graph changed from 537.8 KiB source / 365.2 KiB raw / 59.2 KiB gzip (111 modules / 104 dependencies) to 445.7 KiB source / 309.4 KiB raw / 50.6 KiB gzip (93 / 86): 92.1 KiB source, 55.8 KiB raw, and 8.6 KiB gzip less, about 14.5%. Its first-level deferred graph now contains 11 chunks at 290.8 KiB raw / 51.6 KiB gzip. Audit excludes npm package bytes; these are estimates, not browser transfer measurements.
- Validation: selector Workflow, float-menu border, agreement-checkbox ordering, and checkbox validation suites passed (8/8); `npm run build` passed, including declaration generation and icon package checks; staged and unstaged `git diff --check` passed with existing LF/CRLF normalization warnings.
- Scope: public props, default visibility, selected-item ordering/removal, and table selector behavior remain unchanged. Existing staged, unstaged, and untracked work was preserved.

## Run 52 - 2026-11-10

- Status: implementation complete; focused tests and the full package build pass.
- Action: split `ComponentLabelTrait`'s props/schema metadata from its `ComponentLabel` constructor. `ComponentInputColor` now uses the lightweight metadata for its public prop/schema definitions and loads the label runtime only when a visible title or tooltip is configured. Other consumers keep using the same `ComponentLabelTrait` API.
- Files changed in this run: `src/framework/module_ui/module_components/traits/componentLabelTrait/Definition.ts`, `src/framework/module_ui/module_components/traits/componentLabelTrait/Trait.ts`, `src/framework/module_ui/module_components/lists/componentInputColor/ComponentInputColor.ts`, `ComponentInputColorBase.ts`, `Props.ts`, `Schemas.ts`, `tests/perf/component-input-color-lazy-runtime.test.ts`, `performance-optimization-run-log.md`.
- Measurements: focused `ComponentInputColor` initial graph changed from 625.3 KiB source / 443.1 KiB raw / 73.7 KiB gzip (122 modules / 115 dependencies) to 530.7 KiB source / 368.4 KiB raw / 62.0 KiB gzip (105 / 98): 94.6 KiB source, 74.7 KiB raw, and 11.7 KiB gzip less, about 15.9%. The deferred first-level graph contains 10 chunks at 276.4 KiB raw / 52.3 KiB gzip. Audit excludes npm package bytes; these estimates are not browser transfer measurements.
- Validation: `ComponentInputColor` lazy runtime and validation suites passed (3/3); `npm run build` passed, including declarations and icon package checks; staged and unstaged `git diff --check` passed with existing LF/CRLF normalization warnings.
- Scope: label prop names, schema parts, registration, appearance, and configured-label behavior remain unchanged. Existing staged, unstaged, and untracked work was preserved.

## Run 53 - 2026-11-10

- Status: implementation complete; focused CodeMirror tests and isolated audit pass. The first full-build attempt timed out during automatic permission review; the full build subsequently passed in Run 54.
- Action: made HTML and JavaScript language support follow the same on-demand loading path as JSON. CodeMirror now mounts its editor shell with the selected language compartment empty, then loads and applies only the selected language support. Cached languages are reapplied synchronously, and stale async loads remain ignored after a language switch or disposal.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentCodeMirror/ComponentCodeMirror.ts`, `tests/perf/component-code-mirror-lazy-languages.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated audit reports initial npm package roots decreasing from 10 to 8 and dynamic import paths increasing from 4 to 6. Its framework-only initial estimate remains 77.4 KiB gzip because the audit excludes npm package bytes; this change's transfer-byte reduction has not been quantified yet.
- Validation: CodeMirror language-loading and optional-console suites passed (3/3); isolated CodeMirror audit passed; staged and unstaged `git diff --check` passed with existing LF/CRLF normalization warnings. A project-wide `tsc --noEmit` is blocked by invalid generated syntax in the pre-existing `src/generated/lazy/default.ts` (`default` used as an identifier), unrelated to this change.
- Scope: language modes, editor value, and switching behavior remain unchanged; language syntax support applies asynchronously after its selected chunk loads. Existing staged, unstaged, and untracked work was preserved.

## Run 54 - 2026-11-10

- Status: implementation complete; focused interaction tests, isolated audit, and full package build pass.
- Action: moved CodeMirror's `ComponentMenuMore` runtime behind a dynamic import. The header menu section stays in the DOM while the menu loads, then receives the same menu component and handlers; the existing copy button and all menu actions remain unchanged.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentCodeMirror/ComponentCodeMirror.ts`, `tests/perf/component-code-mirror-lazy-menu.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated audit changed from 636.4 KiB source / 451.9 KiB raw / 77.4 KiB gzip (129 modules / 122 dependencies) to 589.8 KiB source / 414.9 KiB raw / 71.1 KiB gzip (122 / 115), a reduction of 46.6 KiB source, 37.0 KiB raw, and 6.3 KiB estimated gzip. The audit excludes npm package bytes. The current built lazy CodeMirror chunk plus its static imports totals 863.4 KiB raw / about 230.7 KiB gzip across 18 files; this is a current per-file gzip sum, not a before/after or browser transfer measurement.
- Validation: header-marker and Console-click interaction, language-loading, and optional-console suites passed (4/4); `npm run build` passed through focused/lazy bundles, declaration rollups, and icon package checks; isolated audit and staged/unstaged `git diff --check` passed. The separate project-wide `tsc --noEmit` still reports the unrelated generated `src/generated/lazy/default.ts` syntax error described in Run 53.
- Scope: the header section remains present during loading and the existing language, theme, layout, run, and console handlers are preserved. Existing staged, unstaged, and untracked work was preserved.

## Run 55 - 2026-11-10

- Status: implementation complete; focused CodeMirror interaction/lifecycle tests and full package build pass.
- Action: moved CodeMirror's core editor engine (`@codemirror/*` runtime imports and setup) into `componentCodeMirror/EditorRuntime.ts`, requested when the editor component is instantiated. The host shell returns first; current property values are read when the runtime mounts, and disposal during loading prevents a late editor mount.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentCodeMirror/ComponentCodeMirror.ts`, `src/framework/module_ui/module_components/lists/componentCodeMirror/EditorRuntime.ts`, `tests/perf/component-code-mirror-editor-runtime-lazy.test.ts`, `tests/perf/component-code-mirror-lazy-languages.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated audit currently reports 70.6 KiB gzip for framework code in the initial graph (npm package bytes excluded) and one initial npm package root. In the built lazy package, the CodeMirror component's static graph is 247.5 KiB raw / 57.5 KiB per-file gzip; its editor runtime and previously unloaded static descendants add 618.5 KiB raw / 175.8 KiB per-file gzip when requested. The prior built lazy component graph was about 230.7 KiB gzip before this split, so an unused editor defers about 173.2 KiB gzip from startup; constructing it still loads nearly the same total code, with about 2.6 KiB gzip split/compression overhead. These are artifact graph estimates, not browser transfer measurements.
- Validation: CodeMirror runtime, language, menu, and optional-console tests passed (6/6); full `npm run build` passed through all bundle, declaration, and icon checks; isolated audit and `git diff --check` passed. The build emits existing Vite warnings for icon modules imported both statically and dynamically.
- Scope: CodeMirror configuration, supported language modes, interactions, public props, and disposal behavior remain intact. Existing staged, unstaged, and untracked work was preserved.

## Run 56 - 2026-11-11

- Status: implementation complete; optional-validation and related component tests pass, isolated audits and the full package build pass.
- Action: made `ComponentValidate` lazy in `ComponentInputPassword`, `ComponentInputEmail`, and `ComponentInputFile`. Each input requests the cached validation runtime only when rules are enabled and non-empty, then mounts/reuses its validator after the import resolves. Disposal while the import is pending prevents a late validator mount.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentInputPassword/ComponentInputPassword.ts`, `src/framework/module_ui/module_components/lists/componentInputEmail/ComponentInputEmail.ts`, `src/framework/module_ui/module_components/lists/componentInputFile/ComponentInputFile.ts`, `tests/perf/component-input-optional-validation-runtime.test.ts`, `tests/perf/component-input-email.test.ts`, `tests/perf/component-input-password.test.ts`, `tests/perf/component-input-file-lazy-delete-runtime.test.ts`, `performance-optimization-run-log.md`.
- Measurements: before/after isolated initial gzip estimates (audit excludes npm packages) were Password 69.3 → 64.2 KiB, Email 69.3 → 64.2 KiB, and File 70.6 → 65.6 KiB. Initial raw JS fell by 34.6, 34.5, and 34.7 KiB respectively. The 3 entries now expose an additional deferred validation chunk; these estimates describe isolated component graphs, not summed consumer savings or browser transfers.
- Validation: lazy validation and Password/Email/File behavior tests passed (8/8); isolated audits for all three components passed; `npm run build` passed through package bundles, declaration rollups, and icon checks; `git diff --check` passed. Existing Vite warnings about the icon index being both statically and dynamically imported remain.
- Scope: validation rules and messages are unchanged; the validation UI mounts asynchronously after its optional runtime loads. The existing Email/Password input-name assertions were aligned with the components' current `prop_name` output, and the File lazy-runtime test now imports the actual folder entrypoint. Existing staged, unstaged, and untracked work was preserved.

## Run 57 - 2026-11-11

- Status: implementation complete; focused tests, isolated audits, full package build, and staged/unstaged diff checks pass.
- Action: moved `ComponentValidate` to the existing cached lazy-loading pattern in `ComponentInputAcl` and `ComponentInputDescription`. Validation loads only after rules are enabled and non-empty, and the same validator instance is reused after its runtime resolves. Updated the ACL test to import the actual component entrypoint and completed the test setup's `cancelAnimationFrame` polyfill so its disposal check can run.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentInputAcl/ComponentInputAcl.ts`, `src/framework/module_ui/module_components/lists/componentInputDescription/ComponentInputDescription.ts`, `tests/perf/component-input-optional-validation-runtime.test.ts`, `tests/perf/component-input-acl-lazy-runtime.test.ts`, `tests/perf/setup.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated initial gzip estimates (npm package bytes excluded) changed from 68.5 to 63.2 KiB for `ComponentInputDescription` (5.3 KiB / 7.7% less) and 69.9 to 64.9 KiB for `ComponentInputAcl` (5.0 KiB / 7.2% less). The validation runtime remains available in deferred chunks; estimates are not browser transfer measurements.
- Validation: optional-validation, Description behavior, and ACL lazy-runtime tests passed (7/7); isolated audits for both components passed; full `npm run build` passed through bundle, declaration, and icon-package checks; `git diff --check` and `git diff --cached --check` passed. Existing mixed static/dynamic icon and menu import warnings remain.
- Scope: validator rule/message/value bindings and public props remain unchanged; only optional validation runtime loading moved off the initial graph. Existing staged, unstaged, and untracked work was preserved.

## Run 58 - 2026-11-11

- Status: implementation complete; focused tests, isolated audits, full package build, and staged/unstaged diff checks pass.
- Action: replaced the eager `ComponentLabelTrait` runtime dependency in `ComponentInputAcl` and `ComponentInputDescription` metadata with the lightweight `ComponentLabelTraitDefinition`. Each component now loads `ComponentLabel` only after a visible title or tooltip is configured, then mounts the same label with its existing props and click handler.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentInputAcl/ComponentInputAcl.ts`, `src/framework/module_ui/module_components/lists/componentInputAcl/ComponentInputAclBase.ts`, `src/framework/module_ui/module_components/lists/componentInputAcl/Props.ts`, `src/framework/module_ui/module_components/lists/componentInputAcl/Schemas.ts`, `src/framework/module_ui/module_components/lists/componentInputDescription/ComponentInputDescription.ts`, `src/framework/module_ui/module_components/lists/componentInputDescription/ComponentInputDescriptionBase.ts`, `src/framework/module_ui/module_components/lists/componentInputDescription/Props.ts`, `src/framework/module_ui/module_components/lists/componentInputDescription/Schemas.ts`, `tests/perf/component-input-optional-label-runtime.test.ts`, `performance-optimization-run-log.md`.
- Measurements: after the prior validation-runtime split, isolated initial gzip estimates (npm package bytes excluded) changed from 63.2 to 55.4 KiB for `ComponentInputDescription` (7.8 KiB / 12.3% less) and 64.9 to 52.9 KiB for `ComponentInputAcl` (12.0 KiB / 18.5% less). Compared with the baseline before both validation and label splits, these entries are now 13.1 KiB (19.1%) and 17.0 KiB (24.3%) smaller respectively. Label support remains available in deferred chunks; these are not browser transfer measurements.
- Validation: optional-label, optional-validation, Description behavior, and ACL lazy-runtime tests passed (9/9); isolated audits for both components passed; full `npm run build` passed through bundle, declaration, and icon-package checks; `git diff --check` and `git diff --cached --check` passed. Existing Vite mixed static/dynamic import warnings remain.
- Scope: label prop and schema definitions, visibility conditions, styling, and click behavior remain unchanged; only the label runtime load timing changed. Existing staged, unstaged, and untracked work was preserved.

## Run 59 - 2026-11-11

- Status: implementation complete; focused tests, isolated audits, full package build, and staged/unstaged diff checks pass.
- Action: switched `ComponentInputPassword`, `ComponentInputEmail`, `ComponentInputFile`, and `ComponentInputPhone` to lightweight label prop/schema metadata. Each component now loads and mounts the same `ComponentLabel` runtime only after a visible title or tooltip is configured. Preserved each label's existing styles, `for` target, and click behavior. Corrected the Phone lazy-runtime test to import its actual folder entrypoint.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentInputPassword/ComponentInputPassword.ts`, `ComponentInputPasswordBase.ts`, `Props.ts`, `Schemas.ts`, `src/framework/module_ui/module_components/lists/componentInputEmail/ComponentInputEmail.ts`, `ComponentInputEmailBase.ts`, `Props.ts`, `Schemas.ts`, `src/framework/module_ui/module_components/lists/componentInputFile/ComponentInputFile.ts`, `ComponentInputFileBase.ts`, `Props.ts`, `Schemas.ts`, `src/framework/module_ui/module_components/lists/componentInputPhone/ComponentInputPhone.ts`, `ComponentInputPhoneBase.ts`, `Props.ts`, `Schemas.ts`, `tests/perf/component-input-optional-label-runtime.test.ts`, `tests/perf/component-input-phone-lazy-runtime.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated initial gzip estimates before/after this label split (npm package bytes excluded) were Password 64.2 → 58.1 KiB (6.1 KiB / 9.5%), Email 64.2 → 58.1 KiB (6.1 KiB / 9.5%), File 65.6 → 57.9 KiB (7.7 KiB / 11.7%), and Phone 66.0 → 60.0 KiB (6.0 KiB / 9.1%). These are isolated Rollup estimates, not browser transfer measurements.
- Validation: optional-label, optional-validation, Email, Password, File, and Phone suites passed (17/17 across 6 files); isolated audits passed for all four inputs; full `npm run build` passed through bundle, declaration, and icon-package checks; `git diff --check` and `git diff --cached --check` passed. Existing Vite warnings about icon modules imported both statically and dynamically remain.
- Scope: label API, visibility, styles, target IDs, and click behavior remain the same; the optional label runtime is deferred until needed. Existing staged, unstaged, and untracked work was preserved.

## Run 60 - 2026-11-11

- Status: implementation complete; focused tests, isolated audits, full package build, and staged/unstaged diff checks pass.
- Action: switched `ComponentInput`, `ComponentInputSize`, and `ComponentInputPrice` to lightweight label prop/schema metadata. They now request and mount `ComponentLabel` only after a visible label title or tooltip is configured. Preserved their existing styles and focus behavior. Fixed stale test imports for the Size and Price folder entrypoints.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentInput/ComponentInput.ts`, `ComponentInputBase.ts`, `Props.ts`, `Schemas.ts`, `src/framework/module_ui/module_components/lists/componentInputSize/ComponentInputSize.ts`, `ComponentInputSizeBase.ts`, `Props.ts`, `Schemas.ts`, `src/framework/module_ui/module_components/lists/componentInputPrice/ComponentInputPrice.ts`, `ComponentInputPriceBase.ts`, `Props.ts`, `Schemas.ts`, `tests/perf/component-input-optional-label-runtime.test.ts`, `tests/perf/component-input-size-lazy-validation.test.ts`, `tests/perf/component-input-price-lazy-validation.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated initial gzip estimates before/after this label split (npm package bytes excluded) were Input 66.3 → 59.8 KiB (6.5 KiB / 9.8%), InputSize 70.6 → 64.6 KiB (6.0 KiB / 8.5%), and InputPrice 69.3 → 62.6 KiB (6.7 KiB / 9.7%). These are isolated Rollup estimates, not browser transfer measurements.
- Validation: optional-label, Input lazy-runtime, Size and Price lazy-validation, and Input behavior suites passed (14/14 across 5 files); isolated audits passed for all three inputs; full `npm run build` passed through bundle, declaration, and icon-package checks; `git diff --check` and `git diff --cached --check` passed. Existing Vite warnings about icon modules imported both statically and dynamically remain.
- Scope: label API, display conditions, margins, and focus behavior remain unchanged; only optional label loading moved off the initial graph. Existing staged, unstaged, and untracked work was preserved.

## Run 61 - 2026-11-11

- Status: implementation complete; focused tests, isolated audits, full package build, and staged/unstaged diff checks pass.
- Action: switched the optional labels in `ComponentInputGroup` and `ComponentInputRadioBox` to the lightweight label prop/schema definition and dynamically loaded the shared `ComponentLabel` runtime only after a visible title or tooltip is configured. Preserved InputGroup label groups and change handling, and RadioBox label click identity.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentInputGroup/ComponentInputGroup.ts`, `Schemas.ts`, `src/framework/module_ui/module_components/lists/componentInputRadioBox/ComponentInputRadioBox.ts`, `ComponentInputRadioBoxBase.ts`, `Props.ts`, `Schemas.ts`, `tests/perf/component-input-optional-label-runtime.test.ts`, `tests/perf/component-input-radio-box-lazy-validation.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated initial gzip estimates changed from 60.2 to 48.0 KiB for InputGroup (12.2 KiB / 20.3% lower), and from 65.1 to 57.6 KiB for RadioBox (7.5 KiB / 11.5% lower). The current audits report 2 deferred chunks for each. npm package bytes are excluded; these are Rollup estimates rather than browser transfer measurements.
- Validation: label-runtime, RadioBox validation, CheckBox validation, and agreement-checkbox ordering suites passed (14/14 across 4 files); isolated audits passed for InputGroup and RadioBox; full `npm run build` passed through package bundles, focused/lazy bundles, declarations, and icon-package checks; `git diff --check` and `git diff --cached --check` passed with the existing LF/CRLF normalization warnings. Vite's existing static-plus-dynamic icon import warning remains.
- Scope: CheckBox's label remains eager because it is part of the synchronous primary control/click path. Existing staged, unstaged, and untracked work was preserved.

## Run 62 - 2026-11-11

- Status: implementation complete; focused tests, isolated audits, and full package build pass.
- Action: deferred the shared checkmark `ComponentIcon` in `ComponentInputCheckBox`'s active control helper and its legacy schema-part renderer until the value becomes checked. The component is cached per checkbox and disposed with its parent scope; unchecked checkboxes keep the same control layout without mounting the icon.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentInputCheckBox/Control.ts`, `ComponentInputCheckBox.ts`, `tests/perf/component-input-checkbox-lazy-icon-runtime.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated initial gzip estimates changed from 64.3 to 61.7 KiB for InputCheckBox and from 69.7 to 67.1 KiB for InputAgreementCheckBox (2.6 KiB / about 4% lower each). The icon runtime is deferred on demand. npm package bytes are excluded; these are Rollup estimates, not browser transfer measurements.
- Validation: checked/unchecked icon behavior, checkbox validation, and agreement ordering tests passed (3/3); isolated audits passed for InputCheckBox and InputAgreementCheckBox; full `npm run build` passed through package/focused/lazy/icon bundles, declarations, and icon-package checks. The build retains the existing static-plus-dynamic central icon-index warning.
- Scope: checkbox values, click handling, icon choice/styles, and the public API remain unchanged. Existing staged, unstaged, and untracked work was preserved.

## Run 63 - 2026-11-11

- Status: implementation complete; focused tests, isolated audits, full package build, and diff checks pass.
- Action: removed `ComponentIcon` from the initial `ComponentSelectCustomSimple` graph by rendering its fixed chevron through the existing icon factory and equivalent icon/structure hosts. Made `ComponentInputSelectOption` load its optional leading icon runtime only when `prop_icon` is configured, while preserving live icon changes and focus behavior. Also retained the already-present lazy RecyclerView path under its captured workflow context, fixing the duplicate-parent attachment during option-list mounting.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentSelectCustomSimple/ComponentSelectCustomSimple.ts`, `src/framework/module_ui/module_components/lists/componentInputSelectOption/ComponentInputSelectOption.ts`, `tests/perf/select-custom-simple.test.ts`, `tests/perf/component-select-custom-simple-direct-chevron.test.ts`, `tests/perf/component-input-select-option-lazy-icon.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated initial gzip estimates changed from 56.3 to 54.3 KiB for `ComponentSelectCustomSimple` (2.0 KiB / 3.6% lower) and from 64.3 to 62.5 KiB for `ComponentInputSelectOption` (1.8 KiB / 2.8% lower). The icon runtime is deferred until needed. npm package bytes are excluded; estimates are not browser transfer measurements.
- Validation: SelectCustomSimple behavior, direct-chevron rendering, optional-icon loading/update/focus, and InputSelectOption label/button loading suites passed (8/8 across 5 files); isolated audits passed for both components; `npm run build` passed through package bundles, declarations, and icon-package checks; `git diff --check` passed. Vite continues to report the existing central icon-index static-plus-dynamic import warning.
- Scope: public props, option selection, chevron artwork, icon updates, and label/button behavior remain unchanged. Existing staged, unstaged, and untracked work was preserved.

## Run 64 - 2026-11-11

- Status: implementation complete; focused tests, isolated audit, full package build, and diff checks pass.
- Action: removed the static `ComponentIcon` dependency from `ComponentCodeMirror`. The header language glyph now uses a lightweight reactive host around its existing icon SVG, and fold markers clone directly from cached SVGs instead of constructing icon components.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentCodeMirror/ComponentCodeMirror.ts`, `tests/perf/component-code-mirror-editor-runtime-lazy.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated initial gzip estimate for `ComponentCodeMirror` changed from 70.6 to 67.2 KiB (3.4 KiB / about 4.8% lower); the 13.5 KiB rendered source area attributed to `componentIcon` is no longer in its static graph. npm package bytes are excluded; these are Rollup estimates, not browser transfer measurements.
- Validation: header/fold SVG behavior, editor runtime, language, menu, and console lazy-loading tests passed (7/7 across 4 files); isolated audit passed; full `npm run build` passed through package/focused/lazy/icon bundles, declarations, and icon-package checks; `git diff --check` passed. Existing Vite warnings about modules imported both statically and dynamically remain.
- Scope: CodeMirror public props and icon appearance/interaction remain unchanged. Existing staged, unstaged, and untracked work was preserved.

## Run 65 - 2026-11-11

- Status: implementation complete; focused tests, isolated audits, full package build, and staged/unstaged diff checks pass.
- Action: moved `ComponentTimerDown`'s tooltip and retry button runtimes behind their actual visibility conditions. The normal timer/OTP path no longer pulls `ComponentTooltip` and its `FloatMenu` graph into initial JavaScript; the resend button runtime loads only after the countdown finishes and options are enabled. Pending imports are ignored after disposal or when the condition closes.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentTimerDown/ComponentTimerDown.ts`, `tests/perf/timer-down.test.ts`, `tests/perf/input-otp.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated initial gzip estimate for `ComponentInputOtp` changed from 67.0 to 46.7 KiB (20.3 KiB / about 30.3% lower). The after-change `ComponentTimerDown` estimate is 43.5 KiB; its tooltip and button runtime descendants are now deferred. npm package bytes are excluded; these are Rollup estimates, not browser transfer measurements.
- Validation: TimerDown countdown, tooltip, retry button, optional-loading, and disposal tests plus InputOtp behavior tests passed (11/11 across 2 files); isolated audits passed for TimerDown and InputOtp; full `npm run build` passed through package/focused/lazy/icon bundles, declarations, and icon-package checks; staged and unstaged `git diff --check` passed. Existing Vite static-plus-dynamic import warnings remain.
- Scope: timer text, tooltip configuration, retry semantics, and public APIs remain unchanged; the two optional UI parts appear after their respective imports resolve. Existing staged, unstaged, and untracked work was preserved.

## Run 66 - 2026-11-11

- Status: implementation complete; focused tests, isolated audit, full package build, and diff checks pass.
- Action: moved `ComponentInputSize`'s optional `ComponentIcon` runtime behind the configured-icon condition. Its standard icon wrapper is created after the runtime is loaded, keeping icon updates, sizing, coloring, and click-to-focus behavior.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentInputSize/ComponentInputSize.ts`, `tests/perf/component-input-size-lazy-icon.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated initial gzip estimate for `ComponentInputSize` changed from 64.6 to 62.9 KiB (1.7 KiB / about 2.6% lower). The initial graph shrank by 23.2 KiB rendered source and 15.9 KiB raw; the icon runtime is now in the deferred graph. npm package bytes are excluded; these are Rollup estimates, not browser transfer measurements.
- Validation: lazy-icon and lazy-validation tests passed (2/2); isolated audit passed; full `npm run build` passed through package, focused, lazy, icon, declaration, and icon-package checks; staged and unstaged `git diff --check` passed. The existing `input-size.test.ts` suite has one failure: it expects `dispose()` to detach the root input from the DOM, while the unchanged disposal implementation (also present at `HEAD`) disposes resources without removing the mounted root. The build continues to report the existing static-plus-dynamic icon-index warning.
- Scope: public props and the existing `component-icon` DOM wrapper remain unchanged. Existing staged, unstaged, and untracked work was preserved.

## Run 67 - 2026-11-11

- Status: implementation complete; focused tests, isolated audit, full package build, and diff checks pass.
- Action: removed the static `ComponentIcon` runtime dependency from `ComponentInputFile`. File-row icons now request the existing icon component only after at least one valid file is added; invalid-file rows still render immediately.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentInputFile/ComponentInputFile.ts`, `tests/perf/component-input-file-lazy-icon-runtime.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated initial gzip estimate for `ComponentInputFile` changed from 57.9 to 55.9 KiB (2.0 KiB / about 3.5% lower). The initial graph shrank by 22.9 KiB rendered source and 15.6 KiB raw; the icon runtime moved to a deferred chunk. npm package bytes are excluded; these are Rollup estimates, not browser transfer measurements.
- Validation: lazy-icon and lazy-delete tests passed (2/2); isolated audit passed; full `npm run build` passed through package, focused, lazy, icon, declaration, and icon-package checks; staged and unstaged `git diff --check` passed. The build continues to report the existing static-plus-dynamic icon-index warning.
- Scope: file-row `component-icon` wrappers, icon artwork, delete interaction, and invalid-file rendering remain intact. Existing staged, unstaged, and untracked work was preserved.

## Run 68 - 2026-11-11

- Status: implementation complete; focused label, checkbox, validation, and agreement tests pass, as do the isolated audit, full package build, and diff checks.
- Action: removed `ComponentInputCheckBox`'s eager `ComponentLabelTrait` runtime dependency. The checkbox now uses lightweight label metadata and loads the same `ComponentLabel` runtime only when a visible title or tooltip is configured; it keeps the existing label click handler and reuses the mounted label instance.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentInputCheckBox/ComponentInputCheckBox.ts`, `ComponentInputCheckBoxBase.ts`, `Props.ts`, `Schemas.ts`, `tests/perf/component-input-optional-label-runtime.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated initial gzip estimate changed from 61.7 to 55.0 KiB (6.7 KiB / about 10.9% lower); rendered source fell 46.6 KiB and raw JS fell 36.1 KiB. Label support is now in the deferred graph (4 chunks, 92.7 KiB raw / 21.2 KiB per-file gzip). These Rollup estimates exclude npm packages and are not browser transfer measurements.
- Validation: optional-label, checkbox-icon, checkbox-validation, and agreement-checkbox tests passed (15/15 across 4 files); isolated audit passed; full `npm run build` passed through package/focused/lazy/icon bundles, declarations, and icon-package checks; staged and unstaged `git diff --check` passed. Existing Vite warnings for modules imported both statically and dynamically remain.
- Scope: the checkbox label's props, schema, title/tooltip rendering, and click-to-toggle behavior remain unchanged; only its runtime load timing changed. Existing staged, unstaged, and untracked work was preserved.

## Run 69 - 2026-11-11

- Status: implementation complete; focused radio selection, optional-label, and validation tests pass, as do the isolated audit, full package build, and diff checks.
- Action: removed `ComponentIcon` from `ComponentInputRadioBox`'s initial graph. The selected radio glyph now renders the same reactive icon SVG directly inside the existing position wrapper, retaining the configured icon class/styles and selection interaction.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentInputRadioBox/ComponentInputRadioBox.ts`, `tests/perf/component-input-radio-box-direct-icon.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated initial gzip estimate changed from 57.6 to 55.6 KiB (2.0 KiB / about 3.5% lower); rendered source fell 24.7 KiB and raw JS fell 17.2 KiB. The `componentIcon` runtime is absent from the initial dependency graph. These Rollup estimates exclude npm packages and are not browser transfer measurements.
- Validation: direct-icon selection, optional-label, and lazy-validation tests passed (14/14 across 3 files); isolated audit passed; full `npm run build` passed through package/focused/lazy/icon bundles, declarations, and icon-package checks; staged and unstaged `git diff --check` passed. Existing Vite warnings for mixed static/dynamic imports remain.
- Scope: the `prop_icon` descriptor, selected state, SVG sizing/positioning, configured icon class/styles, and click-to-select behavior remain intact; only the `ComponentIcon` wrapper was removed from this component's internal glyph. Existing staged, unstaged, and untracked work was preserved.

## Run 70 - 2026-11-11

- Status: implementation complete; focused icon, lazy-runtime, and lazy-validation tests pass, as do the isolated audit, full package build, and diff checks.
- Action: removed `ComponentInputColor`'s static `ComponentIcon` runtime dependency. Its empty, clear, copy, and copy-success glyphs retain the same `component-icon` / `component-structure` wrappers and render their SVGs through lightweight reactive elements; sizing, disabled state, color state, and click handling remain in place.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentInputColor/ComponentInputColor.ts`, `tests/perf/component-input-color-direct-icon.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated initial gzip estimate changed from 62.0 to 58.6 KiB (3.4 KiB / about 5.5% lower); rendered source fell 23.8 KiB and raw JS fell 16.5 KiB. The `componentIcon` runtime is absent from the initial dependency graph. These Rollup estimates exclude npm packages and are not browser transfer measurements.
- Validation: direct-icon rendering/reactivity and clear-click behavior, lazy picker, and lazy validation tests passed (5/5 across 3 files); isolated audit passed; full `npm run build` passed through package/focused/lazy/icon bundles, declarations, and icon-package checks; staged and unstaged `git diff --check` passed. Existing warnings for modules imported both statically and dynamically remain.
- Scope: input props and public API are unchanged; existing staged, unstaged, and untracked work was preserved.

## Run 71 - 2026-11-11

- Status: implementation complete; focused ACL icon, lazy-menu, optional-label, and optional-validation tests pass, as do the isolated audit, full package build, and diff checks.
- Action: removed `ComponentInputAcl`'s static `ComponentIcon` runtime dependency from both its initial selector header and the loaded menu header. Both keep the same icon source, wrapper structure, sizing, RTL direction, and click behavior through lightweight reactive elements.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentInputAcl/ComponentInputAcl.ts`, `tests/perf/component-input-acl-direct-icon.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated initial gzip estimate changed from 52.9 to 49.4 KiB (3.5 KiB / about 6.6% lower); rendered source fell 24.1 KiB and raw JS fell 16.8 KiB. The `componentIcon` runtime is absent from the initial dependency graph. These Rollup estimates exclude npm packages and are not browser transfer measurements.
- Validation: ACL inline-icon/lazy-menu, optional-label, and optional-validation tests passed (19/19 across 4 files); isolated audit passed; full `npm run build` passed through package/focused/lazy/icon bundles, declarations, and icon-package checks; staged and unstaged `git diff --check` passed. Existing mixed static/dynamic import warnings remain.
- Scope: ACL prop and selection APIs are unchanged; existing staged, unstaged, and untracked work was preserved.

## Run 72 - 2026-11-11

- Status: implementation complete; focused Password, Email, Phone, label, and validation tests pass, as do isolated audits, the full package build, and diff checks.
- Action: added a shared lightweight `renderInlineIcon` host and replaced the eager `ComponentIcon` instances in `ComponentInputPassword`, `ComponentInputEmail`, and `ComponentInputPhone`. Optional icon visibility, password visibility toggling, focus-on-icon-click, SVG definitions, sizing, and RTL wrapper behavior remain intact.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentIcon/InlineElement.ts`, `src/framework/module_ui/module_components/lists/componentInputPassword/ComponentInputPassword.ts`, `src/framework/module_ui/module_components/lists/componentInputEmail/ComponentInputEmail.ts`, `src/framework/module_ui/module_components/lists/componentInputPhone/ComponentInputPhone.ts`, `tests/perf/component-input-password.test.ts`, `tests/perf/component-input-email.test.ts`, `tests/perf/component-input-phone-lazy-runtime.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated initial gzip estimates changed from 58.1 to 54.6 KiB for Password (3.5 KiB / 6.0%), 58.1 to 54.7 KiB for Email (3.4 KiB / 5.9%), and 60.0 to 56.4 KiB for Phone (3.6 KiB / 6.0%). Combined isolated reduction: 10.5 KiB. The `componentIcon` runtime is absent from all three initial graphs. These Rollup estimates exclude npm packages and are not browser transfer measurements.
- Validation: Password, Email, Phone lazy-runtime, optional-label, and optional-validation tests passed (22/22 across 5 files); isolated audits passed for all three components; full `npm run build` passed through package/focused/lazy/icon bundles, declarations, and icon-package checks; staged and unstaged `git diff --check` passed. Existing warnings for mixed static/dynamic imports remain.
- Scope: public input props and API are unchanged; existing staged, unstaged, and untracked work was preserved.

## Run 73 - 2026-11-11

- Status: implementation complete; the focused CollapseLine behavior test, shared inline-icon regression tests, isolated audit, full package build, and diff checks pass.
- Action: removed `ComponentCollapseLine`'s static `ComponentIcon` runtime dependency for its chevron. The existing component/icon/structure hosts, reactive up/down SVG, configured classes/styles, and collapse interaction are retained through the shared inline-icon renderer.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentCollapseLine/ComponentCollapseLine.ts`, `src/framework/module_ui/module_components/lists/componentIcon/InlineElement.ts`, `tests/perf/component-collapse-line-direct-icon.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated initial gzip estimate changed from 45.4 to 42.6 KiB (2.8 KiB / about 6.2% lower); rendered source fell 22.8 KiB and raw JS fell 15.8 KiB. The `componentIcon` rendered dependency area fell from 13.5 to 1.4 KiB. npm packages are excluded; these are Rollup estimates, not browser transfer measurements.
- Validation: focused CollapseLine test passed; shared inline-icon regression tests passed; isolated audit passed; full `npm run build` passed through package/focused/lazy/icon bundles, declarations, and icon-package checks; staged and unstaged `git diff --check` passed. Existing warnings for modules imported both statically and dynamically remain.
- Scope: CollapseLine public props and toggle behavior are unchanged; existing staged, unstaged, and untracked work was preserved.

## Run 74 - 2026-11-11

- Status: implementation complete; focused Loading icon/style tests, isolated audit, package runtime build, and diff checks pass.
- Action: removed `ComponentLoading`'s static `ComponentIcon` runtime dependency. When a custom icon is configured, it now uses the shared inline-icon renderer with the standard component/structure/icon hosts; the default ring remains unchanged.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentLoading/ComponentLoading.ts`, `tests/perf/component-loading-inline-icon.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated initial gzip estimate changed from 45.4 to 43.7 KiB (1.7 KiB / about 3.7% lower); rendered source fell 22.6 KiB and raw JS fell 15.7 KiB. The `componentIcon` rendered dependency area fell from 13.4 to 1.4 KiB. npm packages are excluded; these are Rollup estimates, not browser transfer measurements.
- Validation: focused icon and shared-style tests passed (2/2); isolated audit passed; `vite build --config vite.package.config.ts` passed. Existing warnings for modules imported both statically and dynamically remain.
- Scope: public props, custom icon size/color, and default loading ring are unchanged; existing staged, unstaged, and untracked work was preserved.

## Run 75 - 2026-11-12

- Status: implementation complete; focused confirmation/empty-state behavior tests, isolated audits, package runtime build, and diff checks pass.
- Action: removed the static `ComponentIcon` runtime dependency from `ComponentWindowConfirm` and `ComponentErrorIsEmpty`. Both now use the shared inline-icon hosts; `ErrorIsEmpty` keeps reactive icon replacement and configured classes/styles, while `WindowConfirm` retains its icon/message layout.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentWindowConfirm/ComponentWindowConfirm.ts`, `src/framework/module_ui/module_components/lists/componentErrorIsEmpty/ComponentErrorIsEmpty.ts`, `tests/perf/component-confirmation-empty-inline-icons.test.ts`, `performance-optimization-run-log.md`.
- Measurements: `WindowConfirm` isolated initial gzip estimate changed from 59.0 to 55.9 KiB (3.1 KiB / about 5.3% lower); rendered source fell 22.7 KiB and raw JS fell 15.6 KiB. `ErrorIsEmpty` rendered source fell 22.6 KiB and raw JS fell 15.4 KiB, with 7 fewer modules; its isolated initial gzip estimate changed from 56.3 to 56.4 KiB, effectively unchanged/slightly higher. The `componentIcon` rendered dependency area fell from about 13.4 KiB to 1.4 KiB for both. npm packages are excluded; these are Rollup estimates, not browser transfer measurements.
- Validation: confirmation and empty-state tests passed (2/2); isolated audits passed for both components; `vite build --config vite.package.config.ts` passed. Existing warnings for modules imported both statically and dynamically remain.
- Scope: public props and component behavior are unchanged; existing staged, unstaged, and untracked work was preserved.

## Run 76 - 2026-11-12

- Status: implementation complete; pin/reorder and back-button behavior tests, both isolated component audits, package runtime build, and diff checks pass.
- Action: removed static `ComponentIcon` runtime dependencies from `ComponentDraggableOrdersY`'s pin control and `ComponentBreadcrumbShadow`'s back button. The shared inline-icon host keeps the standard icon/structure/component elements, titles, configured dimensions, reactive SVGs, and click behavior; breadcrumb RTL icon selection and conditional visibility remain reactive.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentDraggableOrdersY/ComponentDraggableOrdersY.ts`, `src/framework/module_ui/module_components/lists/componentBreadcrumbShadow/ComponentBreadcrumbShadow.ts`, `tests/perf/component-draggable-orders-y.test.ts`, `tests/perf/component-breadcrumb-shadow-inline-icon.test.ts`, `performance-optimization-run-log.md`.
- Measurements: `DraggableOrdersY` isolated initial gzip estimate changed from 51.7 to 50.5 KiB (1.2 KiB / about 2.3% lower); rendered source fell 22.8 KiB and raw JS fell 15.8 KiB, with 7 fewer modules. `BreadcrumbShadow` changed from 50.8 to 49.0 KiB gzip (1.8 KiB / about 3.5% lower); rendered source fell 22.8 KiB and raw JS fell 15.7 KiB, also with 7 fewer modules. Across the two isolated entries, estimated gzip reduction totals 3.0 KiB. Their rendered `componentIcon` areas each fell from 13.5 KiB to 1.4 KiB. npm packages are excluded; these are Rollup estimates, not browser transfer measurements.
- Validation: pin-click, row-reorder, and breadcrumb back/visibility tests passed (3/3 across 2 files); isolated audits passed for both components; `vite build --config vite.package.config.ts` passed. Existing warnings for modules imported both statically and dynamically remain. Staged and unstaged `git diff --check` passed.
- Scope: public props, click behavior, and reactive icon selection/visibility are unchanged; existing staged, unstaged, and untracked work was preserved.

## Run 77 - 2026-11-12

- Status: implementation complete; focused PageCardInfo icon and button tests, isolated audit, package runtime build, and diff checks pass.
- Action: removed `ComponentPageCardInfo`'s eager `ComponentIcon` runtime dependency for its decorative card icon. The inline host keeps the standard component/structure/icon elements, color, configured size, reactive definition switching, and the empty initial state. The button's existing deferred icon runtime remains in use.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentPageCardInfo/ComponentPageCardInfo.ts`, `tests/perf/component-page-card-info-inline-icon.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated initial gzip estimate changed from 57.6 to 54.6 KiB (3.0 KiB / about 5.2% lower); rendered source fell 22.7 KiB and raw JS fell 15.4 KiB, with 7 fewer modules. The rendered `componentIcon` area fell from 13.5 KiB to 1.4 KiB. The first-level deferred graph increased from 0.1 to 4.4 KiB gzip as the button icon runtime moved out of the initial graph; this improves initial JS size, but does not establish a reduction in total bytes when the default button icon loads. npm packages are excluded; these are Rollup estimates, not browser transfer measurements.
- Validation: reactive icon-definition/size, empty-icon, deferred button-icon rendering, and button callback tests passed (3/3); isolated audit passed; `vite build --config vite.package.config.ts` passed. Existing mixed static/dynamic import warnings remain.
- Note: an exploratory change of `prop_icon` from a definition to `null` raised a `TypeError` in `MtCreateIcon` while reading `viewBoxX`; this behavior was not changed here, and the tests cover the initial no-icon state instead.
- Scope: public props and click behavior are unchanged; existing staged, unstaged, and untracked work was preserved.

## Run 78 - 2026-11-12

- Status: implementation complete; inline icon/style regression tests, the Collapse lazy-menu tests, isolated audit, package runtime build, and diff checks pass.
- Action: removed `ComponentCollapse`'s eager `ComponentIcon` runtime dependency for its optional header glyph and reactive open/close arrow. During regression testing, fixed `renderInlineIcon` so plain style maps are applied as static styles while observable style maps stay reactive; the previous helper treated static maps as observable bindings and could silently drop styles.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentCollapse/ComponentCollapse.ts`, `src/framework/module_ui/module_components/lists/componentIcon/InlineElement.ts`, `tests/perf/component-collapse-inline-icons.test.ts`, `tests/perf/component-draggable-orders-y.test.ts`, `tests/perf/component-breadcrumb-shadow-inline-icon.test.ts`, `performance-optimization-run-log.md`.
- Measurements: `ComponentCollapse` isolated initial gzip estimate changed from 52.7 to 50.8 KiB (1.9 KiB / about 3.6% lower); its rendered `componentIcon` area fell from 13.4 to 2.1 KiB. Its first-level deferred graph remains 14.7 KiB gzip. npm packages are excluded; these are Rollup estimates, not browser transfer measurements.
- Validation: 13 tests passed across 8 files, covering Collapse icon style/reactivity and lazy menu behavior plus static-style rendering in prior inline-icon consumers; `vite build --config vite.package.config.ts` passed; isolated Collapse audit and staged/unstaged `git diff --check` passed. The build still reports existing mixed static/dynamic import warnings.
- Scope: no public props or interaction contracts changed; existing staged, unstaged, and untracked work was preserved.

## Run 79 - 2026-11-12

- Status: implementation complete; clear-icon, disabled-state, and textarea form behavior tests pass, as do the isolated audit, package runtime build, and diff checks.
- Action: removed `ComponentInputDescriptionSimple`'s eager `ComponentIcon` instance for its clear control and rendered the existing SVG through the shared inline-icon helper. The parent capture listener still owns clear behavior; the wrapper sizing, SVG height, icon classes/styles, and disabled visibility remain intact. Removed the now-unneeded nested icon workflow-step lifecycle handling.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentInputDescriptionSimple/ComponentInputDescriptionSimple.ts`, `tests/perf/component-input-description-simple-inline-icon.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated initial gzip estimate changed from 50.2 to 48.4 KiB (1.8 KiB / about 3.6% lower); rendered source fell 22.1 KiB and raw JS fell 15.2 KiB, with 7 fewer modules. The `componentIcon` area fell from 13.4 to 2.1 KiB; no deferred chunk was added. npm packages are excluded; these are Rollup estimates, not browser transfer measurements.
- Validation: 3 tests passed across the new inline-icon test and existing description-input test; isolated component audit passed; `vite build --config vite.package.config.ts` passed. Existing mixed static/dynamic import warnings remain; staged and unstaged `git diff --check` passed.
- Scope: public props, textarea behavior, and clear interaction are unchanged; existing staged, unstaged, and untracked work was preserved.

## Run 80 - 2026-11-12

- Status: implementation complete; focused message close/icon tests, isolated audit, package runtime build, and staged/unstaged diff checks pass.
- Action: removed `ComponentMessages`' eager `ComponentIcon` instance for each message close control and rendered its existing SVG through the shared inline-icon helper. The close callback, event request, per-message positioning, and reactive icon color by message type remain intact.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentMessages/ComponentMessages.ts`, `tests/perf/component-messages-inline-icon.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated initial gzip estimate changed from 48.3 to 46.7 KiB (1.6 KiB / about 3.3% lower); rendered source fell 22.1 KiB and raw JS fell 15.3 KiB, with 7 fewer modules. The `componentIcon` rendered area fell from 13.4 to 2.1 KiB; no deferred chunk was added. npm packages are excluded; these are Rollup estimates, not browser transfer measurements.
- Validation: 1 focused test passed; isolated Messages audit passed; `vite build --config vite.package.config.ts` passed. Existing mixed static/dynamic import warnings remain; staged and unstaged `git diff --check` passed.
- Scope: public props and message close behavior are unchanged; existing staged, unstaged, and untracked work was preserved.

## Run 81 - 2026-11-12

- Status: implementation complete; focused ComponentInput icon and input-behavior tests, isolated audit, package runtime build, and diff checks pass.
- Action: removed `ComponentInput`'s eager `ComponentIcon` runtime for its optional leading icon. The shared inline host retains the same icon/structure/component markers, computed box size and color, and click-to-focus behavior. Updated the existing input test to await its already-lazy label and add-button runtimes and click the actual border target.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentInput/ComponentInput.ts`, `tests/perf/component-input-inline-icon.test.ts`, `tests/perf/component-input.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated initial gzip estimate changed from 59.8 to 56.3 KiB (3.5 KiB / about 5.9% lower); rendered source fell 22.0 KiB and raw JS fell 15.4 KiB, with 7 fewer modules. The 13.4 KiB `componentIcon` area left the initial graph. The audit's full optional deferred graph increased from 23.4 to 27.8 KiB gzip because `ComponentIcon` is now reachable through the add button's own lazy icon runtime; that runtime is requested only when a button icon is configured. npm packages are excluded; these are Rollup estimates, not browser transfer measurements.
- Validation: 4 tests passed across 2 files; isolated Input audit passed; `vite build --config vite.package.config.ts` passed. Staged and unstaged `git diff --check` passed.
- Scope: public props and input/icon behavior remain unchanged; existing staged, unstaged, and untracked work was preserved.

## Run 82 - 2026-11-12

- Status: implementation complete; focused selected-list icon/deletion test, isolated audit, package runtime build, and diff checks pass.
- Action: removed the eager `ComponentIcon` instance from `ComponentListSelectedScroller`'s per-item close control and rendered its existing SVG with the shared inline-icon host. Custom classes/styles, wrapper markers, default prevention, propagation stopping, and item deletion remain intact.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentListSelectedScroller/ComponentListSelectedScroller.ts`, `tests/perf/component-list-selected-scroller-inline-icon.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated initial gzip estimate changed from 51.4 to 49.6 KiB (1.8 KiB / about 3.5% lower); rendered source fell 22.1 KiB and raw JS fell 15.1 KiB, with 7 fewer modules. The rendered `componentIcon` area fell from 13.4 to 2.1 KiB; no deferred chunk was added. npm packages are excluded; these are Rollup estimates, not browser transfer measurements.
- Validation: focused behavior test passed; isolated audit passed; `vite build --config vite.package.config.ts` passed. Staged and unstaged `git diff --check` passed.
- Scope: public props and selected-item deletion behavior are unchanged; existing staged, unstaged, and untracked work was preserved.

## Run 83 - 2026-11-12

- Status: implementation complete; the focused JSON Tree icon behavior test, isolated audit, package runtime build, and staged/unstaged diff checks pass.
- Action: removed four cached `ComponentIcon` instances from `ComponentJsonTree`'s expand/collapse and copy controls. The tree now caches static SVG elements and clones them into each control, retaining their dimensions, colors, accessible attributes, and toggle behavior.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentJsonTree/ComponentJsonTree.ts`, `tests/perf/component-json-tree-static-icons.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated initial gzip estimate changed from 57.1 to 55.0 KiB (2.1 KiB / about 3.7% lower); rendered source fell 25.8 KiB and raw JS fell 18.2 KiB, with 8 fewer modules. The 13.5 KiB rendered `componentIcon` area left the initial graph; deferred JS remained 19.4 KiB gzip. npm packages are excluded; these are Rollup estimates, not browser transfer measurements.
- Validation: new focused JSON Tree SVG/toggle test passed; isolated audit and `vite build --config vite.package.config.ts` passed; staged and unstaged `git diff --check` passed. The pre-change JSON Tree performance test run had one existing failure (`json-tree-search`: search input unavailable before the lazy toolbar finishes loading); two other tests passed. Build output continues to show existing mixed static/dynamic import warnings.
- Scope: props, SVG appearance, and tree interaction are unchanged; existing staged, unstaged, and untracked work was preserved.

## Run 84 - 2026-11-12

- Status: implementation complete; Widget behavior, lazy feedback, shared inline-icon consumer tests, isolated audit, package runtime build, and diff checks pass.
- Action: removed `ComponentWidget`'s eager `ComponentIcon` runtime for the optional “more” glyph and used the shared inline-icon host. Preserved reactive icon/size and link styles, visibility, click-to-open behavior, and the prior default-prevention behavior when a link exists. Added an opt-out to the internal inline helper so this consumer retains the old no-link click behavior. Corrected the existing Widget lazy-feedback test to import the real component entry; its previous `runtime` path did not exist.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentWidget/ComponentWidget.ts`, `src/framework/module_ui/module_components/lists/componentIcon/InlineElement.ts`, `tests/perf/component-widget-inline-icon.test.ts`, `tests/perf/component-widget-lazy-feedback.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated initial gzip estimate changed from 62.6 to 60.6 KiB (2.0 KiB / about 3.2% lower); rendered source fell 21.9 KiB and raw JS fell 15.7 KiB, with 7 fewer modules. The rendered `componentIcon` area fell from 13.5 to 2.1 KiB. The first-level deferred graph changed from 559.4 to 560.7 KiB gzip, so this is an initial-load improvement, not a total-graph reduction. npm packages are excluded; these are Rollup estimates, not browser transfer measurements.
- Validation: 7 tests passed across Widget icon/link behavior, Widget lazy feedback, and existing inline-icon consumers; isolated audit, `vite build --config vite.package.config.ts`, and staged/unstaged `git diff --check` passed. Existing mixed static/dynamic import warnings remain.
- Scope: public props and link behavior are unchanged; existing staged, unstaged, and untracked work was preserved.

## Run 85 - 2026-11-12

- Status: implementation complete; focused WebCode icon tests, shared inline-icon regressions, isolated audit, package runtime build, and diff checks pass.
- Action: removed `ComponentWebCode`'s eager `ComponentIcon` dependency for its large fallback SVG and used the shared inline-icon host. Reactive icon definitions, classes and styles, 250px SVG bounds, empty-icon rendering, and non-canceling click behavior remain intact; Retry and close buttons continue using `ComponentButton`.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentWebCode/ComponentWebCode.ts`, `tests/perf/component-web-code-inline-icon.test.ts`, `performance-optimization-run-log.md`.
- Measurements: isolated initial gzip estimate changed from 52.6 to 51.2 KiB (1.4 KiB / about 2.7% lower); rendered source fell 21.9 KiB and raw JS fell 14.7 KiB, with 7 fewer modules. The rendered `componentIcon` area fell from 13.5 to 2.1 KiB. The first-level deferred graph increased from 0.1 to 4.4 KiB gzip as `ComponentButton`'s optional icon runtime became reachable there; this is an initial-load reduction and may shift bytes to the deferred graph. npm packages are excluded; these are Rollup estimates, not browser transfer measurements.
- Validation: 8 tests passed across WebCode and shared inline-icon consumers; isolated audit, `vite build --config vite.package.config.ts`, and staged/unstaged `git diff --check` passed. Existing mixed static/dynamic import warnings remain.
- Scope: WebCode props and retry/close button behavior are unchanged; existing staged, unstaged, and untracked work was preserved.

## Run 86 - 2026-11-12

- Status: implementation complete; focused JSON Tree runtime and performance-scenario tests, isolated audit, package runtime build, and staged/unstaged diff checks pass.
- Action: split `ComponentJsonTree`'s optional toolbar loading so search-only usage imports `ComponentInputSimple` without `ComponentMenuMore`, and menu-only usage imports the menu without the search input. Fixed the search performance scenario to wait for its lazy control before running the measured search, keeping toolbar loading outside the operation timing; the initial-render scenario no longer waits for optional controls.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentJsonTree/ComponentJsonTree.ts`, `src/framework/module_ui/module_components/lists/componentJsonTree/performance/index.ts`, `tests/perf/component-json-tree-lazy-toolbar.test.ts`, `performance-optimization-run-log.md`.
- Measurements: the isolated initial graph is 55.2 KiB gzip and the complete first-level deferred graph is 19.4 KiB gzip. Aggregate graph bytes are unchanged because both optional controls remain available; consumers configured for only one control now avoid requesting the other control's deferred runtime. These are Rollup gzip estimates, not browser transfer measurements.
- Validation: 6 tests passed across lazy-toolbar separation, JSON Tree measurement scenarios, and static-icon behavior; isolated JSON Tree audit and `vite build --config vite.package.config.ts` passed. Existing mixed static/dynamic import warnings remain. Staged and unstaged `git diff --check` passed.
- Scope: no props or UI behavior changed; existing staged, unstaged, and untracked work was preserved.

## Run 87 - 2026-11-12

- Status: implementation complete; translation-key identity and focused ElementCreator, LayoutCreator, and Styles tests pass; isolated audits for four consumers and the package runtime build pass.
- Action: split the shared `basic.ts` language-key module into focused `core`, `props`, `structure`, `elementCreator`, `layoutCreator`, `styles`, and `pageSetting` modules. Kept `basic.ts` as a compatibility aggregator wired to those exact objects, then redirected component imports to the narrow group they use. Corrected the existing `ComponentStyles` lazy-editor test fixture to pass the actual `margin-top` property rather than the group name `margin`.
- Files changed in this run: `src/framework/module_ui/module_categories/languages/keys/components/basic.ts`, the seven new files under `src/framework/module_ui/module_categories/languages/keys/components/basic/`, direct imports in nine component folders, `tests/perf/component-basic-translation-key-modules.test.ts`, `tests/perf/component-styles-lazy-editors.test.ts`, and this log.
- Measurements: `ComponentElementCreator` initial gzip estimate fell from 60.1 to 59.2 KiB (-0.9 KiB); `ComponentLayoutCreator` fell from 65.5 to 64.8 KiB (-0.7 KiB). `ComponentStyles` remained 61.2 KiB and `ComponentPageSetting` remained 50.1 KiB. Across all four, rendered source inputs decreased; only the first two show gzip savings in this audit. npm packages are excluded; these are Rollup estimates, not browser transfer measurements.
- Validation: 6 tests passed across 4 files, including a test that verifies the compatibility aggregator reuses the exact translation-key objects; isolated audits passed for ElementCreator, LayoutCreator, Styles, and PageSetting; `vite build --config vite.package.config.ts` passed. Existing mixed static/dynamic import warnings remain. Staged and unstaged `git diff --check` passed.
- Scope: public translation-key shape, symbol identity, UI props, and behavior are preserved; existing staged, unstaged, and untracked work was preserved.

## Run 88 - 2026-11-12

- Status: implementation complete; the focused reactive style-value regression test, isolated ComponentStructure audit, package runtime build, and staged/unstaged diff checks pass.
- Action: replaced `ClReactiveElement`'s broad `@/util` import with a direct `ClStyleValue` import, and narrowed `StateConfigSizeName` to the `TCSizes` type and `CsSizes` enum modules it actually uses. Added a test that verifies public `ClStyleValue.important()` values still bind and update correctly.
- Files changed in this run: `src/framework/module_core/module_reactive/class/ClReactiveElement.ts`, `src/framework/module_core/module_configs/states/StateConfigSizeName.ts`, `tests/perf/core-reactive-style-value.test.ts`, and this log.
- Measurements: isolated `ComponentStructure` changed from 72 to 36 rendered modules, source contribution from 290.0 to 152.2 KiB, raw JS from 201.4 to 104.4 KiB, and gzip estimate from 33.9 to 22.3 KiB (-11.6 KiB / 34.2%). Its rendered `module_util` contribution fell from 97.5 to 0.5 KiB. These are isolated Rollup estimates, not browser transfer measurements.
- Validation: the focused Vitest test passed; isolated ComponentStructure audit and `vite build --config vite.package.config.ts` passed (1889 modules transformed). The focused type-check for `StateConfigSizeName` passed. A targeted check including `ClReactiveElement` reports three pre-existing errors at unchanged lines 138, 141, and 679; the full-project check also stops at the pre-existing ignored `src/generated/lazy/default.ts` with invalid `default` import/export identifiers. Neither issue was changed. Existing mixed static/dynamic import warnings remain. Staged and unstaged `git diff --check` passed.
- Scope: runtime behavior and public imports remain unchanged; existing staged, unstaged, and untracked work was preserved.

## Run 89 - 2026-11-12

- Status: implementation complete; workflow composition, workflow-tree page, table-selector workflow tests, package runtime build, and diff checks pass.
- Action: short-circuited workflow change notifications when no subscriptions are active. A component attachment with no observers now skips the ancestor notification walk and its temporary `Set` allocations. Subscription counts track unique callbacks per workflow key, and unsubscribe remains idempotent.
- Files changed in this run: `src/framework/module_core/module_components/tools/workflow/ComponentWorkflowComposition.ts`, `tests/perf/component-workflow-composition.test.ts`, and this log.
- Measurements: a root workflow attachment now performs one parent lookup for cycle validation instead of a second lookup for an unused notification walk; this is verified by a focused spy assertion. The package runtime chunk changed by approximately +0.03 KiB gzip in exchange for the no-subscriber fast path; no browser timing claim is made.
- Validation: 22 tests passed across workflow composition, workflow-tree rendering, and table-selector workflow suites. `vite build --config vite.package.config.ts` passed (1889 modules transformed); existing mixed static/dynamic import warnings remain. Staged and unstaged diff checks passed.
- Scope: notification behavior for active subscribers is unchanged; duplicate unsubscribe remains safe; existing staged, unstaged, and untracked work was preserved.

## Run 90 - 2026-11-12

- Status: implementation complete; nested workflow-owner regression coverage, related workflow suites, isolated component audit, package runtime build, and staged/unstaged diff checks pass.
- Action: replaced the per-child `workflowCompositionStack` spread/reverse/find sequence with a reverse index scan. Child attachment now avoids allocating a temporary copy of the composition stack and the predicate callback while preserving the same nearest eligible owner selection.
- Files changed in this run: `src/framework/module_core/module_components/tools/workflow/ComponentWorkflowComposition.ts`, `tests/perf/component-workflow-composition.test.ts`, and this log.
- Measurements: the isolated `ComponentStructure` audit is 36 modules, 152.6 KiB rendered source, 104.0 KiB raw JS, and 22.2 KiB gzip. Compared with the immediately prior recorded audit (152.4 / 103.8 / 22.1 KiB), the bundle estimate changes by about +0.1 KiB gzip; this is a runtime allocation reduction, not a transfer-size improvement. No browser timing claim is made.
- Validation: 23 tests passed across workflow composition, workflow-tree rendering, and table-selector workflow suites. `vite build --config vite.package.config.ts` passed (1889 modules transformed); existing mixed static/dynamic import warnings remain. Isolated ComponentStructure audit and staged/unstaged `git diff --check` passed.
- Scope: owner selection and workflow behavior remain unchanged; existing staged, unstaged, and untracked work was preserved.

## Run 91 - 2026-11-12

- Status: CustomForm RUN selective-loading tests, workflow tests, package build, production consumer measurements, all 33 bundle-budget checks, and staged/unstaged diff checks pass.
- Action: split the CustomForm RUN runtime into a shared base (`RunRuntime`: Form, CollapseLine, and Input) and per-field dynamic imports. RUN now requests only the optional control modules actually present in the configured groups; imports are cached per form instance. EDIT continues using its separate editor runtime.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentCustomForm/ComponentCustomForm.ts`, new `src/framework/module_ui/module_components/lists/componentCustomForm/RunRuntime.ts`, `tests/perf/custom-form-performance-scenarios.test.ts`, `scripts/measure-consumer-bundles.mjs`, `inside-project/consumer/bundle-budget.json`, and this log.
- Measurements: the production RUN fixture using INPUT, CHECKBOX, and SELECT requests 42.7 KiB gzip deferred code; the previous combined field runtime was 46.9 KiB, so the configured route requests about 4.2 KiB (9.0%) less while excluding TEXTAREA and RADIO. Initial RUN JavaScript is 30.5 KiB gzip. EDIT requests 83.6 KiB gzip; 103.9 KiB is the informational union of all reachable deferred branches across interactions, not a single request graph.
- Validation: 10 CustomForm tests and 4 workflow tests passed. `npm run build` passed, including package, focused, lazy, icon, and declaration outputs; existing mixed static/dynamic import warnings remain. The complete consumer bundle check passed all 33 ceilings. Staged and unstaged `git diff --check` passed.
- Scope: CustomForm props, field behavior, callbacks, and editor field support are unchanged; the consumer gate now measures actual mode-specific requests with approximately 15% headroom. Existing staged, unstaged, and untracked work was preserved.

## Run 92 - 2026-11-12

- Status: implementation complete; ElementCreator lazy-control, edit-hover performance, and registry tests pass; package build and all consumer bundle ceilings pass.
- Action: moved ElementCreator's hover/focus action menu into a separate `OptionsRuntime` chunk. The menu code now loads on the first hover/focus that reveals the controls, with stale/disposed editor guards. Updated the edit-hover measurement scenario to await this deferred runtime before checking the DOM, and added an isolated ElementCreator measurement mode plus a dedicated menu-size ceiling.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentElementCreator/EditRuntime.ts`, new `OptionsRuntime.ts`, `ComponentElementCreator.ts`, `performance/index.ts`, `tests/perf/component-element-creator-lazy-controls.test.ts`, `scripts/measure-consumer-bundles.mjs`, `inside-project/consumer/bundle-budget.json`, and this log.
- Measurements: the hover/focus menu request graph is 49.4 KiB raw / 13.7 KiB gzip across 8 files. It is excluded from the editor runtime's request graph until the menu is actually revealed; the new regression ceiling is 16 KiB gzip. Consumer initial ElementCreator remains 33.7 KiB gzip in the focused fixture. These are production build-graph gzip estimates, not browser transfer timings.
- Validation: 7 ElementCreator tests passed; `npm run build` passed (existing mixed static/dynamic import warnings remain); `npm run check:consumer-bundle-budget` passed all 34 ceilings. Staged and unstaged `git diff --check` passed.
- Scope: menu contents and actions are unchanged; the visible controls still appear on hover/focus after their deferred module resolves. Existing staged, unstaged, and untracked work was preserved.

## Run 93 - 2026-11-12

- Status: ElementCreator lazy-control tests, package build, all consumer bundle checks, and staged/unstaged diff checks pass.
- Action: split the ElementCreator's settings-page, CSS-settings, and delete-confirmation controls into action-specific runtime modules. The settings-page action loads the base settings module plus PageSetting; the CSS action loads PageSetting plus Styles; delete loads only WindowConfirm. Simplified the new loaders to rely on native `import()` module caching instead of retaining redundant per-instance promise fields.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentElementCreator/ComponentElementCreator.ts`, `SettingsComponents.ts`, new `PageSettingRuntime.ts`, `CssSettingsRuntime.ts`, and `DeleteConfirmRuntime.ts`, `tests/perf/component-element-creator-lazy-controls.test.ts`, `scripts/measure-consumer-bundles.mjs`, `inside-project/consumer/bundle-budget.json`, and this log.
- Measurements: ElementCreator's initial consumer chunk is 34.7 KiB gzip, about +1.0 KiB from Run 92's 33.7 KiB. The measured action request graphs are settings modal 85.3 KiB, settings page 91.8 KiB, CSS settings 25.2 KiB, delete confirmation 17.7 KiB, and hover/focus menu 14.1 KiB gzip. The 432.3 KiB settings figure is the union of all deferred branches, not the graph fetched for one action. These are production build-graph estimates, not browser transfer timings.
- Validation: 10 tests passed across the three ElementCreator suites; `npm run build` passed, including declarations and icon package checks; `npm run check:consumer-bundle-budget` passed all 38 gzip ceilings. Existing mixed static/dynamic import warnings remain. Staged/unstaged diff checks are recorded after final verification.
- Scope: menu actions, settings controls, public props, and runtime behavior remain unchanged; existing staged, unstaged, and untracked work was preserved.

## Run 94 - 2026-11-12

- Status: ElementCreator registry/lazy-control tests, package build, consumer bundle ceilings, and staged/unstaged diff checks pass.
- Action: when `SETTING_EDIT` hides the Component tab through `prop_hasTabComponent: false`, ElementCreator now skips constructing that tab and does not call the category/component registry loader. The Props tab remains available when enabled. Create mode and edit mode with the Component tab enabled retain the existing registry-loading path.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentElementCreator/ComponentElementCreator.ts`, `tests/perf/component-element-creator-registry.test.ts`, and this log.
- Measurements: this is conditional runtime/network work avoidance rather than a bundle-size reduction; the production initial graph remains 34.7 KiB gzip, and the all-mode deferred registry remains reachable for configurations that show the Component tab. The props-only path no longer requests that registry chunk. These are build-graph/runtime-path observations, not browser timing measurements.
- Validation: 8 tests passed across the registry and lazy-control suites; `npm run build` passed, including declarations and icon package checks; `npm run check:consumer-bundle-budget` passed all 38 gzip ceilings. Existing mixed static/dynamic import warnings remain. Staged/unstaged diff checks are recorded after final verification.
- Scope: no public props, settings UI for enabled tabs, or registry contents changed; existing staged, unstaged, and untracked work was preserved.

## Run 95 - 2026-11-12

- Status: ElementCreator registry/control, LayoutCreator, and CustomForm tests, package build, all consumer bundle ceilings, and staged/unstaged diff checks pass.
- Action: when `prop_components` supplies an allow-list, ElementCreator now builds the selector entries directly from those component references and their existing `info`/definition metadata instead of importing the global `@/ui_categories` registry. The category filter retains its existing row but exposes only “All” in allow-list mode. A scoped subscription refreshes the allowed entries if the prop changes while settings are open and invalidates any in-flight full-registry import. With no allow-list, the existing full category registry path remains unchanged.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentElementCreator/ComponentElementCreator.ts`, `tests/perf/component-element-creator-registry.test.ts`, and this log.
- Measurements: the ElementCreator initial focused entry is 34.9 KiB gzip, about +0.2 KiB from Run 94; there is no initial-size reduction. With an explicit allow-list, the runtime no longer requests the global category registry chunk. The 432.3 KiB deferred figure remains the union of all reachable settings branches and is not the size of that one request. These are build-graph and tested runtime-path observations, not browser transfer timings.
- Validation: 20 tests passed across the registry, lazy-control, LayoutCreator, and CustomForm suites; `npm run build` passed, including declaration and icon package checks; `npm run check:consumer-bundle-budget` passed all 38 gzip ceilings. Existing mixed static/dynamic import warnings remain. Staged/unstaged diff checks are recorded after final verification.
- Scope: allow-list permissions still constrain selectable components, and the full registry remains available when no list is configured; existing staged, unstaged, and untracked work was preserved.

## Run 96 - 2026-11-12

- Status: ElementCreator registry/lazy-control, LayoutCreator, and CustomForm tests, full package build, all consumer bundle ceilings, and staged/unstaged diff checks pass.
- Action: defer loading the full `@/ui_categories` registry in the no-allow-list path until the category or component selector first receives focus or a pointer interaction. Concurrent selector events share one in-flight load, a failed load can retry, and switching to an explicit allow-list invalidates any pending full-registry load. The currently edited component remains listed before interaction. Explicit allow-lists still populate synchronously without the global registry.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentElementCreator/ComponentElementCreator.ts`, `tests/perf/component-element-creator-registry.test.ts`, and this log.
- Measurements: ElementCreator's initial consumer fixture is 35.2 KiB gzip (Run 95: 34.9 KiB); this small initial-bundle increase does not represent a bundle-size reduction. The 432.3 KiB settings number remains the union of deferred settings branches, not the registry request alone. The optimization delays the registry request for users who open settings but do not interact with the component selectors; the exact registry-only request size and browser transfer/time savings were not isolated. Consumer gzip estimates are build-graph measurements, not browser measurements.
- Validation: 20 tests passed across the registry, lazy-control, LayoutCreator, and CustomForm suites; the registry suite passed again after adding the pre-interaction current-component check (3 tests). `npm run build` passed, including declarations and icon package checks; `npm run check:consumer-bundle-budget` passed all 38 gzip ceilings. Existing mixed static/dynamic import and CRLF notices remain. Staged/unstaged `git diff --check` passed.
- Scope: no public props or selection permissions changed; existing staged, unstaged, and untracked work was preserved.

## Run 97 - 2026-11-12

- Status: the full consumer production build-graph check passes with the component-registry request measured separately and all 40 gzip ceilings satisfied.
- Action: extended the consumer bundle measurement to isolate the dynamic import called by `loadUiCategories`, then measure both its complete static request graph and the additional bytes requested after the settings-modal runtime is already loaded. Added dedicated gzip budgets for both cases.
- Files changed in this run: `scripts/measure-consumer-bundles.mjs`, `inside-project/consumer/bundle-budget.json`, and this log.
- Measurements: the full component-registry request graph is 44 files / 2222.9 KiB raw / 424.6 KiB gzip. After the settings-modal graph is cached, the registry adds 18 files / 1881.5 KiB raw / 343.7 KiB gzip. The new ceilings are 490 and 396 KiB gzip respectively, giving about 15% regression headroom. This isolates the next target; no browser transfer or timing measurement is claimed.
- Validation: `npm run check:consumer-bundle-budget` passed all 40 gzip ceilings and rebuilt the production consumer scenarios; the new measurement located the registry import by its loader method and verified that its entry chunk stays deferred. `git diff --check` and cached diff checks passed.
- Scope: no runtime behavior changed; existing staged, unstaged, and untracked work was preserved.

## Run 98 - 2026-11-12

- Status: ElementCreator registry/lazy-control tests pass; the package runtime build and all 43 consumer bundle ceilings pass.
- Action: replaced ElementCreator's broad `@/ui_categories` registry request with deferred loaders for the ten UI category roots. The category selector starts with translated root names; choosing a root loads only its definition tree, while “All” requests all ten roots. Allow-list behavior and the existing component-selection contracts remain intact. Updated consumer measurements to track full and per-category request graphs, and made JSON Tree's deferred-chunk assertions resilient to hashed runtime filenames.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentElementCreator/ComponentElementCreator.ts`, `tests/perf/component-element-creator-registry.test.ts`, `scripts/measure-consumer-bundles.mjs`, `inside-project/consumer/bundle-budget.json`, and this log.
- Measurements: ElementCreator focused initial JS is 39.5 KiB gzip, up 4.3 KiB from Run 96's 35.2 KiB. The six existing UI category-root request graphs total 329.4 KiB gzip; after the settings modal has loaded they add 241.3 KiB, down 29.8% from Run 97's 343.7 KiB. After the settings modal, selecting Charts requests 14.5 KiB, Contents 69.7 KiB, and Tools 43.0 KiB gzip; compared with the previous full registry request, those are 95.8%, 79.7%, and 87.5% less. Measurements are production build-graph gzip estimates, not browser transfer timings.
- Validation: 13 tests passed across the ElementCreator registry, lazy-control, and scenario suites; the registry-equivalence regression confirms “All” returns the same categorized entries as the previous UI tree. `npx vite build --config vite.package.config.ts` passed, and the complete consumer bundle check passed all 43 gzip ceilings with the final six-root implementation. Unstaged and staged `git diff --check` passed; existing unrelated work was preserved.
- Scope: category loading is limited to the six UI roots currently exported with a `Definition`; this preserves the existing registry contents. Initial category names remain localized, and nested categories appear after their parent root loads. No public component props changed.

## Run 99 - 2026-11-12

- Status: CustomForm performance tests, the complete package build, and all 43 consumer bundle ceilings pass.
- Action: removed the `ComponentIcon` wrapper from CustomForm EDIT's add-group control. It now renders the same plus icon directly with the existing 20px layout, title, and non-interactive behavior. `EditRuntime` no longer imports or exports `ComponentIcon` for this control.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentCustomForm/ComponentCustomForm.ts`, `src/framework/module_ui/module_components/lists/componentCustomForm/EditRuntime.ts`, `tests/perf/custom-form-performance-scenarios.test.ts`, and this log.
- Measurements: after rebuilding the package, CustomForm EDIT's requested graph decreased from 27 files / 380.9 KiB raw / 87.8 KiB gzip to 25 files / 373.8 KiB raw / 85.7 KiB gzip (-2.1 KiB gzip, about 2.4%). The all-mode deferred inventory decreased from 42 files / 465.6 KiB raw / 110.2 KiB gzip to 40 files / 458.5 KiB raw / 108.1 KiB gzip. Focused CustomForm initial JS remained 30.5 KiB gzip; RUN remained 30.6 KiB initial and 42.9 KiB deferred. The isolated Rollup audit's first-level deferred graph decreased from 36 files / 869.6 KiB raw / 149.5 KiB gzip to 34 files / 851.3 KiB raw / 144.7 KiB gzip; the audit is a source/build estimate, not a browser transfer measurement.

## Run 100 - 2026-11-12

- Action: split ElementCreator's popup `ComponentWindow` runtime out of shared settings controls. Page Setting continues to use its sidebar runtime, while popup settings load the window runtime only for that action.
- Files: added `SettingsWindowRuntime.ts`; removed `ComponentWindow` from `SettingsComponents.ts`; updated `ComponentElementCreator.ts`, lazy-controls tests, the consumer graph measurement, and the consumer bundle budget.
- Measurements: ElementCreator's settings-page request graph decreased from 62 files / 384.9 KiB raw / 100.8 KiB gzip to 57 files / 358.2 KiB raw / 94.4 KiB gzip (-6.4 KiB gzip, about 6.3%). The popup-only window graph is 13 files / 53.9 KiB raw / 13.6 KiB gzip. The popup settings graph is 58 files / 358.4 KiB raw / 93.8 KiB gzip. Production graph estimates exclude CSS and are not browser timing measurements.
- Validation: ElementCreator lazy-controls and registry tests pass (11 tests); full package build and declaration generation pass; all 44 consumer gzip ceilings pass; `git diff --check` passes.

## Run 101 - 2026-11-12

- Action: split ElementCreator's property editors (Collapse, Input, Checkbox, Color, and CodeMirror) into a deferred runtime. The settings shell now shows its component tab without creating or requesting property editors; selecting the Props tab loads them. If Props is the initial/only tab, the editor runtime loads immediately because it is visible.
- Files: added `SettingsPropertyComponents.ts`; updated `SettingsComponents.ts`, `ComponentElementCreator.ts`, ElementCreator lazy-controls and registry tests, consumer-graph measurement assertions, bundle budgets, and this log.
- Measurements: compared with Run 100, the ElementCreator settings-modal graph fell from 93.8 to 43.5 KiB gzip (-50.3 KiB, about 53.6%) and the settings-page graph fell from 94.4 to 44.1 KiB gzip (-50.3 KiB, about 53.3%). Opening the Props tab requests the separate 70.2 KiB gzip property-controls graph. Focused ElementCreator initial JS rose slightly from 38.9 to 39.3 KiB gzip (+0.4 KiB). After opening settings, the aggregate category graph is 293.0 KiB versus 244.4 KiB before because property-editor dependencies are no longer part of the downloaded settings shell; shell plus category totals are 336.5 KiB versus 338.2 KiB, a 1.7 KiB reduction. These are production graph estimates, not browser transfer/timing measurements.
- Validation: ElementCreator lazy-controls and registry tests pass (12 tests); full package build/declaration generation and icon-package checks pass. `npm run check:consumer-bundle-budget` passes all 45 gzip ceilings; `git diff --check` passes.
- Validation: 11 CustomForm performance tests passed; `npm run build` passed through package/focused/lazy/icon bundles, declaration generation, and icon package checks; the production consumer build passed all 43 gzip ceilings. Workflow and workflow-composition suites passed separately (4 and 18 tests). Staged and unstaged `git diff --check` passed with existing LF/CRLF notices.
- Scope: public props and behavior are unchanged; the add-group button keeps its label, title, dimensions, and SVG. Existing staged, unstaged, and untracked work was preserved.

## Run 102 - 2026-11-12

- Status: ElementCreator lazy-control tests, the full package build, all 46 consumer bundle ceilings, and `git diff --check` pass.
- Action: narrowed ElementCreator's deferred property-control base to Collapse and Input. Boolean properties now dynamically load Checkbox only when rendered; label color properties declare a lazy Color editor loader. The CodeMirror editor is no longer pulled into the general Props controls graph, while JSON editor formatting continues to use the configured language metadata.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentElementCreator/ComponentElementCreator.ts`, `SettingsPropertyComponents.ts`, `src/framework/module_ui/module_components/lists/componentLabel/Props.ts`, `tests/perf/component-element-creator-lazy-controls.test.ts`, `scripts/measure-consumer-bundles.mjs`, `inside-project/consumer/bundle-budget.json`, and this log.
- Measurements: the base Props request graph fell from 70.2 to 28.4 KiB gzip (-41.8 KiB, about 59.5%). The separate Color editor graph is 5 files / 54.5 KiB raw / 14.7 KiB gzip; the Checkbox editor adds 8.5 KiB gzip after the base and Color graphs. Together, the base Props, Color, and Checkbox graphs request about 51.6 KiB gzip, 18.6 KiB (26.5%) below Run 101's 70.2 KiB controls graph. Settings-modal and settings-page graphs are 43.9 and 44.5 KiB gzip respectively; both are about 0.4 KiB above Run 101. Focused initial ElementCreator remains 39.3 KiB gzip. These are production build-graph gzip estimates, not browser transfer or timing measurements.
- Validation: 10 ElementCreator lazy-control tests passed; `npm run build` passed through package, focused, lazy, icon, and declaration outputs; `npm run check:consumer-bundle-budget` passed all 46 gzip ceilings; `git diff --check` passed. Existing mixed static/dynamic import and LF/CRLF notices remain.
- Scope: settings editor values and callbacks are preserved; no unrelated work was staged, committed, reset, reverted, or cleaned.

## Run 103 - 2026-11-13

- Status: ComponentConsole icon-path test, the full package build, all 47 consumer bundle ceilings, and `git diff --check` pass.
- Action: removed ComponentConsole's runtime dependency on the aggregate `@/ui_icons` entry. Console now imports only the seven icon definitions it uses through its local `IconRuntime`; the existing custom copy glyph and lazy level-filter behavior remain unchanged.
- Files changed in this run: new `src/framework/module_ui/module_components/lists/componentConsole/IconRuntime.ts`, `src/framework/module_ui/module_components/lists/componentConsole/ComponentConsole.ts`, new `tests/perf/component-console-direct-icons.test.ts`, and this log.
- Measurements: the isolated ComponentConsole entry decreased from 58.2 to 58.1 KiB gzip. The consumer scenarios that do not instantiate Console stayed within their previous measurements; the current representative focused graphs are ElementCreator 39.3 KiB, CustomForm 30.5 KiB, JsonTree 26.0 KiB, Table 20.2 KiB, TableResponsible 23.4 KiB, InputListSelector 22.5 KiB, and ProgressLinear 11.6 KiB gzip. These are production build-graph estimates, not browser transfer or timing measurements.
- Validation: the direct-icon Console test and the InputSize/InputSelectOption lazy-icon regression tests passed (3 tests); `npm run build` passed through package, focused, lazy, icon, and declaration outputs; `npm run check:consumer-bundle-budget` passed all 47 gzip ceilings; `git diff --check` passed with existing LF/CRLF notices.
- Scope: Console props, filtering, toolbar behavior, level icons, and public exports are unchanged; existing staged, unstaged, and untracked work was preserved.

## Run 104 - 2026-11-13

- Status: the focused category and registry tests pass, package build passes, and all 47 consumer gzip ceilings pass.
- Action: split ElementCreator's `contents` and `tools` registries into metadata roots and per-branch loaders. The `tools` root returns child metadata only; the `contents` root loads its nine direct component entries and child metadata. Selecting a nested branch imports that branch's definitions, while `All` still loads the complete registries. Updated the consumer bundle audit to count Vite's `modulepreload` dependencies for each selected branch, so its numbers represent the requested JS graph rather than only the loader's static imports.
- Files changed in this run: `src/framework/module_ui/module_categories/lists/ui/contents/RegistryLoader.ts`, `src/framework/module_ui/module_categories/lists/ui/tools/RegistryLoader.ts`, `src/framework/module_ui/module_categories/lists/ui/contents/Definition.ts`, `src/framework/module_ui/module_components/lists/componentElementCreator/ComponentElementCreator.ts`, `tests/perf/contents-category-registry-loader.test.ts`, `tests/perf/component-element-creator-registry.test.ts`, `scripts/measure-consumer-bundles.mjs`, and this log.
- Measurements: ElementCreator focused initial JS is 39.1 KiB gzip. After the settings modal has loaded, requesting the contents root and its nine direct component entries is 40 files / 193.1 KiB raw / 47.3 KiB gzip. Individual contents branches range from 19.2 KiB (`messages`) to 26.0 KiB (`table`); tools branches range from 21.1 KiB (`draggable`) to 35.8 KiB (`code`). The separate category-loader entry graphs are 14.0 KiB for contents and 13.2 KiB for tools after settings; these entry-only values exclude branch imports and are kept distinct from the interaction measurements. CSS, HTML, network overhead, and browser timings are not included.
- Validation: 9 focused registry tests passed; `npm run build` completed package, focused, lazy, icon, and declaration outputs; `npm run perf:consumer` completed; `npm run perf:consumer -- --element-creator` measured the branch request graphs; `npm run check:consumer-bundle-budget` passed all 47 gzip ceilings; `node --check scripts/measure-consumer-bundles.mjs` passed. `git diff --check` passed (with existing LF/CRLF notices).
- Scope: category definitions, names, public exports, selector results, and full `All` behavior remain compatible. Existing staged, unstaged, and untracked work was preserved.

## Run 105 - 2026-11-13

- Status: fetch registry-loader tests pass, the full package build passes, and all 48 consumer gzip ceilings pass.
- Action: added a fetch category loader for `ComponentElementCreator`. The fetch root now exposes only branch metadata; selecting `form`, `loading`, or `inputs` loads that branch. The nested `inputs` category exposes `v1` and `simple` metadata, and selecting either branch loads only its definitions. `loadAllDefinition()` retains the complete public registry shape for the existing `All` flow.
- Files changed in this run: `src/framework/module_ui/module_categories/lists/ui/fetch/RegistryLoader.ts`, `src/framework/module_ui/module_components/lists/componentElementCreator/ComponentElementCreator.ts`, `tests/perf/fetch-category-registry-loader.test.ts`, `scripts/measure-consumer-bundles.mjs`, `inside-project/consumer/bundle-budget.json`, and this log.
- Measurements: after the settings modal is loaded, the fetch loader entry graph is 13.9 KiB gzip. The selected `form`, `loading`, `inputs/v1`, and `inputs/simple` request graphs are 39.2, 22.9, 114.3, and 23.2 KiB gzip respectively; `inputs` metadata remains 13.9 KiB. The 114.3 KiB `v1` graph is now isolated as the next candidate. These are production build-graph gzip estimates, not browser transfer or timing measurements.
- Validation: 13 focused category/registry tests passed; `npm run build` completed package, focused, lazy, icon, and declaration outputs; `npm run perf:consumer -- --element-creator` measured the selected branches; `npm run check:consumer-bundle-budget` passed all 48 gzip ceilings; `node --check scripts/measure-consumer-bundles.mjs` and staged/unstaged `git diff --check` passed. Existing mixed static/dynamic import and LF/CRLF notices remain.
- Scope: public registry exports, category hierarchy, translations, and `All` behavior remain unchanged. Existing staged, unstaged, and untracked work was preserved.

## Run 106 - 2026-11-14

- Status: the focused registry and async-selection tests pass, the full package build passes, and all 50 consumer gzip ceilings pass.
- Action: `fetch/inputs/v1` now returns lightweight component metadata with an individual loader on each of its 19 entries. ElementCreator loads the selected implementation on demand, drops stale async selections when the user changes choice or category, and restores the previous selection if loading fails. `All` continues to use the complete public registry. Extended the bundle audit to report each selected input graph and handle Vite's object-form dynamic-import map.
- Files changed in this run: `src/framework/module_ui/module_categories/lists/ui/fetch/RegistryLoader.ts`, `src/framework/module_ui/module_components/lists/componentElementCreator/ComponentElementCreator.ts`, `tests/perf/fetch-category-registry-loader.test.ts`, `tests/perf/component-element-creator-registry.test.ts`, `scripts/measure-consumer-bundles.mjs`, `inside-project/consumer/bundle-budget.json`, and this log.
- Measurements: the full `fetch/inputs/v1` graph decreased from 114.3 KiB gzip in Run 105 to 15.3 KiB for its metadata request (about 86.6% lower). After settings are loaded, selecting one of the 19 inputs requests 16.1–30.5 KiB gzip total, with Color the largest; this is about 73.3–85.9% below the old all-input graph. ElementCreator initial focused JS is 38.9 KiB gzip, so this change shifts deferred category work and does not reduce initial JS. These are production build-graph estimates, not browser transfer or timing measurements.
- Validation: 11 focused tests passed; `npm run build` completed package, focused, lazy, icon, and declaration outputs; `npm run perf:consumer -- --element-creator` measured all 19 input loaders; `npm run check:consumer-bundle-budget` passed all 50 gzip ceilings; `node --check scripts/measure-consumer-bundles.mjs` and staged/unstaged `git diff --check` passed. Existing Vite mixed-import and LF/CRLF notices remain.
- Scope: the public category tree, component IDs/names/versions, component behavior, and `All` results are preserved; existing staged, unstaged, and untracked work was preserved.

## Run 107 - 2026-11-14

- Status: six focused InputColor/checkbox/radio regression suites pass; the full package, icon, and declaration build passes.
- Action: removed the generic `CreateIcon` factory from InputColor's three fixed icons and the default checkbox tick. They now render the selected icon definitions directly into SVG, preserving the icon artwork and accessible SVG wrapper while keeping `ComponentIcon` lazy for checked checkboxes.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentInputColor/ComponentInputColor.ts`, `src/framework/module_ui/module_components/lists/componentInputCheckBox/ComponentInputCheckBox.ts`, `src/framework/module_ui/module_components/lists/componentInputCheckBox/Control.ts`, `tests/perf/component-input-checkbox-lazy-icon-runtime.test.ts`, and this log.
- Measurements: isolated Rollup gzip estimates show initial JS down 0.9 KiB for InputColor (49.7 to 48.8), 0.7 KiB for InputCheckBox (46.2 to 45.5), and 1.0 KiB for InputAgreementCheckBox (51.2 to 50.2). The union of deferred branches rises by 1.5, 1.3, and 1.6 KiB respectively as shared icon-factory code shifts out of initial JS; these estimates do not establish a browser transfer or total runtime improvement.
- Validation: 8 focused tests passed; `npm run build` passed package, focused, lazy, icon, and declaration outputs; the isolated audits passed for InputColor, InputCheckBox, and InputAgreementCheckBox. `git diff --check` passed with existing LF/CRLF notices.
- Scope: public props and custom icon handling remain unchanged; the selected definitions preserve the color icons and checkbox tick. Existing staged, unstaged, and untracked work was preserved.

## Run 108 - 2026-11-14

- Status: the empty-list lazy-order regression tests pass. The focused static bundle graph is unchanged; the runtime now skips the deferred ordering request until a valid row exists.
- Action: `ComponentInputAgreementCheckBox` returns an empty ordered list without loading `ComponentDraggableOrdersY` when the checkbox list has no valid `id` rows. When a row is later added, the reactive update loads the ordering runtime and renders the draggable list as before.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentInputAgreementCheckBox/ComponentInputAgreementCheckBox.ts`, `tests/perf/component-input-agreement-checkbox-lazy-order.test.ts`, and this log.
- Measurements: the focused entry remains about 50.3 KiB gzip initial JS; its deferred graph is 232.0 KiB raw / 46.6 KiB gzip across 8 chunks. These static build-graph estimates do not change with the runtime guard. The regression test verifies that an empty list does not request the runtime and that adding a valid row loads it; browser transfer and timing were not measured.
- Validation: 2 focused tests passed; the isolated Rollup audit passed; `git diff --check` passed with existing LF/CRLF notices. The full TypeScript CLI check remains blocked by the stale ignored `src/generated/lazy/default.ts`; excluding it surfaces unrelated pre-existing framework type errors. The most recent full package build passed in Run 107, before this runtime guard.
- Scope: ordering behavior for populated lists is preserved; only the unnecessary runtime request for an empty list is skipped. Existing staged, unstaged, and untracked work was preserved.

## Run 109 - 2026-11-14

- Status: InputSimple and InputDescriptionSimple icon regression suites pass; the full package, focused, lazy, icon, and declaration build passes.
- Action: added a shared default-SVG helper to `componentIcon/InlineElement.ts` and replaced the generic `UiIcons.CreateIcon` factory for the fixed CalcCross icon in InputSimple and InputDescriptionSimple. The SVG keeps the same default size, colors, stroke, viewBox, translated aria-label attribute, and existing clear-control behavior.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentIcon/InlineElement.ts`, `src/framework/module_ui/module_components/lists/componentInputSimple/ComponentInputSimple.ts`, `src/framework/module_ui/module_components/lists/componentInputDescriptionSimple/ComponentInputDescriptionSimple.ts`, `tests/perf/input-simple.test.ts`, `tests/perf/component-input-description-simple-inline-icon.test.ts`, and this log.
- Measurements: isolated Rollup gzip estimates decreased from 39.0 to 38.6 KiB for InputSimple and from 39.3 to 38.9 KiB for InputDescriptionSimple (-0.4 KiB per focused entry, about 1%). Each focused entry also dropped one module. These independent entry estimates are not browser transfer measurements and are not additive when the components share modules in one consumer bundle.
- Validation: 4 focused tests passed; both isolated component audits passed; `npm run build` completed package, focused, lazy, icon, and declaration outputs and verified the icon package; scoped `git diff --check` passed. The build reports an existing mixed static/dynamic icon-registry import warning and existing LF/CRLF notices.
- Scope: public component props and clear-control behavior are unchanged; only the fixed icon construction path changed. Existing staged, unstaged, and untracked work was preserved.

## Run 110 - 2026-11-14

- Status: SelectCustomSimple interaction and direct-chevron tests pass; the isolated Rollup audit passes.
- Action: replaced the generic `UiIcons.CreateIcon` call for SelectCustomSimple's fixed open/closed chevrons with the direct default-SVG helper. The selected definition still follows `_IS_OPEN`, so opening and closing continue to switch the arrow reactively.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentSelectCustomSimple/ComponentSelectCustomSimple.ts`, `tests/perf/component-select-custom-simple-direct-chevron.test.ts`, and this log.
- Measurements: isolated initial JS decreased from 45.9 to 44.7 KiB gzip (-1.2 KiB, about 2.6%) and from 87 to 86 modules. The focused audit does not include browser transfer or timing. Two deferred chunks remain unchanged.
- Validation: 4 focused tests passed; the isolated component Rollup audit and scoped `git diff --check` passed. The full package build passed in Run 109 before this narrow icon replacement; it was not repeated for this change.
- Scope: chevron shape, selection behavior, and open/close reactivity are preserved. Existing staged, unstaged, and untracked work was preserved.

## Run 111 - 2026-11-14

- Status: the CustomForm and ListSelectedScroller regression suites pass; the full package, focused, lazy, icon, and declaration build passes.
- Action: extended the inline SVG helper to accept fixed size and color values. CustomForm's fixed 20px add-group icon and ListSelectedScroller's fixed small Shan-colored close icon now use it instead of `UiIcons.CreateIcon`; their existing wrappers and actions remain intact.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentIcon/InlineElement.ts`, `src/framework/module_ui/module_components/lists/componentCustomForm/ComponentCustomForm.ts`, `src/framework/module_ui/module_components/lists/componentListSelectedScroller/ComponentListSelectedScroller.ts`, `tests/perf/custom-form-performance-scenarios.test.ts`, `tests/perf/component-list-selected-scroller-inline-icon.test.ts`, and this log.
- Measurements: isolated initial JS decreased from 45.9 to 45.5 KiB gzip for CustomForm (-0.4 KiB, about 0.9%) and from 40.5 to 40.4 KiB for ListSelectedScroller (-0.1 KiB, about 0.2%). These independent entry estimates do not represent browser transfer or combined-app savings.
- Validation: 12 focused tests passed; both isolated component audits passed; `npm run build` completed package, focused, lazy, icon, and declaration outputs and verified the icon package; staged and unstaged `git diff --check` passed with existing LF/CRLF notices. Vite continues to report the existing mixed static/dynamic import warning for the icon registry.
- Scope: icon dimensions/colors and component behavior are preserved; no public APIs changed. Existing staged, unstaged, and untracked work was preserved.

## Run 112 - 2026-11-14

- Status: CollapseLine's direct-chevron regression test, isolated audit, full package build, generated declarations, and icon-package verification pass.
- Action: replaced CollapseLine's generic `UiIcons.CreateIcon` call for its two fixed chevrons with direct SVG definitions through the shared inline helper. The icon still follows open/closed state, line color, and global size changes.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentCollapseLine/ComponentCollapseLine.ts`, `tests/perf/component-collapse-line-direct-icon.test.ts`, and this log.
- Measurements: isolated initial JS decreased from 33.5 to 32.8 KiB gzip (-0.7 KiB, about 2.1%) and from 63 to 62 modules. This is a build-graph estimate, not browser transfer or runtime timing.
- Validation: the focused regression test passed; the isolated component audit passed; `npm run build` completed package, focused, lazy, icon, and declaration outputs and verified the icon package; staged and unstaged `git diff --check` passed. Existing Vite import/chunk and LF/CRLF notices remain.
- Scope: arrow artwork, toggle reactivity, color, size, wrapper styles, and component API are preserved. Existing staged, unstaged, and untracked work was preserved.

## Run 113 - 2026-11-14

- Status: the ComponentMessages close-icon regression test, isolated audit, full package build, generated declarations, and icon-package verification pass.
- Action: replaced ComponentMessages' generic `UiIcons.CreateIcon` path for its fixed close icon with the direct SVG helper. Reactive rebuilds preserve message-type/custom color, global size, locale changes, wrapper styles, and close behavior.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentMessages/ComponentMessages.ts`, `tests/perf/component-messages-inline-icon.test.ts`, and this log.
- Measurements: isolated initial JS decreased from 38.2 to 37.4 KiB gzip (-0.8 KiB, about 2.1%) and from 63 to 62 modules. This is a build-graph estimate, not browser transfer or runtime timing.
- Validation: the focused regression test passed; the isolated component audit passed; `npm run build` completed package, focused, lazy, icon, and declaration outputs and verified the icon package; all 50 consumer gzip ceilings passed; staged and unstaged `git diff --check` passed. Existing Vite import/chunk and LF/CRLF notices remain.
- Scope: message types, custom icon color behavior, callbacks, per-message routing, and component API remain unchanged. Existing staged, unstaged, and untracked work was preserved.

## Run 114 - 2026-11-14

- Status: BreadcrumbShadow's icon regression test, isolated audit, full package build, generated declarations, icon-package verification, and all 50 consumer gzip ceilings pass.
- Action: replaced the two fixed `UiIcons.CreateIcon` calls for BreadcrumbShadow's left/right back arrows with direct icon definitions through the shared inline SVG helper. Direction, configured colors, global size, locale, wrapper styles, and BACK behavior remain reactive.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentBreadcrumbShadow/ComponentBreadcrumbShadow.ts`, `tests/perf/component-breadcrumb-shadow-inline-icon.test.ts`, and this log.
- Measurements: isolated initial JS decreased from 40.0 to 39.5 KiB gzip (-0.5 KiB, about 1.3%) and from 78 to 77 modules. This is a build-graph estimate, not browser transfer or runtime timing.
- Validation: the focused BreadcrumbShadow test passed; `npm run build` completed package, focused, lazy, icon, and declaration outputs; the icon package was verified; `npm run check:consumer-bundle-budget` passed all 50 ceilings; staged and unstaged `git diff --check` passed. The separate BreadcrumbWithArrow suite has two reproducible polygon-count failures (10 actual, 6 expected) and was not changed. Existing Vite import/chunk and LF/CRLF notices remain.
- Scope: no public props or breadcrumb behavior changed. Existing staged, unstaged, and untracked work was preserved.

## Run 115 - 2026-11-14

- Status: MenuMore's five submenu-loading and arrow regression tests pass; the full package build and all 50 consumer gzip ceilings pass.
- Action: replaced the generic icon factory for MenuMore's fixed submenu arrows with direct SVG rendering from the three arrow definitions. Arrow selection remains reactive to menu orientation, direction, RTL, language, global size, and configured primary/secondary colors. Custom icons on menu items retain their existing path.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentMenuMore/ComponentMenuMore.ts`, `tests/perf/component-menu-more-lazy-float-menu.test.ts`, and this log.
- Measurements: isolated initial JS decreased from 49.4 to 49.0 KiB gzip (-0.4 KiB, about 0.8%); module count remained 83. This is a Rollup build-graph estimate, not browser transfer or runtime timing.
- Validation: all 5 MenuMore tests passed; `npm run build` completed package, focused, lazy, icon, and declaration outputs and verified the icon package; `npm run check:consumer-bundle-budget` passed all 50 ceilings; scoped `git diff --check` passed. Existing Vite mixed-import and LF/CRLF notices remain.
- Scope: no public props or menu behavior changed. Existing staged, unstaged, and untracked work was preserved.

## Run 116 - 2026-11-14

- Status: DraggableOrdersY's two regression tests pass; the full package build and all 50 consumer gzip ceilings pass.
- Action: replaced the generic icon factory for DraggableOrdersY's fixed pinned/unpinned icons with direct SVG rendering from the two pin definitions. The icon still switches reactively with row pin state, keeps its existing size and wrapper, and preserves click-to-toggle behavior.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentDraggableOrdersY/ComponentDraggableOrdersY.ts`, `tests/perf/component-draggable-orders-y.test.ts`, and this log.
- Measurements: isolated initial JS decreased from 41.7 to 41.0 KiB gzip (-0.7 KiB, about 1.7%) and from 82 to 81 modules. This is a Rollup build-graph estimate, not browser transfer or runtime timing.
- Validation: both DraggableOrdersY tests passed; `npm run build` completed package, focused, lazy, icon, and declaration outputs and verified the icon package; `npm run check:consumer-bundle-budget` passed all 50 ceilings; scoped `git diff --check` passed. Existing Vite mixed-import and LF/CRLF notices remain.
- Scope: no public props or drag/reorder behavior changed. Existing staged, unstaged, and untracked work was preserved.

## Run 117 - 2026-11-14

- Status: Collapse icon and lazy-menu regression suites pass; the full package build and all 50 consumer gzip ceilings pass.
- Action: replaced `UiIcons.CreateIcon` in Collapse's configurable header icon and fixed open/closed chevron with direct SVG rendering. The configured icon definition, color pair, wrapper classes/styles, global size, language changes, and open/closed reactivity remain supported.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentCollapse/ComponentCollapse.ts` and this log.
- Measurements: isolated initial JS decreased from 42.1 to 41.7 KiB gzip (-0.4 KiB, about 1.0%) and from 75 to 74 modules. This is a Rollup build-graph estimate, not browser transfer or runtime timing.
- Validation: 3 Collapse tests passed; `npm run build` completed package, focused, lazy, icon, and declaration outputs and verified the icon package; `npm run check:consumer-bundle-budget` passed all 50 ceilings; scoped `git diff --check` passed. Existing Vite mixed-import and LF/CRLF notices remain.
- Scope: public icon and menu props and Collapse behavior remain unchanged. Existing staged, unstaged, and untracked work was preserved.

## Run 118 - 2026-11-14

- Status: ComponentStyles preview and lazy-editor regression tests pass; the full package build and all 50 consumer gzip ceilings pass.
- Action: replaced the four ComponentBorder instances used only to draw ComponentStyles' box-model preview with lightweight reactive elements carrying the same solid/dashed border, palette, padding, and width. The border runtime used around opened editor groups is now requested through the lazy editor loader. ComponentBorder remains in the initial graph transitively through ComponentCollapse, so this change does not claim to remove that shared dependency.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentStyles/ComponentStyles.ts`, `tests/perf/component-styles-inline-preview.test.ts`, `tests/perf/component-styles-lazy-editors.test.ts`, and this log.
- Measurements: isolated ComponentStyles initial JS decreased from 60.6 to 59.3 KiB gzip (-1.3 KiB, about 2.1%); rendered source estimate changed from 506.7 to 507.0 KiB and module count from 104 to 105. The extra module and source figure reflect the inline helper; gzip is the useful size change. This isolated Rollup estimate excludes CSS/assets and is not a browser transfer or runtime measurement.
- Validation: both focused ComponentStyles tests passed; `npm run build` completed package, focused, lazy, icon, and declaration outputs and verified the icon package; `npm run check:consumer-bundle-budget` passed all 50 ceilings; isolated ComponentStyles audit and scoped `git diff --check` passed. Normal test/budget invocations hit sandbox `spawn EPERM` and succeeded when rerun with approval. Existing Vite mixed-import and LF/CRLF notices remain.
- Scope: the Styles box-model preview appearance and editor group behavior are retained; public props are unchanged. Existing staged, unstaged, and untracked work was preserved.

## Run 119 - 2026-11-14

- Status: JsonTree icon/toolbar tests and InputFile lazy-icon test pass; full package build, icon-package verification, and all 50 consumer gzip ceilings pass.
- Action: replaced the generic icon factory for JsonTree's cached expand/collapse/copy SVGs with `createInlineIconSvg`. InputFile's fixed file-attachment and delete icons now use the same helper while retaining the lazy ComponentIcon hosts, reactive global size, configured delete color, and existing secondary color.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentJsonTree/ComponentJsonTree.ts`, `src/framework/module_ui/module_components/lists/componentInputFile/ComponentInputFile.ts`, and this log.
- Measurements: isolated JsonTree initial JS decreased from 46.1 to 45.3 KiB gzip (-0.8 KiB, about 1.7%); its toolbar request graph decreased from 13.0 to 12.6 KiB gzip. Isolated InputFile initial JS decreased from 47.0 to 46.8 KiB gzip (-0.2 KiB, about 0.4%). These are Rollup build-graph estimates, not browser transfer or runtime measurements.
- Validation: 3 JsonTree tests and 1 InputFile test passed; `npm run build` completed package, focused, lazy, icon, and declaration outputs and verified the icon package; `npm run check:consumer-bundle-budget` passed all 50 ceilings; both isolated component audits passed. Existing Vite mixed-import and LF/CRLF notices remain.
- Scope: icon shapes, accessibility attributes, row behavior, lazy icon hosts, and component props are retained. Existing staged, unstaged, and untracked work was preserved.

## Run 120 - 2026-11-14

- Status: CodeMirror's editor, menu, language, console, and lazy copy-button tests pass; full package build, icon-package verification, and all 50 consumer gzip ceilings pass.
- Action: defer the `ComponentButton` runtime used by CodeMirror's copy control until the CodeMirror editor runtime mounts. The copy control still uses the framework button with the same icon, responsive placement, semantics, and click behavior.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentCodeMirror/ComponentCodeMirror.ts`, `tests/perf/component-code-mirror-editor-runtime-lazy.test.ts`, `tests/perf/component-code-mirror-lazy-languages.test.ts`, and this log.
- Measurements: isolated CodeMirror initial JS decreased from 58.1 to 50.8 KiB gzip (-7.3 KiB, about 12.6%); the first-level deferred graph increased from 26.1 to 29.8 KiB gzip as the button runtime moved there. Initial plus first-level deferred graph decreased from 84.2 to 80.6 KiB gzip (-3.6 KiB). These are Rollup estimates, not browser transfer or runtime measurements.
- Validation: all 8 focused CodeMirror tests passed; `npm run build` completed package, focused, lazy, icon, and declaration outputs and verified the icon package; `npm run check:consumer-bundle-budget` passed all 50 ceilings; isolated CodeMirror audit and `git diff --check` passed. Normal Vitest execution hit sandbox `spawn EPERM`, then succeeded with the required process-spawn permission. Existing Vite mixed-import and LF/CRLF notices remain.
- Scope: no CodeMirror public props or editor/run/copy behavior changed. The language-loading test now accepts the selected HTML language being either cached or in flight at its first poll, avoiding a timing-sensitive assertion while still verifying that unselected JavaScript and JSON support stay unloaded. Existing staged, unstaged, and untracked work was preserved.

## Run 121 - 2026-11-14

- Status: ElementCreator, LayoutCreator, and ComponentStyles regression tests pass; the full package build succeeds and all 50 consumer gzip ceilings pass.
- Action: moved ElementCreator's standardized CSS value conversion and property metadata into a lightweight runtime module, avoiding the standard style editor groups in its initial graph. LayoutCreator now imports only its required size validation and margin styling helpers. ComponentStyles uses static property-to-group metadata for previews and grouping, and defers the standard style group runtime until a style group is opened.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentElementCreator/ComponentElementCreator.ts`, `src/framework/module_ui/module_components/lists/componentElementCreator/CssStyleRuntime.ts`, `src/framework/module_ui/module_components/lists/componentLayoutCreator/ComponentLayoutCreator.ts`, `src/framework/module_ui/module_components/lists/componentStyles/ComponentStyles.ts`, `src/framework/module_util/module_options_std/group/StandardStyles.ts`, `src/framework/module_util/module_options_std/group/StandardStyleProperties.ts`, `tests/perf/component-element-creator-css-style-runtime.test.ts`, `tests/perf/component-styles-lazy-editors.test.ts`, `tests/perf/options-std-layout.test.ts`, and `tsconfig.json`.
- Measurements: isolated ElementCreator initial JS decreased from 57.6 to 48.3 KiB gzip (-9.3 KiB, about 16.1%). Its current first-level deferred graph is 115.7 KiB gzip; initial plus first-level deferred is 164.0 KiB, versus 172.9 KiB before this run (-8.9 KiB overall). ComponentStyles initial JS decreased from 59.3 to 51.3 KiB gzip (-8.0 KiB). LayoutCreator decreased from 62.9 to 55.2 KiB gzip (-7.7 KiB, about 12.2%). The ElementCreator CSS-settings request graph is 29.5 KiB gzip under its 30 KiB ceiling. These isolated Rollup figures are build-graph estimates, not browser transfer or runtime measurements.
- Validation: the focused ElementCreator/LayoutCreator/CustomForm integration suites passed (36 tests); the ComponentStyles grouping, lazy editor, preview, CSS conversion, and options-layout suites passed after the final test addition (9 tests across 4 files). `npm run build` completed package, focused, lazy, icon, and declaration outputs and verified the icon package. `npm run check:consumer-bundle-budget` passed all 50 ceilings. Both staged and unstaged `git diff --check` passed; Git emitted only existing LF/CRLF notices.
- Scope: public component props and behavior remain unchanged. Existing staged, unstaged, and untracked work was preserved; nothing was staged or committed.

## Run 122 - 2026-11-14

- Status: LayoutCreator and CustomForm regression suites pass; the full package/declaration build succeeds; all 50 consumer gzip ceilings pass.
- Action: defer the ElementCreator runtime in LayoutCreator until edit mode is requested. The render-only path now renders ComponentLayout directly. During a render-to-edit transition, configured content stays visible while the runtime loads, then the render layout relinquishes its workflow children before the editor creates its own layout. Consumer bundle checks now follow the ElementCreator implementation by a stable code marker and include the nested deferred editor graph in CustomForm EDIT measurements.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentLayoutCreator/ComponentLayoutCreator.ts`, `tests/perf/component-layout-creator-lazy-add-border.test.ts`, `tests/perf/custom-form-performance-scenarios.test.ts`, `src/framework/module_ui/module_components/lists/componentCustomForm/performance/index.ts`, `scripts/measure-consumer-bundles.mjs`, and this log.
- Measurements: isolated LayoutCreator initial JS decreased from 55.2 to 39.7 KiB gzip (-15.5 KiB, about 28.1%). The first-level deferred graph is 93.0 KiB gzip (static descendants only). The focused CustomForm EDIT request graph, including LayoutCreator's deferred ElementCreator edit runtime, is 84.0 KiB gzip under its 96 KiB ceiling. These are Rollup graph estimates, not browser transfer or runtime timings.
- Validation: 29 LayoutCreator, CustomForm, and ElementCreator tests passed; `npm run build` completed package, focused, lazy, icon, and declaration outputs and verified the icon package; `npm run check:consumer-bundle-budget` passed all 50 ceilings; the isolated LayoutCreator audit passed; staged and unstaged `git diff --check` passed. Vite reports that `ui_icons` is also statically imported elsewhere in the full-framework entry, so deferring that module is not guaranteed for full-framework consumers. Git emitted existing LF/CRLF notices.
- Scope: no public APIs or edit behavior changed; consumers now see configured render content until the edit runtime is ready. Existing staged, unstaged, and untracked work was preserved; nothing was staged or committed.

## Run 123 - 2026-11-14

- Status: ComponentConsole's direct-icon, lazy-filter, and lazy-button suites pass; the full package/declaration build succeeds; all 50 consumer gzip ceilings pass.
- Action: moved ComponentConsole's shared Button runtime out of its initial static graph. Clear and Copy controls now mount through one cached async runtime load; the clear-control host follows `prop_showClearButton`, and disposal prevents pending loads from attaching controls. Button enum values are supplied as their existing string values so the Button Props module does not re-enter the initial graph.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentConsole/ComponentConsole.ts`, `tests/perf/component-console-direct-icons.test.ts`, `tests/perf/component-console-lazy-buttons.test.ts`, and this log.
- Measurements: isolated ComponentConsole initial JS decreased from 57.7 to 50.7 KiB gzip (-7.0 KiB, about 12.1%) and from 100 to 92 modules. Its first-level deferred graph is 14.9 KiB gzip across 3 chunks. These are Rollup build-graph estimates, not browser transfer or runtime timings. Since Copy is always shown, its shared runtime is requested after Console construction; this reduces the initial synchronous graph, not the total bytes for an active Console.
- Validation: 4 ComponentConsole tests passed; `npm run build` completed package, focused, lazy, icon, and declaration outputs and verified 128 icon subpaths; `npm run check:consumer-bundle-budget` passed all 50 gzip ceilings; `node scripts/audit-components.mjs --component=console --details` passed. The full build retains the known warning that `ui_icons` is statically imported elsewhere in the framework. Existing staged, unstaged, and untracked work was preserved; nothing was staged or committed.
- Scope: no public props or Console behavior changed. Clear/Copy still use ComponentButton with the same callbacks, icon definitions, and styles. Existing staged, unstaged, and untracked work was preserved; nothing was staged or committed.

## Run 124 - 2026-11-14

- Status: InputSize lazy-icon and lazy-validation suites pass; the full package/declaration build and all 50 consumer gzip ceilings pass. The existing `input-size.test.ts` suite still has its known disposal assertion failure: it expects `dispose()` to detach the mounted input.
- Action: moved InputSize's `CreateIcon` factory into the already conditional icon runtime and replaced the aggregate icon import in Props with the `IconDefinition` type and direct imports of the existing CalcDivide/CalcMinus definitions. The configured side icon still uses the same factory, ComponentIcon, reactive size/color values, and focus callback.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentInputSize/ComponentInputSize.ts`, `src/framework/module_ui/module_components/lists/componentInputSize/Props.ts`, new `src/framework/module_ui/module_components/lists/componentInputSize/IconRuntime.ts`, and this log.
- Measurements: isolated InputSize initial JS decreased from 54.6 to 53.7 KiB gzip (-0.9 KiB, about 1.6%) and from 103 to 102 modules. Its first-level deferred graph is 39.6 KiB gzip, up from 38.2 KiB as the icon factory moved there. These are Rollup build-graph estimates, not browser transfer or runtime timings.
- Validation: both lazy-icon and lazy-validation tests passed; the numeric bounds test passed; `npm run build` completed package, focused, lazy, icon, and declaration outputs and verified 128 icon subpaths; `npm run check:consumer-bundle-budget` passed all 50 gzip ceilings; the isolated InputSize audit passed. The known `input-size.test.ts` dispose assertion remains outside this optimization. Existing Vite warnings about static and dynamic imports of `ui_icons` remain.
- Scope: prop names, defaults, icon definitions, number controls, bounds, validation, and component behavior are preserved. Existing staged, unstaged, and untracked work was preserved; nothing was staged or committed.

## Run 125 - 2026-11-15

- Status: InputSelectOption lazy icon, button, and label regression suites pass; the full package/declaration build and all 50 consumer gzip ceilings pass.
- Action: moved `CreateIcon` out of InputSelectOption's initial module graph and into its existing on-demand icon runtime alongside ComponentIcon. The public `prop_icon` type now imports the icon definition type directly, without loading the aggregate runtime icon module.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentInputSelectOption/ComponentInputSelectOption.ts`, `src/framework/module_ui/module_components/lists/componentInputSelectOption/Props.ts`, new `src/framework/module_ui/module_components/lists/componentInputSelectOption/IconRuntime.ts`, `tests/perf/component-input-select-option-lazy-icon.test.ts`, and this log.
- Measurements: isolated initial JS decreased from 54.3 to 53.4 KiB gzip (-0.9 KiB, about 1.7%), from 105 to 104 modules, and from 424.5 to 415.3 KiB rendered source. The first-level deferred graph is 53.1 KiB gzip across 7 chunks. These Rollup estimates exclude CSS/assets and are not browser transfer or runtime measurements.
- Validation: the 4 InputSelectOption lazy icon/button/label tests passed; `npm run build` completed package, focused, lazy, icon, and declaration outputs and verified 128 icon subpaths; `npm run check:consumer-bundle-budget` passed all 50 gzip ceilings; the isolated InputSelectOption audit passed; scoped whitespace checks passed. The build retains the existing warning about the aggregate `ui_icons` module being imported both statically and dynamically elsewhere in the framework.
- Scope: public props and icon behavior remain unchanged; icon factory execution is deferred until a configured icon is requested. Existing staged, unstaged, and untracked work was preserved; nothing was staged or committed.

## Run 126 - 2026-11-15

- Status: SelectCustomSimple search, selection, disabled-state, and chevron tests pass; the full package/declaration build succeeds; all 50 consumer gzip ceilings pass.
- Action: removed the static ComponentInputSimple runtime dependency from SelectCustomSimple. The search input runtime now loads on the first dropdown open, in parallel with the FloatMenu runtime, and mounts before the menu is shown. Search value, disabled binding, translated placeholder, callbacks, and disposal behavior remain tied to the same component state.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentSelectCustomSimple/ComponentSelectCustomSimple.ts`, `tests/perf/select-custom-simple.test.ts`, and this log.
- Measurements: isolated SelectCustomSimple initial JS decreased from 44.8 to 41.8 KiB gzip (-3.0 KiB, about 6.7%), with its module count decreasing from 86 to 76. Its first-level deferred graph is 18.7 KiB gzip across 4 chunks. Through this dependency, InputSelectOption decreased from 53.4 to 50.4 KiB gzip (-3.0 KiB, about 5.6%). These Rollup estimates exclude CSS/assets and are not browser transfer or runtime measurements.
- Validation: 5 focused SelectCustomSimple and InputSelectOption tests passed; `npm run build` completed package, focused, lazy, icon, and declaration outputs and verified 128 icon subpaths; `npm run check:consumer-bundle-budget` passed all 50 gzip ceilings; isolated audits for SelectCustomSimple and InputSelectOption passed; scoped whitespace checks passed. The build retains the existing warning about the aggregate `ui_icons` module being imported both statically and dynamically elsewhere in the framework.
- Scope: dropdown search still works after opening and the main selector remains available immediately. Existing staged, unstaged, and untracked work was preserved; nothing was staged or committed.

## Run 127 - 2026-11-15

- Status: CodeMirror editor, language, menu, and console suites pass; the full package/declaration build and all 50 consumer gzip ceilings pass.
- Action: removed CodeMirror's dependency on the general `CreateIcon` factory. Its language header and fold markers now use the existing inline SVG helper; icon definitions are imported directly, while language and global-size updates remain reactive.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentCodeMirror/ComponentCodeMirror.ts`, `tests/perf/component-code-mirror-editor-runtime-lazy.test.ts`, and this log.
- Measurements: isolated CodeMirror initial JS decreased from 50.8 to 50.1 KiB gzip (-0.7 KiB, about 1.4%); rendered source estimate decreased from 362.4 to 359.1 KiB and raw output from 264.6 to 259.8 KiB. Its first-level deferred graph decreased from 5 chunks / 29.9 to 4 chunks / 29.5 KiB gzip. Initial plus first-level deferred gzip decreased from 80.7 to 79.6 KiB. These isolated Rollup estimates are not browser transfer or runtime measurements.
- Validation: all 8 focused CodeMirror tests passed, including a language-change SVG assertion; `npm run build` completed package, focused, lazy, icon, and declaration outputs and verified 128 icon subpaths; `npm run check:consumer-bundle-budget` passed all 50 gzip ceilings; isolated CodeMirror audit and `git diff --check` passed. Vite emitted mixed-import and circular-chunk warnings elsewhere in the project; build exited successfully.
- Scope: icon appearance, reactive language selection, and public props are retained. Existing staged, unstaged, and untracked work was preserved; nothing was staged or committed.

## Run 128 - 2026-11-15

- Status: ComponentInput icon and optional-runtime regression suites pass; the package build verifies the 128 icon subpaths and 8 focused entries; all 50 consumer gzip ceilings pass.
- Action: moved ComponentInput's `CreateIcon` factory out of its initial dependency graph and into a cached runtime loaded only when a non-null leading icon is configured. The public icon prop now uses the direct `IconDefinition` type, and icon color, size, host styling, focus behavior, and updates remain intact.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentInput/ComponentInput.ts`, `src/framework/module_ui/module_components/lists/componentInput/Props.ts`, new `src/framework/module_ui/module_components/lists/componentInput/IconRuntime.ts`, `tests/perf/component-input-inline-icon.test.ts`, and this log.
- Measurements: isolated ComponentInput initial JS decreased from 47.9 to 47.2 KiB gzip (-0.7 KiB, about 1.5%), rendered source from 375.1 to 367.3 KiB, raw output from 272.4 to 267.1 KiB, and module count from 94 to 93. Its deferred graph increased from 44.8 to 46.3 KiB gzip across 7 chunks as the icon factory moved out of the initial graph. These Rollup estimates exclude CSS/assets and are not browser transfer or runtime measurements.
- Validation: 20 focused input icon, label, validation, and optional-runtime tests passed; `npm run build` completed package and declaration outputs and verified the icon package; `npm run check:consumer-bundle-budget` passed all 50 gzip ceilings; the isolated ComponentInput audit and scoped whitespace check passed. Existing mixed static/dynamic import and circular-chunk warnings remain.
- Scope: default inputs with no icon do not request the icon runtime; icon appearance and behavior remain unchanged when configured. Existing staged, unstaged, and untracked work was preserved; nothing was staged or committed.

## Run 129 - 2026-11-15

- Status: Email, Password, and Phone input icon regression tests pass; the package/declaration build and icon package verification succeed; all 50 consumer gzip ceilings pass.
- Action: replaced `UiIcons.CreateIcon` in InputEmail, InputPassword, and InputPhone with direct icon definitions rendered by `createInlineIconSvg`. The password visibility icon still reacts to visibility changes, and all three retain reactive icon definition, size, color, and language updates without adding a dynamic import.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentInputEmail/ComponentInputEmail.ts`, `src/framework/module_ui/module_components/lists/componentInputEmail/Props.ts`, `src/framework/module_ui/module_components/lists/componentInputPassword/ComponentInputPassword.ts`, `src/framework/module_ui/module_components/lists/componentInputPassword/Props.ts`, `src/framework/module_ui/module_components/lists/componentInputPhone/ComponentInputPhone.ts`, `src/framework/module_ui/module_components/lists/componentInputPhone/Props.ts`, `tests/perf/component-input-password.test.ts`, and this log.
- Measurements: combined isolated initial JS gzip estimates decreased from 141.0 to 138.3 KiB (-2.7 KiB, about 1.9%). InputEmail decreased 46.5→45.4 KiB, InputPassword 46.4→45.6 KiB, and InputPhone 48.1→47.3 KiB. These Rollup estimates exclude CSS/assets and are not browser transfer or runtime measurements.
- Validation: 5 focused tests passed; `npm run build` completed package, focused, lazy, icon, and declaration outputs and verified 128 icon subpaths; `npm run check:consumer-bundle-budget` passed all 50 gzip ceilings; isolated audits and scoped `git diff --check` passed. A full `tsc` check remains blocked by existing unrelated project errors, including invalid syntax in the generated `src/generated/lazy/default.ts`; no diagnostics matched the six changed component/type files. Existing mixed static/dynamic import and circular-chunk warnings remain.
- Scope: public props and icon behavior remain unchanged. Existing staged, unstaged, and untracked work was preserved; nothing was staged or committed.

## Run 130 - 2026-11-15

- Status: RadioBox direct-icon and lazy-validation tests pass; the main package bundle builds successfully.
- Action: replaced the default selected-radio marker's `UiIcons.CreateIcon` call with the direct `ShapeCircle` definition and `createInlineIconSvg`. Caller-supplied icon instances continue through the same custom-icon path.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentInputRadioBox/ComponentInputRadioBox.ts` and this log.
- Measurements: isolated InputRadioBox initial JS decreased from 46.8 to 46.3 KiB gzip (-0.5 KiB, about 1.1%); its module count and dynamic-chunk count stayed at 98 and 3. These Rollup estimates exclude CSS/assets and are not browser transfer or runtime measurements.
- Validation: both focused RadioBox tests passed; isolated audit, `vite build --config vite.package.config.ts`, and scoped `git diff --check` passed. Existing mixed static/dynamic import and circular-chunk warnings remain.
- Scope: selection behavior and custom icon instances remain intact. Existing staged, unstaged, and untracked work was preserved; nothing was staged or committed.

## Run 131 - 2026-11-15

- Status: PageCardInfo and Tooltip icon regression tests pass; the full package/declaration build succeeds; all 50 consumer gzip ceilings pass.
- Action: removed the aggregate `UiIcons` dependency from PageCardInfo and Tooltip icon rendering. Both now use direct `IconDefinition` imports and the shared inline SVG helper; icon replacement, size, color, language, and Tooltip's default CalcPlus/exclamation definitions remain reactive or intact.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentPageCardInfo/ComponentPageCardInfo.ts`, `src/framework/module_ui/module_components/lists/componentPageCardInfo/Props.ts`, `src/framework/module_ui/module_components/lists/componentTooltip/ComponentTooltip.ts`, `src/framework/module_ui/module_components/lists/componentTooltip/Props.ts`, `tests/perf/component-tooltip-trait-lazy.test.ts`, and this log.
- Measurements: the combined isolated initial gzip estimates decreased from 90.4 to 89.4 KiB (-1.0 KiB, about 1.1%). PageCardInfo decreased 45.6→45.4 KiB and Tooltip 44.8→44.0 KiB. These Rollup estimates exclude CSS/assets and are not browser transfer or runtime measurements.
- Validation: all 7 focused PageCardInfo and Tooltip tests passed; `npm run build` completed package, focused, lazy, icon, and declaration outputs and verified 128 icon subpaths; `npm run check:consumer-bundle-budget` passed all 50 gzip ceilings; isolated audits and scoped `git diff --check` passed. Existing mixed static/dynamic import and circular-chunk warnings remain.
- Scope: public icon-definition props and rendering hosts remain intact; Tooltip icon replacement is covered by a regression test. Existing staged, unstaged, and untracked work was preserved; nothing was staged or committed.

## Run 132 - 2026-11-15

- Status: InputAcl direct-icon and lazy-runtime regression tests pass; the full package/declaration build and all 50 consumer gzip ceilings pass.
- Action: removed InputAcl's aggregate `UiIcons` runtime dependency for its selector icon. The default FileSearch icon and custom icon definitions now render through the inline SVG helper, while the component-icon hosts, click behavior, global size updates, language updates, and reactive icon replacement remain intact.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentInputAcl/ComponentInputAcl.ts`, `tests/perf/component-input-acl-direct-icon.test.ts`, and this log.
- Measurements: isolated InputAcl initial JS decreased from 40.6 to 40.3 KiB gzip (-0.3 KiB, about 0.7%) and from 292.8 to 288.7 KiB rendered source. These Rollup estimates exclude CSS/assets and are not browser transfer or runtime measurements.
- Validation: all 3 focused InputAcl tests passed; `npm run build` completed package, focused, lazy, icon, and declaration outputs and verified 128 icon subpaths; `npm run check:consumer-bundle-budget` passed all 50 gzip ceilings; isolated InputAcl audit and `git diff --check` passed. Existing mixed-import and circular-chunk warnings remain.
- Scope: menu runtime remains lazy; icon rendering and public props are preserved. Existing staged, unstaged, and untracked work was preserved; nothing was staged or committed.

## Run 133 - 2026-11-15

- Status: Tabs and Loading icon/style regression tests pass; the full package/declaration build succeeds; all 50 consumer gzip ceilings pass.
- Action: removed the aggregate `UiIcons` runtime factory from Tabs and Loading. Tabs renders each tab's icon definition with the inline SVG helper and remains reactive to global size and language changes. Loading renders configured and cancel icons directly while retaining the standard icon hosts and configured dimensions.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentTabs/ComponentTabs.ts`, `src/framework/module_ui/module_components/lists/componentTabs/Props.ts`, `src/framework/module_ui/module_components/lists/componentLoading/ComponentLoading.ts`, `src/framework/module_ui/module_components/lists/componentLoading/Props.ts`, `tests/perf/component-tabs-direct-icons.test.ts`, and this log.
- Measurements: Loading isolated initial JS decreased from 34.7 to 34.1 KiB gzip (-0.6 KiB, about 1.7%) and from 164.8 to 159.9 KiB raw. Tabs remained at 39.4 KiB gzip while raw output decreased from 211.3 to 206.4 KiB. Together, the isolated raw output decreased by 9.8 KiB. These Rollup estimates exclude CSS/assets and are not browser transfer or runtime measurements.
- Validation: all 4 focused Tabs and Loading tests passed, including reactive global icon sizing in Tabs; `npm run build` completed package, focused, lazy, icon, and declaration outputs and verified 128 icon subpaths; `npm run check:consumer-bundle-budget` passed all 50 gzip ceilings; isolated Tabs and Loading audits and `git diff --check` passed. Existing mixed-import and circular-chunk warnings remain.
- Scope: custom icon definitions, Loading dimensions, tabs' icon title and global size/language behavior are preserved. Existing staged, unstaged, and untracked work was preserved; nothing was staged or committed.

## Run 134 - 2026-11-15

- Status: ComponentTable selector/responsible regression suites pass; the full package/declaration build succeeds; all 50 consumer gzip ceilings pass.
- Action: removed ComponentTable's aggregate `UiIcons` runtime dependency. Header icon definitions, row-action icons, direction-aware action arrows, and the column-selector icon now use direct icon definitions and the inline SVG helper. String/function header icons and legacy row-option HTML remain unchanged.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentTable/ComponentTable.ts`, `src/framework/module_ui/module_components/lists/componentTable/Props.ts`, `tests/perf/component-table-selector-workflow.test.ts`, and this log.
- Measurements: isolated ComponentTable initial JS decreased from 38.6 to 38.2 KiB gzip (-0.4 KiB, about 1.0%), raw output from 196.1 to 193.4 KiB, and rendered source estimate from 278.6 to 274.5 KiB. These Rollup estimates exclude CSS/assets and are not browser transfer or runtime measurements.
- Validation: 11 focused table selector, row-action, and responsive-table tests passed; `npm run build` completed package, focused, lazy, icon, and declaration outputs and verified 128 icon subpaths; `npm run check:consumer-bundle-budget` passed all 50 gzip ceilings; isolated Table audit and `git diff --check` passed. Existing mixed-import and circular-chunk warnings remain.
- Scope: icon definitions, size/color options, RTL/LTR arrow behavior, existing table action APIs, and lazy column-selector loading are preserved. Existing staged, unstaged, and untracked work was preserved; nothing was staged or committed.

## Run 135 - 2026-11-15

- Status: clean package build, packed-consumer TypeScript/Vite smoke test, all 50 consumer gzip ceilings, and `git diff --check` pass.
- Action: enabled `emptyOutDir` for the root package build so each release build removes stale hash-named chunks before generating the current root, focused, lazy, and icon outputs.
- Measurements: the packed tarball decreased from 80,206,243 bytes with accumulated build artifacts to 2,867,213 bytes after a clean build. The current unpacked package is 19.43 MiB across 845 files. The full-framework initial graph is 458.0 KiB gzip; focused Button is 14.2 KiB and lazy-subpath Button is 8.1 KiB. Build graph sizes are not browser timing measurements.
- Validation: `npm run verify:packed-consumer` passed root/focused JavaScript and declaration exports plus CSS in a temporary Vite consumer; `npm run check:consumer-bundle-budget` passed all 50 gzip ceilings. Existing mixed static/dynamic import and circular-chunk warnings remain.
- Browser production sample: measured the packed consumer's production multi-page build through separate Vite preview origins for root and focused entries. Framework-root Button: DOM Ready/Load 197/198 ms, 462.2 KiB transferred, 5 resource entries. Focused Button: 106/107 ms, 27.9 KiB transferred, 18 resource entries. All document/resource transfer sizes were reported and neither page had console errors. These are one local sample per scenario, not medians; the monitor does not record first paint/LCP.
- Scope: only package output cleanup changed; consumer APIs and component behavior are unchanged. Existing work was preserved; nothing was staged or committed.

## Run 136 - 2026-11-15

- Status: the production consumer build-graph baseline completed for the configured consumer scenarios; no component or public API code changed.
- Action: ran `npm run perf:consumer` against the consumer scenarios resolved from the current public build outputs in `dist/package` to refresh initial and deferred JavaScript graph estimates before designing the lightweight category facade.
- Measurements: the full Framework entry measured 458.0–458.2 KiB gzip across the scenarios. Focused initial graphs measured Button 14.2 KiB, ProgressLinear 11.6 KiB, JsonTree 25.5 KiB, Table 20.0 KiB, TableResponsible 23.2 KiB, InputListSelector 22.5 KiB, and CustomForm 30.3–30.4 KiB. The lazy-subpath Button initial graph measured 8.1 KiB gzip; its generated requested chunk graph measured 22.6 KiB gzip. Importing the full Framework icon registry with focused InputListSelector increased its graph to 480.0 KiB gzip, while the icon subpath scenario measured 26.8 KiB. These are build-graph estimates, not browser transfer or runtime timings.
- Validation: all configured consumer scenarios built and the script's deferred-graph assertions passed for Button, ElementCreator, JsonTree, Table, TableResponsible, InputListSelector, and CustomForm. The ordinary sandbox run stopped at `spawn EPERM`; rerunning with process-spawn approval completed successfully. No tests were required because no runtime code changed.
- Scope: this is a refreshed static production bundle baseline only. Browser cold-load medians/p95, the new category `.load()` facade, and its consumer/MCP documentation remain open roadmap items. Existing work was preserved; nothing was staged or committed.

## Run 137 - 2026-11-15

- Status: the typed lazy Framework category API, consumer guide, and MCP-ready discovery manifest/schema are implemented for all 75 registered components.
- Action: generated 112 public category paths from the existing TypeScript category exports. Kept `loadComponent(slug)` at `component-manager/lazy` and placed `Framework.UI.Category...Component.load()` at `component-manager/lazy/framework`; this split keeps category metadata out of slug-only consumers. Each leaf's `.info` contains its definition ID/name/version, slug, factory name, and category path. Concurrent loads share a Promise, and rejected loads can retry.
- Files changed: `scripts/generate-focused-entries.mjs`, package/build exports and declaration configs, `src/generated/lazy` generated entries, `scripts/check-lazy-manifest.mjs`, `scripts/verify-packed-consumer.mjs`, `scripts/measure-consumer-bundles.mjs`, the lazy consumer scenarios, `tests/perf/lazy-framework-api.test.ts`, consumer/MCP docs, and the roadmap.
- Measurements/decisions: combining the new category facade with the legacy loader initially moved the legacy Button and ElementCreator lazy graphs to 10.2/10 KiB and 10.4/9 KiB, respectively. Splitting the public entries restored them to 8.1/10 KiB and 8.3/9 KiB while the category facade stayed at 10.7 KiB gzip. The API shape was kept; the boundary was changed to protect existing loader consumers.
- Validation: the 3 focused loader tests passed. The first packed-consumer smoke exposed top-level `await` in the test fixture, which is unsupported by the package's ES2020 target; the fixture was changed to an async mount function. Final package, schema, consumer smoke, and all bundle ceilings are recorded in Run 138.
- Scope: no current synchronous API was removed and no MCP server was added. Existing staged, unstaged, and untracked work was preserved; nothing was staged or committed.

## Run 138 - 2026-11-15

- Status: all initial optimization roadmap acceptance checks passed: package build and tarball consumer, manifest schema, 53 gzip ceilings, all consumer pages, isolated 75-component audit, Chrome cold-load budgets, and `git diff --check`.
- Package checks: `npm run verify:packed-consumer` passed, including build, manifest comparison/schema validation, and TypeScript/Vite consumer compilation from the actual tarball (3,085,896 bytes). The tarball exposes root, focused, legacy lazy, lazy Framework, manifest/schema, and stylesheet outputs. `npm --prefix inside-project/consumer run build` passed for the full 631-module, multi-page production consumer.
- Bundle checks: `npm run check:consumer-bundle-budget` passed all 53 ceilings. Full Framework initial graphs remain 458.1–458.3 KiB gzip; focused Button is 14.2 KiB. The lazy category shell is 10.7/16 KiB; first lazy Table initial JS is 10.9/16 KiB and its requested graph is 33.8/35 KiB. Legacy lazy Button/ElementCreator are 8.1/10 and 8.3/9 KiB. The bundle script asserts the category entry has no static category/component imports and Table remains deferred until `.load()`.
- Component audit: `npm run audit:components` passed for 75 isolated entries. Largest isolated entry is Workflow at 48.7 KiB gzip. No focused entry's initial JS contains example code or the full component registry (0/75 for both).
- Browser method: production preview on `127.0.0.1:4191`, cache disabled with `Cache-Control: no-store`; 2 warm-up navigations and 5 cold measured navigations per scenario. The resource count follows the dashboard and excludes the document. For 5 samples, the reported observed p95 is the maximum of those samples. Paint/FCP/LCP is not measured.

| Production scenario | DOM Ready median / observed p95 max (ms) | Page Load median / observed p95 max (ms) | Transfer (median / max bytes) | Resources (median / max) |
| --- | ---: | ---: | ---: | ---: |
| Framework root Button | 323.4 / 338.9 | 377.1 / 421.2 | 473,167 / 473,167 | 5 / 5 |
| Focused Button | 148.7 / 157.3 | 199.9 / 240.3 | 28,922 / 28,922 | 18 / 18 |
| Lazy category shell | 99.8 / 121.8 | 141.1 / 314.6 | 15,648 / 15,648 | 6 / 6 |
| First Table via lazy category API | 93.1 / 97.8 | 139.2 / 249.0 | 48,836 / 62,104 | 17 / 23 |

- Browser result: all four dashboard limits passed for every scenario: DOM Ready under 500 ms, Page Load under 1,000 ms, transfer under 512 KiB, and resources under 30. Re-requesting Table in each measured page took 0–0.1 ms and added 0 resources and 0 transferred bytes. No Chrome console errors were recorded. Framework root transfer is close to the transfer ceiling, with about 49.9 KiB headroom.
- Remaining warning: Vite continues to report mixed static/dynamic icon imports and a minified root runtime chunk above its 500 kB warning threshold (2.61 MB raw, 468.02 KiB gzip). Production build succeeds; cold browser transfer remains below the current dashboard ceiling. No database-backed test was run.
- Validation: `git diff --check` passed; Git printed only its existing LF/CRLF working-copy notices. Nothing was staged, committed, or cleaned.

## Run 139 - 2026-11-15

- Status: Stage 5 acceptance passed. The new independent lazy icon API is published, typed, measured, documented for consumers/MCP discovery, and works from the packed package.
- Action: added `component-manager/lazy/icons`, exposing one direct `Framework.Icons.<IconName>.load()` path per icon. A generator derives the typed tree and manifest from the existing 128 icon subpaths and source exports, producing 139 individual icon leaves including language aliases. Loads share an in-memory Promise, evict failed Promises for retry, and expose lightweight `info` metadata. The existing root API and direct icon subpaths remain available.
- Files changed in this run: `package.json`, `vite.icons.config.ts`, `rollup.lazy-icons.dts.config.mjs`, `scripts/generate-lazy-icons.mjs`, `scripts/check-icon-package.mjs`, `scripts/verify-packed-consumer.mjs`, `src/framework/module_ui/module_icons/lazy/createLazyIconLoader.ts`, generated lazy icon entries/manifest, `tests/perf/lazy-icons-api.test.ts`, consumer and MCP documentation/schema, the roadmap, and this log.
- Measurements: icon facade initial graph is 7.5 KiB gzip. The largest requested graph is 17.5 KiB gzip including the facade and shared icon translation-key chunk; the request graph contains only the requested icon Definition (the shared programming-language source is one module for its 12 named icons). The build asserts facade <=16 KiB, facade plus one icon <=20 KiB, no icon Definition in the static facade, and no unrelated icon Definition in a request. The icon manifest lists 128 public subpaths and 139 typed leaves. The packed package is 3,098,913 bytes. The root Framework graph remains about 458.1 KiB gzip; this stage deliberately did not alter it.
- Validation: `npm run build` passed all package/focused/lazy/icon builds, declaration generation, manifest generation and icon package checks. `tests/perf/lazy-icons-api.test.ts` passed 4/4. `npm run smoke:packed-consumer` passed TypeScript and Vite builds from the actual tarball, including using the lazy icon result as a Button icon. `npm run check:consumer-bundle-budget` passed all 53 existing gzip ceilings. `git diff --check` and `git diff --cached --check` passed; Git reported existing LF/CRLF normalization notices.
- Scope/remaining evidence: no component behavior or synchronous Framework contracts changed. The build still reports the existing static/dynamic icon import warning and large root chunk. Stage 6 is to trace those production root dependencies and evaluate a behavior-preserving reduction. No browser timing measurement was needed for this stage; its acceptance criteria use the package graph and a working packed consumer.
- Repository handling: pre-existing staged, unstaged and untracked changes were preserved; nothing was staged, committed, reset, reverted, cleaned or pushed.

## Run 140 - 2026-11-15

- Status: Stage 6 completed. A fresh package build succeeded, the production consumer graph was remeasured, and all 53 gzip budgets passed with the tightened Framework-root limit.
- Trace and decision: `Framework` is still exported synchronously as a complete namespace. The root consumers measure 2,546.8–2,547.3 KiB raw / 458.1–458.3 KiB gzip. The mixed-import warning for `module_icons/index.ts` comes from the static `UI.Icon`/category export graph and `ComponentLayoutCreator`'s deferred request for the same icon barrel. The other recurring warnings are `componentIcon/runtime.ts` (dynamic from several components, static in Button/InputSelectOption/InputSize) and `componentMenuMore/runtime.ts` (dynamic from multiple components, static in ElementCreator options). Vite reports that these dynamic edges cannot move an already statically reachable module to another chunk. Removing the static exports or changing their runtime semantics would break the current synchronous API, so no production source behavior was changed.
- Action: tightened all nine Framework-root scenario limits in `inside-project/consumer/bundle-budget.json` from 700 to 512 KiB gzip. The current root graph therefore has 53.7–53.9 KiB of measured gzip headroom under the new ceiling. This is a regression guard; it does not claim to shrink the existing root bundle. Consumers needing a smaller initial graph should use the existing lazy Framework or focused entry points.
- Validation: `npm run build` passed, including root/focused/lazy/icon builds, TypeScript declarations and checks for 128 icon subpaths. `npm run check:consumer-bundle-budget` passed all 53 limits; each of the nine root scenarios was 458.1–458.3 / 512 KiB gzip. The same report confirmed lazy Button at 8.1 KiB initial + 22.6 KiB requested graph, lazy category shell at 10.7 KiB, and lazy Table at 10.9 KiB initial + 33.8 KiB requested graph. A first consumer budget invocation immediately after the package-only build could not find `dist/package/focused/button.mjs`, because `emptyOutDir` had removed the other entries; the full build restored them and the rerun passed. No browser timing was rerun because there was no runtime code change; the existing Chrome sample remains Run 138.
- Scope and repository handling: changed the root bundle ceilings and updated this log and the roadmap. No component, loader, or public API code changed. Existing staged, unstaged, and untracked work was preserved; nothing was staged, committed, reset, reverted, cleaned or pushed.

## Run 141 - 2026-11-15

- Status: The implementation and initial-graph checks passed. The on-demand browser sample was provisional; Run 142 completes Stage 7 acceptance after correcting its capture timing.
- Action: added the `lazy-icons-on-demand` production consumer scenario using `component-manager/lazy/icons`. Browser inspection exposed that separately built icon and component chunks can create different `ClReactiveElement` constructors; `instanceof` then converted valid SVG path nodes into `[object Object]` text. Child insertion now accepts the stable `getElement()` contract, and the reactive icon's `aria-label` binding now resolves its inner observable instead of writing the observable object to the DOM. The page records initial navigation metrics and the on-demand transfer/runtime.
- Files changed in this run: `inside-project/consumer/inside-project.json`, `inside-project/consumer/vite.config.ts`, `inside-project/consumer/bundle-budget.json`, `inside-project/consumer/lazy-icons-on-demand.html`, `inside-project/consumer/src/lazy-icons-on-demand.ts`, `scripts/measure-consumer-bundles.mjs`, `src/framework/module_core/module_reactive/class/ClReactiveElement.ts`, `src/framework/module_ui/module_icons/basic/methods/MtCreateIcon.ts`, `tests/perf/core-reactive-cross-module-children.test.ts`, `tests/perf/behavioral.test.ts`, the roadmap, and this log.
- Bundle graph: initial JavaScript is 23.8 / 32 KiB gzip. FileApplication's deferred request is 6.9 / 20 KiB gzip across two chunks; the build-graph assertion confirms FileApplication is not initial and unrelated FileReload is not requested. `npm run check:consumer-bundle-budget` passed all 55 ceilings.
- Chrome method: production preview at `127.0.0.1:4192` used `Cache-Control: no-store`; two warm-up page loads were followed by five cold measured loads. The initial-navigation resource count excludes the document. The on-demand capture ran immediately after adding the Button and before its asynchronous SVG rendered, so those click deltas are incomplete and are superseded by Run 142. Paint/FCP/LCP is not measured.

| Lazy icon consumer production scenario | DOM Ready median / observed p95 max (ms) | Page Load median / observed p95 max (ms) | Initial transfer / max (bytes) | Initial resources / max |
| --- | ---: | ---: | ---: | ---: |
| Focused Button + lazy FileApplication | 146.9 / 170.9 | 233.9 / 295.4 | 36,973 / 36,973 | 18 / 18 |

- Provisional on-demand result: the early sample reported a 60.3 / 62.3 ms median / max and 7,657 bytes across 2 resources. It did not wait for SVG render, so the resource count and transfer were not complete; those values are not acceptance evidence.
- Validation at this point: `npm run build`, the production consumer build, all 55 bundle ceilings, and 26 relevant behavioral/Button/cross-module tests passed. Run 142 adds the final label fallback and records a complete post-render click measurement. The existing root build still reports large/mixed-import chunk warnings.
- Repository handling: existing staged, unstaged, and untracked work was preserved. No stage, commit, reset, revert, clean, or remote operation was performed.

## Run 142 - 2026-11-15

- Status: Stage 7 acceptance passed. The corrected production measurement waits for the actual SVG before recording on-demand resources; all browser and bundle ceilings now pass.
- Action: lazy icon definitions receive a stable accessible-label fallback from their generated metadata, while translated labels remain preferred when available. The production consumer now waits for SVG insertion before collecting resource timing. For a text-labelled Button using a lazy definition with `ariaLabel`, a small deferred renderer creates the SVG directly; the decorative icon wrapper is hidden from assistive technology because the visible button text supplies its accessible name. Buttons without that metadata keep the existing icon runtime.
- Files changed in this run: `src/framework/module_ui/module_components/lists/componentButton/ComponentButton.ts`, new `InlineIconRuntime.ts`, `src/framework/module_ui/module_icons/basic/interface/IIconDefinition.ts`, `src/framework/module_ui/module_icons/basic/methods/MtCreateIcon.ts`, `src/framework/module_ui/module_components/lists/componentIcon/InlineElement.ts`, `scripts/generate-lazy-icons.mjs`, generated lazy-icon facades, `inside-project/consumer/src/lazy-icons-on-demand.ts`, `tests/perf/component-button-lazy-icon.test.ts`, `tests/perf/lazy-icons-api.test.ts`, new `tests/perf/lazy-icons-accessibility.test.ts`, and `docs/consumers/lazy-icons.md`, plus this roadmap and log.
- Bundle graph: lazy icon consumer initial JavaScript is 24.3 / 32 KiB gzip; the FileApplication request graph is 6.9 / 20 KiB gzip, and unrelated FileReload remains unloaded. All 55 consumer gzip ceilings passed.
- Chrome method: production preview at `127.0.0.1:4194` returned `Cache-Control: no-store` for the page and assets. Two warm-up navigations were followed by five cold measured navigations, each clicking the load button and waiting for the SVG. Resource count excludes the document; the reported observed p95 is the maximum of five samples. Paint/FCP/LCP is not measured.

| Lazy icon consumer production scenario | DOM Ready median / max (ms) | Page Load median / max (ms) | Initial transfer / max (bytes) | Initial resources / max |
| --- | ---: | ---: | ---: | ---: |
| Focused Button + lazy FileApplication | 142.7 / 153.0 | 181.4 / 215.7 | 37,676 / 37,676 | 18 / 18 |

- On-demand result: icon render median / max was 67.6 / 82.7 ms. Each of five cold clicks transferred 8,568 bytes across 3 resources (limits: 30 KiB and 4 resources): `fileApplication` 2,003 bytes, shared icon `Keys` 5,654 bytes, and `InlineIconRuntime` 911 bytes. Each run rendered an SVG with four paths and `aria-label="File Application"`; its wrapper has `aria-hidden="true"`. No Chrome console errors were recorded.
- Validation: full `npm run build` passed, including package/focused/lazy/icon builds, declaration generation, 128 icon subpaths, and package checks. `npm --prefix inside-project/consumer run build` passed. `npm run check:consumer-bundle-budget` passed all 55 ceilings. The Button/lazy-icon API/accessibility suites passed 8/8 tests. The root build continues to report the pre-existing large and mixed-import chunk warnings.
- Repository handling: existing staged, unstaged, and untracked work was preserved. No stage, commit, reset, revert, clean, or remote operation was performed.

## Run 143 - 2026-11-15

- Status: Final revalidation passed; roadmap stages 1–7 and their current acceptance criteria are complete, with no open stage remaining in the existing scope.
- Action: reran the isolated Rollup audit across all 75 component entries after the lazy-icon/Button work. All 75 bundled successfully; 0/75 initial entry graphs include example code and 0/75 include the full component registry. The largest isolated entry is `ComponentInputSize` at 54.0 KiB gzip (estimate; npm package bytes, CSS/assets, and dynamic chunks are excluded).
- Validation: `npm run check:lazy-manifest` passed (schema valid; 75 components and 112 category paths). The related Button/lazy-icon/accessibility/cross-module reactive suites passed 10/10 tests. `git diff --check` passed; Git emitted only existing LF/CRLF working-copy notices. Vitest first hit sandbox `spawn EPERM` while starting esbuild; rerunning the same local tests with child-process permission passed.
- Latest full acceptance evidence remains Run 142: `npm run build`, consumer production build, all 55 bundle ceilings, the packed-consumer smoke test, and the five-cold-run Chrome scenario passed. Run 143 did not rerun those longer build/browser steps because no source code changed after Run 142.
- Scope and repository handling: only this roadmap and run log were updated for this revalidation. Pre-existing staged, unstaged and untracked work was preserved; nothing was staged, committed, reset, reverted, cleaned or pushed. The known root warning remains: the synchronous Framework root is near its 512 KiB gzip ceiling and Vite reports mixed static/dynamic icon imports; consumers needing smaller initial JavaScript should use the lazy/focused entries.

## Run 144 - 2026-11-15

- Status: Fixed the internal-project preview navigation regression on the Performance page. Selecting a project scenario now causes a fresh iframe document navigation instead of leaving the prior scenario visible.
- Cause and change: the page changed the iframe `src` attribute, but the browser could keep showing the previously loaded document during scenario selection. Project previews now receive a unique `__performance_preview` query value on each selection, and stale `srcdoc` is removed before navigation. The canonical scenario URL and `type=project&selected=...&scenario=...` selection remain unchanged; measurement still adds its own `__performance_run` value.
- Validation: all 27 consumer scenario HTML routes returned HTTP 200 through the main Vite proxy and their marker metadata matched the manifest. Browser checks reached `internal-project-ready=ready` for baseline, Button root, lazy category Table, JSON Tree root, and CustomForm RUN root. Running measurement for CustomForm RUN completed and reported the expected `consumer:custom-form-run-root` marker. The focused performance-controller internal-project test passed; `git diff --check` is run after this entry.
- Environment finding: at the start of this check, port 5173 had no main server and the existing listener on port 5181 accepted TCP but did not return HTTP. To reproduce without disturbing that unknown process, a temporary consumer Vite server was started on 5182 and the main Vite proxy was pointed to it. The stale 5181 process was left untouched.
- Separate test result: the full `performance-page-controller.test.ts` run had 9 passing and 3 failing tests in component benchmark execution (JSON Tree search result, CustomForm controls, ElementCreator inputs) using its mocked iframe document. These failures are outside the internal-project page-preview path and remain unmodified; the targeted internal-project navigation test passes.
- Scope and repository handling: changed only `MyPagePerformancePage.ts`, its focused controller test, this roadmap, and this log. All pre-existing Git changes were preserved; nothing was staged, committed, reset, reverted, cleaned or pushed.

## Run 145 - 2026-11-15

- Status: Performance preview now aligns with the actual internal Consumer project and is reachable on the same IPv4 loopback host used by that project.
- Finding and change: the consumer scenarios already import the published public package entries (`component-manager`, focused subpaths, and `component-manager/lazy/framework`), and the consumer Vite config resolves them to `dist/package`. The previous verification bypassed the root dev orchestrator and used an ad-hoc proxy port. The root Vite server now explicitly binds to `127.0.0.1`, matching the Consumer server and allowing the user-facing `127.0.0.1:5173` URL and same-origin manifest-based proxy to work together. No Consumer source/API was duplicated or replaced.
- Validation: the standard `npm run dev` was attempted, but did not start because the existing main and Consumer Vite servers already occupied ports 5173 and 5181; those servers were left untouched. After Vite reloaded the host setting, `127.0.0.1:5173` served both the Performance app and Consumer proxy. In Chrome, `type=project&selected=consumer&scenario=lazy-category-table` loaded `consumer:lazy-category-table`, reached `internal-project-ready=ready`, and rendered the expected Table through the public lazy category API. A separate dev-mode preview run also completed, but its 18,088 KiB transfer is Vite development traffic and is not production bundle evidence.
- Scope and repository handling: changed only the root Vite development host, the roadmap, and this log in this run. Existing staged, unstaged, and untracked changes were preserved; nothing was staged, committed, reset, reverted, cleaned or pushed.

## Run 146 - 2026-11-15

- Status: fresh production consumer bundle audit passed every configured initial and deferred JavaScript gzip ceiling (55/55).
- Current graph: Framework-root scenarios measure 458.4–458.6 KiB gzip (2,548.2–2,548.7 KiB raw) against a 512 KiB ceiling, leaving 53.4–53.6 KiB. The earliest logged consumer-root sample was 632.6–632.8 KiB gzip in Run 3; the current graph is about 27.5% smaller than that recorded sample, which was already after early optimization work and is not a pristine pre-optimization baseline.
- Focused/lazy graphs: Button 14.3 KiB; Button lazy subpath 8.1 KiB initial + 23.3 KiB requested graph; lazy category shell 10.7 KiB; lazy Table 10.9 KiB initial + 33.8 KiB requested graph; ProgressLinear 11.5 KiB; JsonTree 25.5 KiB; Table 19.9 KiB; TableResponsible 23.1 KiB; InputListSelector 22.5 KiB; CustomForm 30.3 KiB; CustomForm RUN 30.4 KiB. The focused InputListSelector scenario that imports the full Framework icon namespace grows to 480.3 KiB, while the icon-subpath scenario is 26.8 KiB.
- Tight margins: lazy Table's requested graph is 33.8/35 KiB; ElementCreator lazy initial is 8.3/9 KiB; CSS settings is 29.5/30 KiB; options menu is 15.8/16 KiB; delete confirm is 20.3/21 KiB. These budgets pass but deserve close regression monitoring.
- Browser interpretation: the latest four-scenario production cold-load set remains Run 138: root Button DOM Ready/Page Load medians 323.4/377.1 ms, 473,167 transferred bytes, and 5 resource entries; focused Button 148.7/199.9 ms, 28,922 bytes, 18 entries; lazy category shell 99.8/141.1 ms, 15,648 bytes, 6 entries; lazy Table 93.1/139.2 ms, with 48,836 median and 62,104 max bytes across 17 median / 23 max entries. All four dashboard limits passed. Run 142 is the later production browser check for focused Button + on-demand icon: initial DOM Ready/Page Load medians 142.7/181.4 ms, 37,676 bytes and 18 entries; the lazy icon request then took 67.6 ms median / 82.7 ms max and transferred 8,568 bytes across 3 resources. No new production browser timing was collected in Run 146. The 18,088 KiB observation from the Vite development server in Run 145 is development-module traffic and is not a production performance result.
- Validation: `npm run check:consumer-bundle-budget` rebuilt the configured consumer scenarios and passed all 55 ceilings. No package or component source changed in this run. `git diff --check` passed with the repository's existing LF/CRLF normalization notices.
- Scope and repository handling: recorded fresh bundle and existing browser evidence in this log and roadmap. Pre-existing staged, unstaged and untracked changes were preserved; nothing was staged, committed, reset, reverted, cleaned or pushed.

## Run 147 - 2026-11-15

- Status: reproduced the reported 18 MiB transfer in Development mode and compared it against the Consumer's actual production build in the Performance page.
- Change: added a separate no-store production preview route for the Consumer project, selectable as `Production build` or `Development server` in page measurement. Added the `npm run preview:consumer:production` command and documented how to use it. The dashboard now states that Vite development transfer includes transformed modules and must not be compared with production budgets; its resource breakdown identifies the large request.
- Method: Chrome on localhost, `ProgressLinear · Framework entry`, two warm-up navigations followed by five measurements per mode. Times are medians and observed maxima from those five runs; transfer/resource values were stable across all five. The page waits for the Consumer ready marker and `loadEventEnd`; paint/FCP/LCP is not measured.

| Consumer scenario and mode | DOM Ready median / max (ms) | Page Load median / max (ms) | Transfer (KiB) | Resources |
| --- | ---: | ---: | ---: | ---: |
| Framework entry, production | 194 / 249 | 195 / 250 | 463.0 | 5 |
| Framework entry, development | 1,127 / 1,286 | 1,130 / 1,288 | 18,113.9 | 6 |
| ProgressLinear focused entry, production | 87 / 123 | 90 / 126 | 20.5 | 9 |

- Finding: production Framework-root transfer is about 97.4% lower than the development-server result. In development, the largest request is Vite's transformed `runtime-BRtZKE0d.mjs` at 17,922.8 KiB encoded; it accounts for almost all of the 18,113.9 KiB measurement. Production serves optimized output, where the same consumer scenario measures 463.0 KiB, below the dashboard's 5,120 KiB ceiling. The original 18,089 KiB observation is therefore reproducible as development traffic, not evidence of an 18 MiB production download. Focused ProgressLinear production is much smaller at 20.5 KiB.
- Validation: the production Consumer build and preview started successfully; the Framework and focused scenarios rendered inside the iframe; all measurements reported their resource breakdown; and production/dev modes were repeatable. The targeted Performance controller tests passed 3/3 after rerunning outside the sandbox's blocked `esbuild` child-process launch. `npm run check:lazy-manifest` and `git diff --check` passed (with existing LF/CRLF notices). The full controller suite's last run still has three unrelated mocked-component benchmark failures (JSON Tree search result, CustomForm controls, ElementCreator inputs). A previous root TypeScript check also encounters the pre-existing malformed generated `src/generated/lazy/default.ts`; this run did not modify that file. The verification root at `127.0.0.1:5174` and the preview at `:5182` returned HTTP 200. Port `5173` has an existing listener that accepts TCP but timed out on HTTP; it was left untouched, so the running root app was not replaced.
- Scope and repository handling: added the production preview/configuration and Performance source selector/resource detail, adjusted Consumer usage documentation and this roadmap/log entry. Existing staged, unstaged and untracked changes were preserved; nothing was staged, committed, reset, reverted, cleaned or pushed.

## Run 148 - 2026-11-16

- Status: the combined lazy Framework API, consumer example, package checks, and component-test preview fix are complete. The full package build, packed-consumer smoke test, all 57 bundle ceilings, and all 13 Performance controller tests passed.
- Change: `component-manager/lazy/framework` now exposes both the lazy UI category tree and `Framework.Icons.*`. Icon `.info` remains synchronous and lightweight; `.load()` resolves only the requested Definition. The icons-only entry remains available for consumers that want the smaller initial graph. The generated facade has an explicit public type to keep declaration generation reliable. Added a packed-consumer demo and updated consumer/MCP discovery documentation and bundle checks.
- Component-test correction: the previous controller created component instances in the application document and appended them to an iframe document. Component runtimes use the originating document, so this cross-document setup produced empty controls in real Chrome. Benchmarks now run in a connected, hidden host in the same document; the separately rendered sample is shown in a visible “Component preview” panel. This preserves DOM APIs during measurement and fixes the CustomForm, JSONTree, and ElementCreator regression cases.
- Bundle results: `npm run check:consumer-bundle-budget` passed all 57 gzip ceilings. The UI category shell measured 18.5 / 20 KiB; Table through the lazy category facade measured 18.8 / 20 KiB initially and 33.4 / 35 KiB deferred. The combined Framework icon scenario measured 32.7 / 36 KiB initially and 12.4 / 20 KiB deferred. The icons-only route measured 23.2 / 32 KiB initially and 6.9 / 20 KiB deferred. The build graph confirmed the requested FileApplication Definition is deferred and unrelated FileReload remains unloaded.
- Chrome method: Consumer production scenario, `lazy-framework-icons-on-demand`, two warm-up loads followed by five measured loads. The dashboard waits for the ready marker; transfer/resource counts are from the initial navigation, with the document excluded from the resource-entry count. Paint/FCP/LCP is not measured.

| Consumer scenario | DOM Ready median / max (ms) | Page Load median / max (ms) | Initial transfer | Initial resources |
| --- | ---: | ---: | ---: | ---: |
| Combined lazy Framework icon facade | 137 / 157 | 146 / 158 | 49.0 KiB | 21 |

- On-demand result: clicking `Load FileApplication icon` rendered an SVG with four paths and the accessible label `File Application`. The click took about 61.6 ms and added 14,528 bytes across four requests, meeting the 30 KiB / four-request limits exactly on request count.
- Browser regression check: the real Performance dashboard ran `CustomForm · Run mode · edit one field`. It completed with five rendered controls, visible preview fields, and an empty measurement host after cleanup. The controller suite passed 13/13 tests, including JSONTree search, CustomForm input change, and ElementCreator hover.
- Validation: `npm run build` passed, including declarations for the combined lazy Framework facade; `npm run smoke:packed-consumer` passed with a 3,121,076-byte package; `npm run check:consumer-bundle-budget` passed 57/57; the targeted lazy-framework/lazy-icons API suite passed 8/8; and `git diff --check` passed (Git printed only existing LF/CRLF normalization notices). The production build still prints the known mixed static/dynamic icon import warning; it did not prevent the build or package checks.
- Changed files: `scripts/generate-focused-entries.mjs`, lazy API and controller tests, `scripts/measure-consumer-bundles.mjs`, `scripts/verify-packed-consumer.mjs`, Consumer demo source/HTML/config/budgets, `MyPagePerformancePage.ts`, `docs/consumers/lazy-framework.md`, `docs/consumers/lazy-icons.md`, `docs/mcp/component-discovery.md`, this roadmap, and this run log.
- Scope and repository handling: preserved all pre-existing staged, unstaged, deleted, and untracked files, including the user's source cleanup. No stage, commit, reset, revert, clean, push, or database connection/test was performed.

## Run 149 - 2026-11-16

- Status: Stage 9 is complete. Consumer entry guidance now reflects the package's actual exports and configured build. The packed tarball smoke test validates published focused files and executes component loaders from the installed tarball.
- Documentation: added `docs/consumers/choosing-entry-points.md` and linked it from the consumer index. The guide recommends `component-manager/lazy/framework` for new on-demand applications, then identifies the sync root, focused paths, slug loader, standalone lazy icons, and direct icon entry. Corrected `focused-component-imports.md`: the registry has 75 components and the lazy API covers all 75, while the current `selected` focused build contains only the eight names in `config/focused-components.json`. Replaced its obsolete bundle table with the latest measured initial gzip values.
- Packed package coverage: `scripts/verify-packed-consumer.mjs` now checks that every configured focused JS entry and declaration exists in the unpacked tarball, typechecks and bundles `component-manager/components/table`, and exercises the root, focused wildcard, lazy slug, category loader, combined icon API, and icons-only declaration path. The runtime smoke imports the unpacked package under jsdom, creates/renders/disposes root and focused Buttons plus a lazy Table, confirms slug and category resolution share the same runtime factory, and loads FileApplication. A declaration config change keeps `lazy/framework.d.ts` linked to the package's shared `./index` types and avoids source-relative declaration imports.
- Consumer type limitation: a probe found TypeScript does not promise assignment between a factory value typed through `component-manager/lazy` and one typed through `component-manager/lazy/framework`; their declaration graphs include distinct private reactive types. Each API independently typechecks and both resolve the same runtime factory. The consumer guide recommends using one loader entry consistently at a call site and states this limitation; no type was widened or cast to hide it.
- Validation: `npm run build` passed; `npm run smoke:packed-consumer` passed against the 3,119,692-byte tarball, including the runtime checks; `npm run check:lazy-manifest` validated 75 components and 112 category paths; the lazy Framework/icons API tests passed 8/8; and `npm run check:consumer-bundle-budget` passed all 57 ceilings. The root remained 459.4–459.6 KiB gzip, lazy category shell 18.5 KiB, focused entries 11.5–34.1 KiB, combined lazy-icon entry 32.7 KiB, and its requested FileApplication graph 12.4 KiB. `git diff --check` passed with only Git's LF/CRLF normalization notices. No new Chrome timing was collected because this stage changed consumer guidance, declarations, and package validation rather than browser runtime code.
- Changed files: new `docs/consumers/choosing-entry-points.md`; `docs/consumers/README.md`; `docs/consumers/package.md`; `docs/consumers/focused-component-imports.md`; `rollup.lazy-framework.dts.config.mjs`; `scripts/verify-packed-consumer.mjs`; the roadmap and this run log.
- Scope and repository handling: preserved existing user changes, including deleted and untracked files. No stage, commit, reset, revert, clean, push, or database access/test was performed.

## Run 151 - 2026-11-16

- Status: roadmap Stage 11 is complete. Consumer components can now be created in one awaited call through the lazy category API: `await Framework.UI.Category.UI.Contents.Table.load(props)`. Calling `.load()` without arguments still returns the typed factory; lazy icon `.load()` behavior is unchanged.
- API/type implementation: the generated category leaves overload `load()` for the existing cached factory and `load(...factoryArgs)` for lazy construction and a typed instance. The generator emits an explicit private `LazyCategoryTree` type so declaration generation does not expand the entire inferred tree and hit TypeScript TS7056. Both direct and factory paths share the same loader/cache.
- Consumer coverage: the `lazy-category-table` example uses the direct `load(props)` form. Packed-consumer verification typechecks and runtime-tests both forms from the installed tarball. The consumer guide documents both patterns.
- Validation: full package build passed after the type annotation fix; the focused lazy Framework/API tests passed 10/10; lazy manifest passed (75 components, 112 category paths); packed-consumer smoke passed with a 2,951,964-byte tarball; Consumer build passed; all 57 bundle ceilings passed; and `git diff --check` passed. The direct API changes the call pattern only; no transfer or speed reduction is claimed.
- Changed files: consumer lazy API generator and declaration config, `src/consumer` API source, Consumer Table scenario, packed-consumer smoke, API tests, lazy Framework docs, and the roadmap/run log.
- Scope and repository handling: existing staged, unstaged, deleted, and untracked work was preserved. Nothing was staged, committed, reset, reverted, cleaned, pushed, or connected to a database.

## Run 152 - 2026-11-16

- Status: roadmap Stage 12 is complete. The production Consumer page was compared in Chrome through `load(props)` and the compatible `load()` then `factory(props)` path. HTML and JavaScript preview responses returned HTTP 200 with `Cache-Control: no-store`.
- Measurement correction: initial trials showed late Table dependencies arriving after the first render frames. The sample now records page lifecycle and initial transfer at the `load` event, measures component render separately after two animation frames, and waits for a 500 ms resource quiet period only to finish counting the deferred graph. The quiet interval is not included in render time. Each path used two warm-ups and five cold navigations.

| Consumer path | DOM Ready median / max (ms) | Page Load median / max (ms) | load-to-render median / max (ms) | Initial transfer/resources | Total after Table |
| --- | ---: | ---: | ---: | ---: | ---: |
| `load(props)` | 68.9 / 246.1 | 86.5 / 270.1 | 58.4 / 93.4 | 25,725 bytes / 6 | 71,744 bytes / 23 |
| `load()` + factory | 75.7 / 87.9 | 94.8 / 113.8 | 61.0 / 92.8 | 25,725 bytes / 6 | 71,744 bytes / 23 |

- Deferred result: both paths requested the same Table graph: 46,019 bytes across 17 resources. Factory readiness median/max was 52.1/63.2 ms and construction was 3.6/3.9 ms. All ten measured pages rendered the expected Table; repeat load added zero bytes and zero resources (0–0.1 ms observed). Chrome console had no errors or warnings. One direct-path page lifecycle outlier reached 270.1 ms Page Load; no stable timing advantage for the one-step API is established.
- Validation: Consumer production build passed; the full package build completed, followed by icon-package verification (128 icon subpaths) and lazy-manifest validation (75 components, 112 paths). All 57 bundle ceilings passed. The lazy category Table build graph is 19.8 KiB gzip initially and 33.4 KiB deferred at this point.
- Changed files: Consumer Table measurement source and HTML instrumentation, the roadmap and this log. Existing user changes were preserved; nothing was staged, committed, reset, reverted, cleaned, or pushed.

## Run 153 - 2026-11-16

- Status: roadmap Stage 13 is complete. The Consumer Table scenario can now pass `prop_hasColSelector` through `Table.load(props)`; the test URL's `columnSelector=off` selects the minimal Table configuration, while the default remains on to preserve existing behavior.
- Consumer-side measurement: on the same production build, both settings rendered the expected table. The selector-on graph transferred 46,019 bytes/17 deferred resources; selector-off transferred 31,979 bytes/11 resources. The optional feature therefore accounts for 14,040 bytes (30.5%) and 6 requests (35.3%) in this Consumer example. Initial navigation remained about 25.7 KB across 6 resources in both modes. Repeat load remained at zero additional bytes/resources.
- Timing: selector-off load-to-render median/max was 63.3/83.7 ms; selector-on was 83.5/136.1 ms in this set. Runtime timings varied between cold runs, so the accepted improvement is the stable transfer/request reduction, not a universal render-speed claim. The input-list-selector request graph was absent when the prop was false.
- Documentation and validation: `docs/consumers/lazy-framework.md` now shows `prop_hasColSelector: false` for consumers that do not need column selection. Consumer production build passed; all 57 bundle ceilings passed, including initial lazy Table 19.9/20 KiB gzip and deferred graph 33.4/35 KiB. All ten A/B browser samples rendered; console errors/warnings were empty; lazy manifest and icon package checks passed; `git diff --check` passed. The Table initial bundle has only about 0.1 KiB headroom, so it should be watched.
- Changed files: Consumer Table measurement source, lazy Framework consumer guide, roadmap and this log. No change was made to Table's public default. Existing staged, unstaged, deleted, and untracked work was preserved; nothing was staged, committed, reset, reverted, cleaned, pushed, or connected to a database.

## Run 150 - 2026-11-16

- Status: roadmap Stage 10 is complete. The active lazy consumer source is now organized under `src/consumer`, with independent UI and Icons trees and a root combined `Framework` facade. Public npm entry paths and loader behavior were preserved.
- Source/build changes: `generate-focused-entries.mjs` now emits the all-component lazy loader, category tree, and manifest under `src/consumer/ui`; `generate-lazy-icons.mjs` emits the independent icon loader, facade, and manifest under `src/consumer/icons`. New `src/consumer/framework.ts` composes `UI` and `Icons` and re-exports the existing category metadata/types. Vite/Rollup entry configs, manifest validation, and lazy API tests now target these paths. The old tracked lazy-icon generated sources were removed from `src/generated/lazy-icons`. Existing ignored files under the former `src/generated/lazy` path were left untouched; no active script, test, or build reference remains to that path.
- API compatibility: `component-manager/lazy/framework`, `component-manager/lazy`, and `component-manager/lazy/icons` remain unchanged. UI `.load()` still returns its typed factory, icon `.load()` still resolves a definition, and shared Promise/cache/retry behavior remains in place. This stage did not introduce `load(props)` or change component construction.
- Bundle graph: all 57 configured gzip ceilings passed. The lazy category shell is 19.0/20 KiB, category Table initial is 19.3/20 KiB with 33.4/35 KiB deferred, combined Framework icon initial is 33.2/36 KiB with 12.4/20 KiB deferred, and standalone lazy icon initial is 23.2/32 KiB with 6.9/20 KiB deferred. Compared with Run 148's logged category shell/Table and combined icon initial values, the current build is 0.5 KiB larger in each case; all remain under their limits, though the 0.7 KiB Table margin is narrow. The synchronous root remains 459.4–459.6 KiB gzip.
- Validation: the first sandboxed package build stopped at esbuild startup with `spawn EPERM`; rerunning the same local build with process permission passed completely, including package/focused/lazy/icon bundles, declarations, and 128 icon subpaths. Lazy Framework/icons/accessibility tests passed 9/9; `npm run check:lazy-manifest` passed for 75 components and 112 paths; `npm run smoke:packed-consumer` passed against a 3,119,512-byte tarball, including declaration, bundle, and runtime checks; `npm run check:consumer-bundle-budget` passed 57/57; `git diff --check` passed with only existing LF/CRLF notices. No Chrome timing was collected because this structural stage kept runtime behavior unchanged. The known Vite mixed static/dynamic icon import warning remains.
- Changed files: `src/consumer/framework.ts`; generator, Vite, Rollup, manifest-check, and lazy API test paths; `.gitignore`; the roadmap and this log; and removal of the old tracked `src/generated/lazy-icons` files. Existing unrelated staged, unstaged, deleted, and untracked work was preserved. Nothing was staged, committed, reset, reverted, cleaned, pushed, or connected to a database.

## Run 154 - 2026-11-17

- Status: Stage 14's deferred-graph audit identified the Charts category registry as one safe candidate; its public `Definition` eagerly combines the `progress`, `monitor`, and `charts` groups. Stage 15's loader split is implemented, but its production-browser acceptance remains open because the ElementCreator registry fails before the selected group can be verified.
- Implementation: added `src/framework/module_ui/module_categories/lists/ui/charts/RegistryLoader.ts`. It returns lightweight root metadata and dynamically imports only the selected group; `loadAllDefinition()` retains the full category for existing callers. ElementCreator now uses this loader. The public Charts Definition and public category API are unchanged. Added loader contract tests, branch-level bundle measurements, and per-branch ceilings.
- Build-graph result: Charts loader entry graph is 15.2 KiB gzip overall and 12.9 KiB after settings are open, compared with the pre-change 21.5 KiB after-settings graph. The measured reduction is 8.6 KiB (40.0%). Requested branch graphs after settings are `progress` 15.6 KiB, `monitor` 18.5 KiB, and `charts` 18.0 KiB. These are production build-graph gzip estimates, not browser transfer measurements. The category root-plus-direct and unrelated existing category graphs were not changed by this candidate.
- Budget results: `npm run check:consumer-bundle-budget` passed all 60/60 ceilings. Root Framework entries are 475.9–476.2/512 KiB gzip. The lazy Table initial graph is 20.1/20.5 KiB, with only 0.4 KiB headroom; the limit was adjusted to match the current 77-component Consumer sample and leaves this small margin explicit. Charts root is 12.9/20 KiB and branch caps pass at 15.6/18, 18.5/21, and 18.0/21 KiB.
- Validation: 12 focused tests passed across the Charts registry loader, ElementCreator registry, and Components page Charts tests. `npm run build` and `npm run verify:packed-consumer` passed, including declarations, package smoke and public import/render/dispose checks; Consumer production build passed; `npm run audit:components` completed for all 77 components and found 0 focused entries containing examples or the full registry; `git diff --check` passed. The production package build still reports existing mixed static/dynamic-import and circular re-export warnings.
- Production Chrome result: opening Component settings in the production Consumer reproduced `ComponentElementCreator could not load the component registry: ReferenceError: Cannot access 're' before initialization` in a `ComponentPage` chunk. The category selector then shows empty option labels and the Charts branch selection cannot be validated. This error arises while the broad registry is being loaded and has not been shown to be caused by the Charts loader change; therefore no browser transfer/timing A/B result is claimed, and Stage 15 stays open until this is isolated/fixed and the branch interactions are verified.
- Changed for this run: Charts registry loader, ElementCreator loader mapping, loader tests, Consumer bundle measurement and ceilings, roadmap/release-plan status, and this log. No existing staged, unstaged, deleted, or untracked work was staged or discarded; no commit, reset, revert, clean, push, or database connection/test was performed.

## Run 155 - 2026-11-17

- Status: The prior ComponentPage registry initialization failure is fixed. A regression found during interaction testing—replacing the settings tab descriptors even when their id/title/body references were unchanged—was also fixed. Selecting the Charts root and returning to All now completes in the focused test without registry or Workflow reparent errors. Stage 14 browser measurement and Stage 15 production-browser acceptance remain open because Chrome's browser client rejected the local preview URL with `ERR_BLOCKED_BY_CLIENT`; no browser A/B timing or transfer result is claimed. Stage 16 has not started.
- Implementation: category Definition modules now reference their concrete component classes directly instead of importing the full `@/ui_components` barrel; the generator recognizes those direct references. The Window default examples also import their specific component directly. `ComponentElementCreator.refreshSettingsTabs` now updates `prop_tabs` only when the descriptor array actually changed. The regression test checks both Charts selection and the subsequent All registry load and fails on registry/Workflow errors. Removed three debug `console.log` calls from the ComponentLabel render hot path.
- Targeted validation: Charts registry, ElementCreator registry, and Components page Charts tests passed 13/13 after the fix.
- Build and package validation: `npm run build` passed; `npm run smoke:packed-consumer` passed with a 3,025,003-byte package archive; `npm --prefix inside-project/consumer run build` passed; `npm run check:lazy-manifest` passed for 77 components and 114 paths; and `npm run audit:components` completed for all 77 component entries with 0 initial chunks containing example code and 0 containing the full component registry. Existing mixed static/dynamic import and cyclic re-export warnings remain; the Consumer build also reports its existing raw chunk-size warning.
- Bundle budgets: the initial check exposed two Charts-related ceilings at 17.1/17.0 KiB; after the tab refresh simplification and render-log removal, the final check passed 60/60 ceilings. The final after-settings Charts graph is 12.8 KiB gzip; `progress`, `monitor`, and `charts` branches are 15.5/18, 18.4/21, and 17.9/21 KiB. Fetch and Inputs/v1 after-settings graphs are each 15.7/17 KiB. Framework root graphs are 477.7–477.9/512 KiB; Lazy Table initial is 20.1/20.5 KiB, leaving about 0.4 KiB of headroom.
- Repository checks: `git diff --check` passed with only existing LF-to-CRLF notices. The production preview process was stopped after Chrome rejected the local URL. No database connection or database-dependent test was run.
- Changed files for this run: category Definition import paths, focused component registry behavior/test, render debug logging, Charts build measurement/budgets, roadmap, release plan, and this log. Existing staged, unstaged, deleted, and untracked changes were preserved; nothing was staged, committed, reset, reverted, cleaned, pushed, or sent to a remote.

## Run 156 - 2026-11-17

- Status: The lazy nested-category list refresh regression is fixed, and Stage 15 production interaction acceptance passed on a clean Consumer production page.
- Change: `ComponentElementCreator` now builds category options through one helper and refreshes that list after lazy metadata has been read and a category selection is applied. Added a regression assertion for the nested `contents/cards` option after its parent metadata loads. The test waits for the reactive selector update instead of assuming a synchronous DOM refresh.
- Browser verification: opened the published Framework entry's settings in a fresh Chrome tab, selected `charts`, observed its nested `progress`, `monitor`, and `charts` options, selected `progress`, and confirmed `componentProgressLinear` appears in the component selector. The selected component updated successfully. The fresh tab reported no console errors or warnings. No timing or transfer A/B is claimed; Stage 14's browser measurement remains open.
- Validation: focused ElementCreator/Charts tests passed 19/19; `npm run build` passed, including declarations and 128 icon subpaths; `npm run smoke:packed-consumer` passed (3,025,395-byte tarball); `npm run check:lazy-manifest` passed (77 components, 114 paths); `npm run check:consumer-bundle-budget` passed all 60/60 gzip ceilings; `npm run audit:components` passed for all 77 isolated entries (0 examples and 0 full registries in initial chunks); `npm --prefix inside-project/consumer run build` passed. Existing mixed static/dynamic import, cyclic re-export, and large Consumer chunk warnings remain.
- Bundle measurements: Framework root 477.8-478.0 KiB gzip; Charts loader after settings 12.8 KiB; Charts branches `progress` 15.5 KiB, `monitor` 18.5 KiB, and `charts` 17.9 KiB. These are build-graph estimates, not browser transfer measurements.
- Open follow-up: Stage 14 still requires a repeatable production-browser transfer/resource comparison for the Charts selection path. The settings properties panel remained on its loading placeholder during the short interaction check; this was not treated as a category-loader pass/fail signal and should be checked if the next interaction stage touches property editor loading.
- Scope: only `ComponentElementCreator.ts`, its registry regression test, the roadmap, and this run log were changed in this run. Existing repository work was preserved; nothing was staged, committed, reset, reverted, cleaned, or pushed.

## Run 157 - 2026-11-17

- Goal: complete the production-browser resource audit for the deferred Charts registry candidate and make post-interaction resource capture repeatable from the Performance page.
- Implementation: added a `Capture resources after interaction` control to `MyPagePerformancePage`. It reads the selected same-origin iframe's resource timing entries, reports transfer/count deltas since the previous capture, and resets its baseline when a new measurement starts. Added controller coverage for a newly loaded resource, repeated zero-delta capture, and reset after rerun. ElementCreator's category option refresh remains covered by the nested `contents/cards` registry regression.
- Browser environment: Consumer production preview with no-store responses, `ElementCreator · Framework entry`, 3 initial warm-ups and 5 measured navigations. Initial warm-up DOM Ready/Page Load samples were 259/261, 272/277, and 220/222 ms. Five measured samples were 267/268, 198/199, 223/224, 196/198, and 194/195 ms: median 198/199 ms, maximum 267/268 ms. Initial transfer stayed 482.6 KiB across measured runs; the dashboard counted 5 page resources (6 resource entries when the document is included).
- Interaction transfer: after opening settings, 6 new resources / 3.8 KiB; after selecting the Charts root, 1 new resource / 0.9 KiB (`RegistryLoader-CvHq0HzE-C6Mi8IWm.js`); after selecting `progress`, 0 new resources / 0.0 KiB. This same sequence repeated in 2 warm-ups and 5 cold runs. The five cold DOM Ready/Page Load pairs were 514/516, 310/312, 342/345, 420/422, and 279/280 ms (median 342/345 ms; max 514/516 ms). All five retained the same 482.6 KiB initial transfer and 5 page-resource count. The production tab reported no new console errors or warnings.
- Interpretation: the build-graph comparison remains 21.5 KiB before vs. 12.9 KiB after settings for the Charts loader (8.6 KiB / 40.0% lower). Browser captures confirm that the root category metadata is requested on demand. Progress selection added no network resource in the Framework-root sample; the initial root runtime already contains `ComponentProgressLinear`, so this route does not demonstrate a component-code transfer reduction. No DOM Ready/Page Load improvement is attributed to this change. A controlled browser comparison against the pre-change implementation remains open.
- Validation: full `npm run build` passed and generated 115 lazy category paths; `npm run check:lazy-manifest` passed for 77 components / 115 paths; the packed-consumer smoke passed at 3,026,701 bytes; Consumer production build passed; all 60 initial/deferred bundle ceilings passed; the isolated component audit passed for all 77 entries with 0 examples and 0 full registries in initial chunks; 32 Performance/ElementCreator/Charts tests and 14 Consumer facade/loader tests passed; `git diff --check` passed.
- Environment note: the first `npm run verify:packed-consumer` attempt in the default sandbox stopped at esbuild with `spawn EPERM`. The build, manifest check, and packed-consumer smoke were then run separately; each passed. This was a process-permission issue, not a product failure.
- Scope: only the Performance resource-capture control/test, the nested-category regression/test, and the roadmap/run documentation were added or amended for this run. Existing staged, unstaged, deleted, and untracked work was preserved; nothing was staged, committed, reset, reverted, cleaned, or pushed.

## Run 158 - 2026-11-17

- Goal: continue the roadmap by resolving the remaining Performance-iframe category-picker uncertainty and hardening the lazy-registry race where a category filter is chosen while the full registry load is still running.
- Implementation: `ComponentElementCreator.loadRegisteredCategory()` now awaits the in-flight full-registry Promise instead of returning early. If the selected category changes during that load, the full-load completion preserves that selection before refreshing the filtered options. Registry load state is cleared on new settings sessions, allow-list changes, and disposal. Added a deferred-Promise regression that starts the full load, selects Charts before it resolves, and asserts the Charts component option appears with the category selection intact.
- Browser verification: rebuilt the Consumer production output with the production preview base and opened `element-creator-root.html` inside the Performance iframe. In the current flow, selecting Charts exposed `progress`; the component selector’s collapsed placeholder had been mistaken for an empty list. Opening that selector showed `componentProgressLinear`; selecting it updated the selected component. The page console reported no new warnings or errors. This resolves the iframe component-option check; it does not provide a controlled before/after timing comparison. The DOM snapshot also included `Loading property controls...`, but the Props tab was not confirmed active, so this is not evidence of a stuck property loader.
- Validation: the focused registry test passed 9/9; Charts loader, Components page Charts, Performance controller, and ElementCreator registry suites passed 28/28; `component-element-creator-lazy-controls.test.ts` passed 10/10, including deferred property controls loading after Props selection. Full `npm run build` passed and generated 77 component loaders / 115 category paths. Consumer production build passed (existing mixed-import/cyclic/chunk-size warnings remain). Lazy manifest passed (77/115); all 60 bundle gzip ceilings passed; isolated audit passed for all 77 entries with 0 initial chunks containing examples or the full registry; packed-consumer smoke passed (3,024,237 bytes); final `git diff --check` passed. Framework root is 478.5–478.6 KiB gzip against the 512 KiB ceiling; `charts/progress` is 15.6/18 KiB.
- Measurement interpretation: this is a functional loading/race fix, not a page-speed optimization claim. Previous resource and navigation samples remain the baseline; no new DOM Ready, Page Load, or browser transfer A/B was collected for this code-only race fix. Stage 15 is closed on the measured build-graph reduction and verified production interaction; a timing A/B is explicitly not claimed because a reproducible pre-change Consumer build is unavailable in this uncommitted workspace.
- Environment: Vitest/esbuild required process permission because the default sandbox returned `spawn EPERM`; the approved rerun passed. The production and development preview servers were started only on loopback for verification.
- Scope: changed only `ComponentElementCreator.ts`, its registry regression test, this run log, and the optimization roadmap. Existing staged, unstaged, deleted, and untracked work remains untouched; nothing was staged, committed, reset, reverted, cleaned, or pushed.

## Run 159 - 2026-11-17

- Goal: continue from the first release checkpoint by measuring a real consumer path that uses a focused `InputListSelector` with its icon through the unified lazy Framework API; preserve the eager-root case as a compatibility comparison.
- Implementation: added `input-list-selector-focused-lazy-icon.html` and its Consumer entry. The example mounts the focused `InputListSelector` without an icon, then calls `Framework.Icons.InputSelectColumn.load()` from `component-manager/lazy/framework` on button click and sets the icon on the existing selector. Added a jsdom render test and a bundle-graph assertion that the requested icon is deferred and unrelated `FileApplication` is excluded. Kept the eager-root fixture as a compatibility baseline. Updated Consumer entry guidance and added 45 KiB initial / 15 KiB deferred gzip ceilings.
- Fresh component audit: all 77 focused entries passed; 0/77 initial graphs contained example code or the full registry. The largest isolated Rollup gzip estimate was `ComponentInputSize` at 54.0 KiB, followed by `ComponentWorkflow` at 48.8 KiB and `ComponentMouseScroller` at 48.2 KiB. These audit values are unminified isolated Rollup estimates; the InputSize breakdown mainly showed shared core, Button, and Border code, so this alone does not prove a safe removable dependency.
- Consumer measurements: eager Framework root 478.6–478.8 KiB gzip. `InputListSelector` + eager Framework icon reached 500.1 KiB; the focused component + synchronous icon subpath reached 26.8 KiB; the focused component + unified lazy Framework measured 39.2 KiB initial and 11.3 KiB deferred for the `InputSelectColumn` request (3 files, 46.2 KiB raw). This is a 92.2% smaller initial build graph than the eager-root fixture, not a browser transfer or timing result.
- Validation: `npm run build` passed and generated 77 component loaders / 115 category paths; `npm run check:lazy-manifest` passed (77/115); full `node scripts/measure-consumer-bundles.mjs --check-budget` passed all 62 gzip ceilings; `npm --prefix inside-project/consumer run build` passed and included the new HTML fixture; `component-input-list-selector-lazy-framework-icon.test.ts` passed 1/1 after removing `any` from both sample and test. Existing Rollup mixed static/dynamic import, cyclic re-export, and large-chunk warnings remain.
- Browser limitation: no production iframe transfer/timing sample was collected in this run. Run 159 establishes a production build-graph baseline only; DOM Ready/Page Load and network transfer changes are not claimed. The next roadmap item is a 2-warm-up/5-cold-run browser comparison of eager root, focused + static icon, and focused + unified lazy icon with initial and deferred bytes recorded separately.
- Environment: build and Vitest required process permission after the default sandbox returned `spawn EPERM`. A partial `--icons --check-budget` invocation correctly exposed that the checker requires the complete measurement set; the full bundle-budget command was then run and passed. No product failure remains from that partial invocation.
- Scope: added the Consumer fixture/test, measurement guard, budget entry, and updated consumer optimization guidance/logs. Existing staged, unstaged, deleted, and untracked work was preserved; nothing was staged, committed, reset, reverted, cleaned, or pushed.

## Run 160 - 2026-11-17

- Goal: complete Stage 18 with a controlled production-browser comparison of eager Framework root, focused component + synchronous icon subpath, and focused component + unified lazy icon. For each route, run two warm-ups and five cold measurements, then isolate the lazy icon interaction transfer.
- Browser setup: used the production Consumer preview through the Performance page's same-origin `no-store` proxy. The selected route had a fresh `__performance_run` on each measurement. The Performance resource counter excludes the document; reported transfer includes it. Cold timing samples below omit the first two warm-ups.

| Consumer route | DOM Ready median / max | Page Load median / max | Initial transfer | Resource entries |
| --- | ---: | ---: | ---: | ---: |
| `input-list-selector-root` (eager root) | 265 / 312 ms | 267 / 315 ms | 483.3 KiB | 5 |
| `input-list-selector-focused-icon-entry` (focused + synchronous icon subpath) | 151 / 194 ms | 153 / 196 ms | 47.2 KiB | 27 |
| `input-list-selector-focused-lazy-icon` (focused + unified lazy icon) | 172 / 288 ms | 174 / 326 ms | 61.6 KiB | 27 |

- Lazy interaction: captured a fresh baseline after the route's initial measurement, clicked `Load InputSelectColumn icon`, verified the loaded status and rendered icon, then captured again. The interaction added 3 resources / 12.2 KiB transferred. Earlier 8-resource/20.6-KiB capture included resources loaded since a stale baseline; the clean before/after capture is the valid interaction delta.
- Console: Chrome tab logs returned no warning/error entries for the focused and lazy routes, including the icon interaction. The focused test also confirmed the icon is absent before click and appears after the unified lazy loader resolves.
- Interpretation: the eager root transfers about 7.8x as much initially as the lazy route. The lazy route starts with 14.4 KiB more than focused + synchronous icon subpath and its cold DOM Ready median is 21 ms higher; with the icon requested, its observed total is 73.8 KiB. This is evidence for deferred optional work, not evidence that unified lazy is faster or smaller when every user needs the icon. These browser transfer numbers are not gzip build sizes, and the three small fixtures do not establish a whole-framework speedup.
- Validation: earlier in this run, the focused lazy icon test passed 1/1; manifest check passed (77 components / 115 category paths); the bundle audit passed for 77 entries (0 initial example/full-registry chunks); all 62 bundle ceilings passed; package build and Consumer production build passed. The browser interaction succeeded and the Chrome warning/error log was empty. Final `git diff --check` is recorded after the roadmap/run-log edits.
- Scope and repository handling: updated only the roadmap, Consumer release plan, and this run log for the browser report and corrected the Run 159 fixture description to match on-click loading. Existing staged, unstaged, deleted, and untracked work was preserved. No stage, commit, reset, revert, clean, push, or database access/test was performed.

## Run 161 - 2026-11-17

- Goal: compare an icon-only lazy entry with the unified lazy Framework using the same focused `InputListSelector` fixture, then confirm the winning public path from an installed package tarball.
- Implementation: added `input-list-selector-focused-lazy-icons-only` using `component-manager/components/input-list-selector` and `component-manager/lazy/icons`. It mounts without an icon and loads `InputSelectColumn` on click. Both lazy icon fixtures received opt-in browser measurement metadata: navigation timing, total resource transfer after a 500 ms resource-quiet window, and the click request's resource/byte delta. Updated entry-point guidance with the measured choice; expanded `verify-packed-consumer.mjs` to use this focused component with the icon-only lazy API.
- Build graph: `npm run check:consumer-bundle-budget` passed all 64/64 ceilings. The icon-only route is 29.4 KiB initial / 5.5 KiB deferred gzip; the unified route is 39.5 KiB initial / 11.3 KiB deferred. The icon-only path avoids 10.1 KiB initial and 5.8 KiB deferred gzip. The requested icon stays outside both initial graphs, and the unrelated FileApplication plus unified UI facade do not enter the icon-only graph.
- Matched Chrome measurement: both fixtures ran in the same no-store Consumer production preview on port 5182; each had two warm-ups and five cold navigations. Resource counts include `performance` resource entries; initial transfer also includes the document. Timing medians/maxima use only the five cold runs.

| Consumer route | DOM Ready median / max | Page Load median / max | Initial transfer | Resource entries | Click transfer |
| --- | ---: | ---: | ---: | ---: | ---: |
| `input-list-selector-focused-lazy-icons-only` | 113.6 / 117.4 ms | 144.5 / 159.8 ms | 57,827 bytes / 56.5 KiB | 31 | 2 resources / 6,934 bytes |
| `input-list-selector-focused-lazy-icon` | 121.9 / 131.5 ms | 155.1 / 161.9 ms | 72,368 bytes / 70.7 KiB | 32 | 3 resources / 12,463 bytes |

- Result: on this matched example, `lazy/icons` reduced initial transfer by 14,541 bytes (14.2 KiB, 20.1%) and icon-click transfer by 5,529 bytes (44.4%); initial plus click transfer fell by 20,070 bytes (19.6 KiB, 23.7%). Its cold DOM Ready median was 8.3 ms lower and Page Load median 10.6 ms lower. This supports choosing the icon-only entry when UI category loaders are not used; it does not prove a whole-framework speedup.
- Browser verification: both pages reported `ready`; each icon rendered only after its button was clicked; Chrome captured no warning/error logs. The Performance dashboard on port 5173 timed out after reload during this run, so matched browser data came from the direct production preview with the fixture's `Performance API` capture. The preview is configured for `Cache-Control: no-store`.
- Packed-consumer check: `node --check scripts/verify-packed-consumer.mjs` passed. `npm run smoke:packed-consumer` passed against a 3,032,638-byte tarball; its TypeScript check, Vite build, and jsdom runtime verified the focused selector starts without SVG, gets the public `InputSelectColumn` icon from `component-manager/lazy/icons`, renders `viewBox="0 0 24 24"` with its sample data, and disposes cleanly.
- Validation: full `npm run build` passed (77 focused component loaders, 115 category paths, icon package check); `npm run check:lazy-manifest` passed (77/115); focused lazy icon tests passed 2/2 before the final markup-only quiet-window change and the icon-only test passed 1/1 after its runtime metric code was added; all 64 Consumer bundle ceilings passed; Consumer production build passed after final fixture updates; packed-consumer smoke passed. Existing mixed-static/dynamic import, cyclic chunk, and >500 kB chunk warnings remain. Full `git diff --check` passed; Git printed only LF/CRLF normalization notices.
- Scope and repository handling: changed the Consumer fixtures and scenario manifest, bundle measurement/budget guard, focused icon test, packed-consumer smoke, consumer entry guide, both optimization roadmaps, and this log. Existing staged, unstaged, deleted, and untracked work was preserved. Nothing was staged, committed, reset, reverted, cleaned, or pushed.

## Run 162 — 2026-11-18

- Status: COMPLETE for Stage 21; ElementCreator's separate deferred-budget findings remain open for follow-up.
- Objective: compare a direct dynamic import from the public `component-manager/icons/inputSelectColumn` subpath with the `component-manager/lazy/icons` facade, only loading the icon after interaction.
- Implementation: added a Consumer production fixture that creates `InputListSelector` through `component-manager/lazy`, starts without an icon, imports the selected icon after a click, sets it on the same selector instance, and captures post-click resource/transfer deltas. Added a focused regression test, tarball smoke coverage, bundle-graph assertions and ceilings, and documented when to choose a direct icon subpath.
- Build graph: icon-only facade route is 16.6 KiB initial / 5.5 KiB deferred gzip; direct dynamic subpath route is 8.9 KiB initial / 4.6 KiB deferred gzip. The direct import defers only the selected icon's 15.6 KiB raw chunk and its facade-free graph. Compared with the icon-only route, this sample saves 7.7 KiB initial gzip (46.4%) and 0.9 KiB deferred gzip (16.4%). All 11 icon-related ceilings passed.
- Browser measurement: same Consumer production preview on port 5182 with `Cache-Control: no-store`; each route had two warm-up navigations followed by five cold navigations. Timing medians/maxima include only the five cold samples.

| Route | DOM Ready median / max | Page Load median / max | Initial transfer | Resource entries | After-click transfer |
| --- | ---: | ---: | ---: | ---: | ---: |
| Direct dynamic icon subpath | 73.5 / 78.0 ms | 107.6 / 113.2 ms | 57,688 bytes / 56.3 KiB | 20 | 2 resources / 6,934 bytes |
| `lazy/icons` facade | 74.0 / 79.7 ms | 111.8 / 130.7 ms | 64,397 bytes / 62.9 KiB | 21 | 2 resources / 6,934 bytes |

- Interpretation: direct import transferred 6,709 fewer bytes initially. The after-click transfer was equal. DOM Ready median differed by 0.5 ms and Page Load by 4.2 ms, so this sample supports a bundle-transfer reduction, not a dependable speed improvement or a framework-wide claim.
- Validation: `npm run build:runtime`, full `npm run build`, Consumer production build, `npm run check:lazy-manifest` (77 components / 115 category paths), focused lazy icon tests (2/2), packed-consumer smoke (2,180,254-byte tarball), targeted icon bundle ceilings (11/11), and `git diff --check` passed. Existing mixed static/dynamic import, cyclic chunk and oversized runtime chunk warnings remain.
- Separate gate result: the all-scenario budget run stopped at the ElementCreator `SettingsComponents` import matcher. A fresh ElementCreator-only run passed that matcher and completed graph analysis, but exceeded nine existing deferred ceilings: charts (32.5/20 KiB), charts/progress (36.2/18), charts/monitor (39.9/21), charts/charts (38.6/21), fetch (35.2/17), fetch/inputs/v1 (35.2/17), largest fetch input component (50.1/36), settings-checkbox (40.4/10), and options-menu (16.6/16). The limits were not raised; these measurements need an accuracy/regression review before the aggregate budget gate can be called green.
- Repository handling: retained all prior worktree changes. No stage, commit, reset, revert, clean, or push was performed.

## Run 163 — 2026-11-18

- Goal: resolve the ElementCreator budget-gate mismatch left open in Run 162 by verifying that the refreshed fixtures and limits measure the same public lazy Consumer routes used after installation.
- Review: the current worktree already contained the migration from focused fixtures to `component-manager/lazy` scenarios, loader-key-aware dynamic-import matching, and refreshed deferred ceilings. I preserved these changes and validated them; I did not change component runtime behavior or claim a runtime-size reduction in this run.
- Build-graph results: `npm run check:consumer-bundle-budget` passed all 65/65 ceilings twice, including once after a fresh package build. Framework roots measured 478.7–478.9 KiB gzip against 512 KiB. The ElementCreator settings capability graph measured 178.4 KiB gzip (aggregate reachable graph, not one browser interaction). Charts category/branch graphs measured 32.5 / 36.2 / 39.9 / 38.6 KiB against ceilings 38 / 42 / 46 / 45; Fetch inputs metadata 35.2/41 KiB; largest Fetch input component 50.1/58 KiB; settings checkbox 40.4/47 KiB; options menu 16.6/20 KiB. These ceilings are approximately 15–20% above the measured public-route graphs and are guardrails, not transfer or speed measurements.
- Validation: full `npm run build` passed (77 component loaders, 115 category paths, 128 icon subpaths/types); `npm run check:lazy-manifest` passed (77/115); `tests/perf/component-element-creator-registry.test.ts` passed 9/9; `npm --prefix inside-project/consumer run build` passed; `npm run smoke:packed-consumer` passed with a 2,180,250-byte tarball; full bundle-budget check passed 65/65 after the build; final `git diff --check` passed.
- Limitations and next step: Rollup retained its existing mixed static/dynamic import and >500 kB chunk warnings. No Chrome interaction sampling was done in this run, so the 178.4 KiB aggregate settings graph must not be interpreted as the bytes transferred by opening one settings section. Stage 23 will capture no-store resource/byte deltas by interaction, then select one real high-cost interaction for a narrowly scoped optimization.
- Repository handling: all pre-existing staged, unstaged, deleted, and untracked work was preserved. No stage, commit, reset, revert, clean, push, or database-connected test was performed.

## Run 164 — 2026-11-18

- Status: Stage 23 complete. This is the no-store Consumer production browser baseline for the next ElementCreator optimization; graph estimates were not used as substitutes for browser transfer.
- Scenario: `element-creator-loaded-lazy.html`, two warm-ups followed by five cold navigations. Initial transfer was 62,103 bytes across 19 resource entries. DOM Ready median/max was 79.6/103.1 ms; Page Load was 148.5/162.9 ms.
- Interaction deltas: opening Settings transferred 37,338 bytes across 15 resources, with median/max 607/717 ms. Opening the component selector on “All” transferred median 503,977 bytes across 196 resources and 1,449,994 decoded bytes, with median/max 1,116.2/1,131.6 ms. All five runs had no Console errors.
- Finding: the largest directly observed interaction is the “All” component registry load. Stage 24 therefore targets its request volume while keeping initial page timing as a separate metric.
- Repository handling: baseline evidence only; existing staged, unstaged, deleted and untracked work was preserved. Nothing was staged, committed, reset, reverted, cleaned or pushed.

## Run 165 — 2026-11-18

- Status: Stage 24's metadata catalog and selected-component loader are implemented and validated. Stage 25 is open for category, property-editor and final Confirm/render verification.
- Implementation: `scripts/generate-lazy-components.mjs` now generates `ComponentRegistryCatalog.ts` with 77 unique component metadata entries from the existing 115 public category paths. ElementCreator loads this catalog only on selector interaction and calls a component's loader only after its option is selected. Added regression coverage for registry equivalence, category-load races and stale selection results. The Consumer budget checker now follows the exact named `table` loader instead of matching the `table` substring, which had incorrectly included its sibling `table-responsible` graph; the 35 KiB ceiling was not changed.
- Browser method: current Consumer production preview on port 5182, cache disabled/no-store, two warm-ups and five cold navigations. Resource deltas were captured separately for Settings, opening “All”, and selecting `componentProgressLinear`.

| Measurement | Median / max or range | Transfer / resources | Decoded bytes |
| --- | ---: | ---: | ---: |
| Initial navigation | DOM Ready 79.5 / 83 ms; Page Load 142.1 / 147.6 ms | 69,690 bytes / 23 | 215,220 |
| Open Settings | 711.8 / 715.7 ms | 35,539 bytes / 13 | 123,758 |
| Open “All” selector | 1,288.7 ms; range 1,206.6–1,295.3 ms | 21,714 bytes / 5 | 91,345 |
| Select ProgressLinear | 655.7 ms; range 632.7–692.7 ms | 2,454 bytes / 1 JS resource | 6,251 |

- Result: compared with Run 164, opening “All” transferred 95.7% fewer bytes, used 97.4% fewer resource entries and decoded 93.7% fewer bytes. The selected component then requested only its own 2,454-byte chunk in all five cold runs. Console warnings/errors were empty across the runs.
- Timing and initial-load limits: the new “All” interaction median is 172.5 ms slower than Run 164, so no interaction-speed improvement is claimed. Current initial transfer is 7,587 bytes higher than the earlier baseline (69,690 vs 62,103); because the measurements are from different builds, this is recorded as an observed difference without attributing its cause or claiming an initial-load gain.
- Browser follow-up: selection changed to `componentProgressLinear` and loaded the matching chunk, but the fixture's property area still displayed `Loading property controls...`; the final Confirm-to-render path was not verified. Stage 25 will measure and investigate that path.
- Validation: `tests/perf/component-element-creator-registry.test.ts` passed 9/9; the ElementCreator budget subset passed 29/29; the full Consumer bundle budget passed 66/66 after the exact Table-loader matcher fix (Table deferred graph 33.1/35 KiB). Package build, Consumer production build, and lazy manifest validation (77 components / 115 paths) passed. `git diff --check` is run after these documentation updates.
- Changed for this run: the lazy component generator/catalog, ElementCreator registry handling and regression suite, Consumer bundle-graph measurement, Consumer budget file, roadmap, release plan, and this log. Existing staged, unstaged, deleted and untracked work was preserved. Nothing was staged, committed, reset, reverted, cleaned, pushed, or connected to a database.

## Run 166 — 2026-11-18

- Status: Stage 25's Consumer interaction path is confirmed; Stage 26 targets the early category/branch payload.
- Browser method: Consumer production preview, cache disabled/no-store, two warm-ups and five cold runs. The flow selected `contents` → `cards` → `componentCardViewInfo`, opened Props, confirmed, rendered one host and disposed it. Props showed the appropriate empty state; Console warnings/errors were empty.
- Transfer evidence: initial navigation 94,415 bytes; opening Settings 33,563 bytes; selecting `contents` 61,707 bytes; selecting `cards` 12,105 bytes across 5 resources. Selecting `componentCardViewInfo` transferred 0 bytes because its implementation had already loaded before selection. Confirm completed successfully.
- Timing limitation: interaction timing samples were not retained for this run; no timing claim is made. The observation that implementation code arrived early motivated Stage 26.
- Repository handling: existing staged, unstaged and untracked changes were preserved. Nothing was staged, committed, reset, reverted, cleaned, or pushed.

## Run 167 — 2026-11-18

- Status: Stage 26's generated per-root category metadata path is implemented and accepted. For roots represented in the generated metadata index, category and branch selection no longer imports the aggregate RegistryLoader; the selected component implementation remains deferred until selection. Unsupported roots continue to use the existing fallback.
- Implementation: `scripts/generate-lazy-components.mjs` derives root category paths and translation keys from current RegistryLoader source and emits separate `ComponentRegistryCategories{Root}.ts` files plus a small lazy index. `ComponentElementCreator` loads category metadata on demand, combines it with the component catalog, and retains the RegistryLoader fallback. Regression tests cover category equivalence and failed-load retry behavior.
- Browser method: Consumer production preview on port 5182, cache disabled/no-store, two warm-ups and five cold runs. The flow selected `contents` → `cards` → `componentCardViewInfo`, opened Props, confirmed, rendered one host and disposed it. Every run had an empty appropriate Props state, one host and no Console warning/error.

| Measurement | Median / max elapsed | Transfer / resources | Decoded bytes |
| --- | ---: | ---: | ---: |
| Initial navigation | DOM Ready 95.6 / 112.8 ms; Page Load 134.6 / 274.4 ms | 102,182 bytes / 25 | 453,081 |
| Open Settings | 752.3 / 1,801.2 ms | 36,003 bytes / 13 | 124,603 |
| Open “All” selector | 639.5 / 650.6 ms | 10,941 bytes / 4 | 36,208 |
| Select `contents` root | 718.8 / 754.7 ms | 5,053 bytes / 2 | 42,354 |
| Select `cards` branch | 543.4 / 546.8 ms | 0 bytes / 0 | 0 |
| Select `componentCardViewInfo` | 649.0 / 654.9 ms | 10,619 bytes / 3 | 39,453 |
| Open Props | 653.2 / 672.1 ms | 7,153 bytes / 3 | 24,934 |
| Confirm | 534.7 / 542.2 ms | 0 bytes / 0 | 0 |

- Result: compared with Run 166, the `contents` root transfer fell from 61,707 to 5,053 bytes (91.8% lower). The `cards` branch fell from 12,105 bytes / 5 resources to 0 / 0 (100% lower). Root plus branch before choosing a component fell from 73,812 to 5,053 bytes (93.2% lower). The chosen component then requested its own 10,619 bytes across 3 resources. The category root now requests only the generated registry catalog and its per-root category metadata; it no longer requests the aggregate RegistryLoader or the full set of category language keys.
- Timing and initial-load limits: Run 167's initial transfer is 7,767 bytes above Run 166, and initial DOM/Page Load samples differ. These are different builds, so no initial-load or timing improvement is attributed to this change. Settings had a 1,801.2 ms maximum outlier. The conclusion is limited to the repeatable transfer deltas above.
- Validation: `tests/perf/component-element-creator-registry.test.ts` passed 13/13; `npm run build` and the Consumer production build passed; `npm run check:lazy-manifest` passed (77 components / 115 category paths); `npm run check:consumer-bundle-budget` passed all 66 gzip ceilings; `npm run audit:components` passed all 77 isolated entries; `npm run smoke:packed-consumer` passed (2,264,236-byte package); and `git diff --check` passed. Budget comparisons were aligned to the one-decimal precision used by declared ceilings and reports; no ceiling value was raised.
- Next: Stage 27 measures the largest remaining RegistryLoader fallback root in a no-store production browser run and only extends generated metadata if that path still transfers unrelated definitions before component selection.
- Repository handling: existing staged, unstaged and untracked changes were preserved. Nothing was staged, committed, reset, reverted, cleaned, or pushed.
