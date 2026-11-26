/** Generated lazy category metadata loaders for ComponentElementCreator. */
import type {ComponentRegistryCategoryEntry} from "./ComponentRegistryMetadata";

const categoryLoaders: Record<string, () => Promise<readonly ComponentRegistryCategoryEntry[]>> = {
    "charts": () => import("./ComponentRegistryCategoriesCharts").then(({CATEGORY_METADATA}) => CATEGORY_METADATA),
    "contents": () => import("./ComponentRegistryCategoriesContents").then(({CATEGORY_METADATA}) => CATEGORY_METADATA),
    "fetch": () => import("./ComponentRegistryCategoriesFetch").then(({CATEGORY_METADATA}) => CATEGORY_METADATA),
    "tools": () => import("./ComponentRegistryCategoriesTools").then(({CATEGORY_METADATA}) => CATEGORY_METADATA),
};

export function loadComponentRegistryCategories(rootKey: string): Promise<readonly ComponentRegistryCategoryEntry[] | null> {
    const loader = categoryLoaders[rootKey];
    return loader ? loader() : Promise.resolve(null);
}
