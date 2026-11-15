# Lazy Framework API

The root package entry remains synchronous for existing applications. New consumer applications can import the lazy facade and load only a requested component factory:

```ts
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const TableFactory = await Framework.UI.Category.UI.Contents.Table.load();
const table = TableFactory({prop_data: []});
document.querySelector("#app")!.append(table.getElement());
```

Each category component leaf has a `load()` method and lightweight `info` metadata. The factory returned from `load()` keeps the current constructor/config contract and exposes its `.info` definition. Calling `.load()` does not instantiate a component. You can inspect the path without downloading the component module:

```ts
const tableCategory = Framework.UI.Category.UI.Contents.Table;
console.log(tableCategory.info.categoryPath);
```

Repeated or concurrent loads of the same slug share the same promise. A rejected load is evicted from the in-memory cache so a later call can retry. The existing `loadComponent("table")` API remains available and uses the same cache. Unknown slugs reject with a clear error when called from JavaScript.

The generated category tree follows the current exports under `Framework.UI.Category.UI`. Aliases and multiple category locations are preserved; use `info.categoryPath` to see the path associated with the leaf you selected. The legacy `loadComponent(slug)` API remains available from `component-manager/lazy`; it stays in a separate, smaller entry so slug-only consumers do not download the full category tree. `component-manager/lazy/manifest.json` is the machine-readable discovery catalog, and `component-manager/lazy/manifest.schema.json` validates its format. Import these JSON files only when an application needs discovery metadata; they are not part of either lazy JavaScript entry.

The package stylesheet is a separate side effect and should be imported once by the consumer. The lazy entry does not import the synchronous `Framework` root or the eager category barrels. The existing root entry and focused component subpaths continue to work.

## TypeScript

The lazy subpath publishes declarations for the category tree and the factory returned by each `.load()`. Use the project’s normal TypeScript module resolution (`bundler`, `node16`, or `nodenext`) and preserve the promise boundary:

```ts
const TableFactory = await Framework.UI.Category.UI.Contents.Table.load();
const table = TableFactory({prop_data: []});
```

Do not annotate the factory as `any`; the loader infers the props, methods, and instance type from that component’s declarations.

## Migration

Keep existing `import {Framework} from "component-manager"` code unchanged when synchronous startup is required. For a component that can load on demand, switch that call site to the lazy entry and await its category leaf before constructing the instance. Importing the root entry before the lazy entry reintroduces the eager graph and removes the initial-load benefit.
