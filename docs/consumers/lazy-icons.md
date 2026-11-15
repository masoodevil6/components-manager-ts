# Lazy Icons API

The existing icon subpaths, such as `component-manager/icons/fileApplication`, remain available for direct imports. For on-demand use through the framework-shaped API, import the separate `component-manager/lazy/icons` entry:

```ts
import {Framework} from "component-manager/lazy/icons";
import {Button} from "component-manager/button";
import "component-manager/styles.css";

const fileApplication = await Framework.Icons.Src.FileApplication.load();
const button = Button({prop_btnIcon: fileApplication});
```

The entry has no dependency on the synchronous Framework root. Importing it creates only the typed lookup tree and its small metadata. The selected icon definition is requested after `.load()`; aliases for the same icon share one in-memory promise. If a request fails, the promise is removed from the cache and the next `.load()` can retry.

Every leaf has lightweight `info` metadata with its stable key, icon subpath slug, public export path and category path:

```ts
const icon = Framework.Icons.Src.FileApplication;
console.log(icon.info.exportPath, icon.info.categoryPath);
const definition = await icon.load();
```

The returned `LazyIconDefinition` has the title, description, view-box dimensions and render function expected by component icon props. It also includes an `ariaLabel` fallback derived from the stable icon name (for example, `File Application`). The icon's translated title takes precedence; the fallback is used only when a separately built package entry cannot resolve that translation key. Its render context is intentionally broad so the type remains assignable across separately bundled component entries, whose declaration builds currently contain nominally distinct copies of private reactive classes. Direct icon subpaths retain their existing declarations.

Multiple programming-language icons share one source file but remain separate leaves, for example `Framework.Icons.Src.ProgrammingLanguage.TypeScript.load()`. Existing exported aliases such as `MarkupHtml` resolve to the same cached definition. `Framework.Icons.BySlug` exposes each public icon subpath directly; the multi-export `programmingLanguage` subpath is represented by named leaves below that key.

The package ships `component-manager/icons/manifest.json` and `component-manager/icons/manifest.schema.json` for discovery tooling. The manifest is generated from the same icon entries as the direct subpaths and lazy API. Its `version` describes the manifest format; `apiVersion` describes the loader contract.

The synchronous root Framework API remains compatible. Importing that root still loads its existing graph, so the lazy icon entry provides its own initial-load benefit only when the consumer also avoids the root entry.
