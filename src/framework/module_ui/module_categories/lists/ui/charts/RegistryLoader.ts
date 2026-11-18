import type {TCategoryComponentDefinition} from "@/ui_categories";
import {Keys} from "../../../languages";

type DefinitionModule = {Definition: TCategoryComponentDefinition};

const ROOT_DEFINITION: TCategoryComponentDefinition = {
    id: "charts",
    name: Keys.category.components.charts.name,
    description: Keys.category.components.charts.description,
    components: [],
    children: [
        {
            id: "progress",
            name: Keys.category.components.charts.progress.name,
            description: Keys.category.components.charts.progress.description,
            components: [],
        },
        {
            id: "monitor",
            name: Keys.category.components.charts.monitor.name,
            description: Keys.category.components.charts.monitor.description,
            components: [],
        },
        {
            id: "charts",
            name: Keys.category.components.charts.chartsCategory.name,
            description: Keys.category.components.charts.chartsCategory.description,
            components: [],
        },
    ],
};

const GROUP_LOADERS: Record<string, () => Promise<DefinitionModule>> = {
    progress: () => import("./progress/Definition"),
    monitor: () => import("./monitor/Definition"),
    charts: () => import("./charts/Definition"),
};

const getRootWith = (children: TCategoryComponentDefinition[]): TCategoryComponentDefinition => ({
    ...ROOT_DEFINITION,
    children,
});

export const Definition = ROOT_DEFINITION;

/**
 * Loads only the requested charts branch for ComponentElementCreator.
 * The public category export continues to use ./Definition unchanged.
 */
export async function loadDefinition(categoryKey = "charts"): Promise<TCategoryComponentDefinition> {
    const branch = categoryKey.split("/").slice(1).filter(Boolean).join("/");
    if (!branch) return ROOT_DEFINITION;

    const loadGroup = GROUP_LOADERS[branch];
    if (!loadGroup) throw new Error(`Unknown charts category: ${categoryKey}`);
    const {Definition: groupDefinition} = await loadGroup();
    return getRootWith([groupDefinition]);
}

export async function loadAllDefinition(): Promise<TCategoryComponentDefinition> {
    const groups = await Promise.all(Object.values(GROUP_LOADERS).map(async (load) => (await load()).Definition));
    return getRootWith(groups);
}
