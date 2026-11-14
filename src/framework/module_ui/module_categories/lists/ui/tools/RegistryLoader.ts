import type {TCategoryComponentDefinition} from "@/ui_categories";
import {Keys} from "../../../languages";

type DefinitionModule = {Definition: TCategoryComponentDefinition};

const ROOT_DEFINITION: TCategoryComponentDefinition = {
    id: "tools",
    name: Keys.category.components.tools.name,
    description: Keys.category.components.tools.description,
    components: [],
    children: [
        {
            id: "code",
            name: Keys.category.components.tools.code.name,
            description: Keys.category.components.tools.code.description,
            components: [],
        },
        {
            id: "dataType",
            name: Keys.category.components.tools.dataType.name,
            description: Keys.category.components.tools.dataType.description,
            components: [],
        },
        {
            id: "draggable",
            name: Keys.category.components.tools.draggable.name,
            description: Keys.category.components.tools.draggable.description,
            components: [],
        },
        {
            id: "effects",
            name: Keys.category.components.tools.effects.name,
            description: Keys.category.components.tools.effects.description,
            components: [],
        },
    ],
};

const GROUP_LOADERS: Record<string, () => Promise<DefinitionModule>> = {
    code: () => import("./code/Definition"),
    dataType: () => import("./dataType/Definition"),
    draggable: () => import("./draggable/Definition"),
    effects: () => import("./effects/Definition"),
};

const getRootWith = (children: TCategoryComponentDefinition[]): TCategoryComponentDefinition => ({
    ...ROOT_DEFINITION,
    children,
});

export const Definition = ROOT_DEFINITION;

/**
 * Loads only the requested tools branch for ComponentElementCreator.
 * The public category exports continue to use ./Definition unchanged.
 */
export async function loadDefinition(categoryKey = "tools"): Promise<TCategoryComponentDefinition> {
    const branch = categoryKey.split("/").slice(1).filter(Boolean).join("/");
    if (branch) {
        const loadGroup = GROUP_LOADERS[branch];
        if (!loadGroup) throw new Error(`Unknown tools category: ${categoryKey}`);
        const {Definition: groupDefinition} = await loadGroup();
        return getRootWith([groupDefinition]);
    }

    return ROOT_DEFINITION;
}

export async function loadAllDefinition(): Promise<TCategoryComponentDefinition> {
    const groups = await Promise.all(Object.values(GROUP_LOADERS).map(async (load) => (await load()).Definition));
    return getRootWith(groups);
}
