# V2-00 baseline harness

Build and preview independently from package/application output:

```powershell
node scripts/capture-render-baseline-v2.mjs <unique-run-name>
npx vite build --config scripts/render-baseline-v2.config.ts
npx vite preview --config scripts/render-baseline-v2.config.ts
```

Open `http://127.0.0.1:4195` in a foreground browser tab. Run one scenario at a time, after builds/tests finish. Reload between scenario groups and save each page's results before reloading.

```javascript
// Defaults: five warmups, thirty measured samples.
await renderBaselineV2.table(100, null, "mount", 30)
// rows: 100 or 1000; pageSize: null or 25
// operation: mount, select, update, insert, delete
await renderBaselineV2.table(1000, 25, "update", 30)
await renderBaselineV2.input("price", 30)
await renderBaselineV2.input("form", 30)
await renderBaselineV2.selector(100, 30) // repeat independently for 1000/10000
await renderBaselineV2.interaction("menu", 30)
await renderBaselineV2.interaction("drag", 30)
await renderBaselineV2.interaction("pan", 30)
await renderBaselineV2.interaction("zoom", 30)

// Separate instrumentation runs, without warmups; never mix their time with timing runs.
await renderBaselineV2.table(1000, null, "update", 1, true)
renderBaselineV2.download()
```

`results` holds raw samples and environment details. A busy guard prevents overlapping scenarios in the same page; do not run another page's benchmark concurrently. The synchronous timer includes event dispatch or component construction/attachment. Data for table replacements is prepared outside the timer. Each table sample restores the original data outside the measured action. This restoration can still cause GC later; record that limitation. Initial table mounting and restores are excluded from mutation counters for update/insert/delete/select.

The second timer includes readiness plus two animation frames. It is a presentation proxy, not paint/INP. Zoom deliberately waits 300ms before those frames, so that number is a fixed observation window, not measured animation completion. Synthetic input types six characters in one synchronous burst. Synthetic drag dispatches down/move/up in one task, crossing five rows; it does not reproduce human pacing, trusted pointer capture or scrolling during drag. Menu readiness waits for the portalled popup to become visible. The selector checks option component count plus the select-all checkbox; it has no search field. Selector module imports in this combined harness are not a consumer cold-load benchmark. `firstIteration` is recorded separately and excluded from timing summaries when warmups are enabled.

Instrumentation uses MutationObserver on the body, including portal content, from action start through readiness/two frames. Counts are added/removed roots in mutation records, not total descendants or distinct nodes. `renderedCells` counts calls to renderCell for the final instrumented sample, not execution of all runtime computed functions. Timing runs have neither mutation observation nor an incrementing renderCell counter. Performance marks are emitted in both modes to delimit actions in traces.

Run renderer traces separately with identical scenario/sample counts; retain only complete captures. Save trace metadata and summaries alongside result JSON. Snapshot files live in `.tmp/render-baseline-v2-runs/<run-name>` with a SHA-256 manifest, workspace diff and status. The snapshot includes current source, browser harnesses, scripts, package/lock and root configs; restore into an isolated directory and install with `npm ci`. Unrelated untracked files are inventoried, not copied. Build output, dependencies and snapshots are intentionally separate.
