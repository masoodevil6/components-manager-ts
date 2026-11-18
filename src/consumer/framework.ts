import {Framework as UIFramework} from "./ui/framework";
import {Framework as IconFramework} from "./icons/framework";

/** Consumer-facing lazy facade combining the independently generated UI and icon APIs. */
export type LazyFramework = Readonly<{
    UI: typeof UIFramework.UI;
    Icons: typeof IconFramework.Icons;
}>;

export const Framework: LazyFramework = Object.freeze({
    UI: UIFramework.UI,
    Icons: IconFramework.Icons,
});

export {lazyCategoryPaths, lazyComponentManifest} from "./ui/framework";
export type {LazyComponentInfo, LazyCategoryComponent} from "./ui/framework";
