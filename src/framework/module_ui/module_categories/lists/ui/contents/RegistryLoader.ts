import type {TCategoryComponentDefinition} from "@/ui_categories";
import {Keys} from "../../../languages";
import {Keys as SelectionCardKeys} from "../../../languages/keys/components/selectionCard";

type DefinitionModule = {Definition: TCategoryComponentDefinition};
type DirectComponentModule = Record<string, any>;

const ROOT_DEFINITION: TCategoryComponentDefinition = {
    id: "contents",
    name: Keys.category.components.contents.name,
    description: Keys.category.components.contents.description,
    components: [],
    children: [
        {
            id: "cards",
            name: Keys.category.components.contents.cards.name,
            description: Keys.category.components.contents.cards.description,
            components: [],
        },
        {
            id: "selectionCards",
            name: SelectionCardKeys.categoryName,
            description: SelectionCardKeys.categoryDescription,
            components: [],
        },
        {
            id: "collapse",
            name: Keys.category.components.contents.collapse.name,
            description: Keys.category.components.contents.collapse.description,
            components: [],
        },
        {
            id: "windows",
            name: Keys.category.components.contents.windows.name,
            description: Keys.category.components.contents.windows.description,
            components: [],
        },
        {
            id: "table",
            name: Keys.category.components.contents.table.name,
            description: Keys.category.components.contents.table.description,
            components: [],
        },
        {
            id: "messages",
            name: Keys.category.components.contents.messages.name,
            description: Keys.category.components.contents.messages.description,
            components: [],
        },
        {
            id: "breadcrumb",
            name: Keys.category.components.contents.breadcrumb.name,
            description: Keys.category.components.contents.breadcrumb.description,
            components: [],
        },
        {
            id: "titles",
            name: Keys.category.components.contents.titles.name,
            description: Keys.category.components.contents.titles.description,
            components: [],
        },
        {
            id: "pageInit",
            name: Keys.category.components.contents.pageInit.name,
            description: Keys.category.components.contents.pageInit.description,
            components: [],
        },
        {
            id: "qrCode",
            name: Keys.category.components.qrCode.name,
            description: Keys.category.components.qrCode.description,
            components: [],
        },
    ],
};

const GROUP_LOADERS: Record<string, () => Promise<DefinitionModule>> = {
    cards: () => import("./groups/cards/Definition"),
    selectionCards: () => import("./groups/selectionCards/Definition"),
    collapse: () => import("./groups/collapse/Definition"),
    windows: () => import("./groups/windows/Definition"),
    table: () => import("./groups/table/Definition"),
    messages: () => import("./groups/messages/Definition"),
    breadcrumb: () => import("./groups/breadcrumb/Definition"),
    titles: () => import("./groups/titles/Definition"),
    pageInit: () => import("./groups/pageInit/Definition"),
    qrCode: () => import("./groups/qrCode/Definition"),
};

const DIRECT_COMPONENT_LOADERS: Array<[string, () => Promise<DirectComponentModule>]> = [
    ["Border", () => import("./border")],
    ["ErrorIsEmpty", () => import("./errorIsEmpty")],
    ["RecyclerView", () => import("./recyclerView")],
    ["Tabs", () => import("./tabs")],
    ["ListSelectedScroller", () => import("./listSelectedScroller")],
    ["Sidebar", () => import("./sidebar")],
    ["MouseScroller", () => import("./mouseScroller")],
    ["Workflow", () => import("./workflow")],
    ["TimerDown", () => import("./timerDown")],
];

const getRootWith = (components: TCategoryComponentDefinition["components"], children: TCategoryComponentDefinition[]): TCategoryComponentDefinition => ({
    ...ROOT_DEFINITION,
    components,
    children,
});

export const Definition = ROOT_DEFINITION;

/**
 * Loads only the requested contents branch for ComponentElementCreator.
 * The public category exports continue to use ./Definition unchanged.
 */
export async function loadDefinition(categoryKey = "contents"): Promise<TCategoryComponentDefinition> {
    const branch = categoryKey.split("/").slice(1).filter(Boolean).join("/");
    if (branch) {
        const loadGroup = GROUP_LOADERS[branch];
        if (!loadGroup) throw new Error(`Unknown contents category: ${categoryKey}`);
        const {Definition: groupDefinition} = await loadGroup();
        return getRootWith([], [groupDefinition]);
    }

    const directComponents = await Promise.all(
        DIRECT_COMPONENT_LOADERS.map(async ([exportName, load]) => (await load())[exportName]),
    );
    return getRootWith(directComponents, ROOT_DEFINITION.children ?? []);
}

export async function loadAllDefinition(): Promise<TCategoryComponentDefinition> {
    const [directComponents, groups] = await Promise.all([
        Promise.all(DIRECT_COMPONENT_LOADERS.map(async ([exportName, load]) => (await load())[exportName])),
        Promise.all(Object.values(GROUP_LOADERS).map(async (load) => (await load()).Definition)),
    ]);
    return getRootWith(directComponents, groups);
}
