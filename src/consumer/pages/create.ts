import {PageManager, STANDARD_PAGE_LAYOUT} from "../../framework/module_ui/module_pages/registry/PageManager";
import type {TRouter} from "../../framework/module_core/module_route/types/TRouter";
import type {ConsumerPageDefinition, ConsumerPageLayoutDefinition, ConsumerPageSlotSource} from "../../framework/module_ui/module_pages/registry/Types";
import type {ConsumerPages} from "./types";
import type {ConsumerEvents} from "../event";
import {prefixConsumerId} from "../ids";

type CreateConsumerPagesOptions = {
    id: string;
    assertActive: () => void;
    events: ConsumerEvents;
};

/** Creates page/layout registration and route helpers scoped to one consumer application. */
export const createConsumerPages = ({id, assertActive, events}: CreateConsumerPagesOptions) => {
    const pageNamespace = `${id}.pages`;
    const pageId = (value: string) => prefixConsumerId(id, "pages", value);
    const layoutId = (value: string) => prefixConsumerId(id, "layouts", value);

    const normalizeLayoutDefinition = (definition: ConsumerPageLayoutDefinition): ConsumerPageLayoutDefinition => ({
        ...definition,
        id: layoutId(definition.id),
        ...(definition.extends ? {extends: layoutId(definition.extends)} : {}),
        ...(definition.slots ? {slots: Object.fromEntries(Object.entries(definition.slots).map(([name, source]) => [name, prefixSlotSource(id, source)]))} : {}),
    });
    const normalizePageDefinition = (definition: ConsumerPageDefinition): ConsumerPageDefinition => {
        const slots = definition.slots
            ? Object.fromEntries(Object.entries(definition.slots).map(([name, source]) => [name, prefixSlotSource(id, source)]))
            : undefined;
        const controllers = definition.controllers ? {
            ...definition.controllers,
            content: prefixSlotSource(id, definition.controllers.content) as NonNullable<ConsumerPageDefinition["controllers"]>["content"],
            ...(definition.controllers.sidebar !== undefined
                ? {sidebar: prefixSlotSource(id, definition.controllers.sidebar) as NonNullable<ConsumerPageDefinition["controllers"]>["sidebar"]}
                : {}),
        } : undefined;
        return {
            ...definition,
            id: pageId(definition.id),
            ...(definition.layout ? {layout: layoutId(definition.layout)} : {}),
            ...(slots ? {slots} : {}),
            ...(controllers ? {controllers} : {}),
        };
    };

    const api: ConsumerPages = {
        standardLayout: STANDARD_PAGE_LAYOUT,
        registerLayout: (definition) => {
            assertActive();
            return PageManager.registerLayout(normalizeLayoutDefinition(definition));
        },
        registerLayouts: (definitions) => {
            assertActive();
            return PageManager.registerLayouts(definitions.map(normalizeLayoutDefinition));
        },
        register: (definition) => {
            assertActive();
            return PageManager.register(normalizePageDefinition(definition));
        },
        registerMany: (definitions) => {
            assertActive();
            return PageManager.registerMany(definitions.map(normalizePageDefinition));
        },
        get: (localId) => PageManager.get(pageId(localId)),
        has: (localId) => PageManager.has(pageId(localId)),
        list: () => PageManager.list().filter((page) => page.id.startsWith(`${pageNamespace}.`)),
        createRoutes: (baseRoutes: TRouter = {}) => {
            assertActive();
            return PageManager.createRoutes(baseRoutes, {
                namespace: pageNamespace,
                scopeId: `${id}:runtime`,
                withEventRuntime: events.run,
            });
        },
    };

    return {
        api,
        dispose: () => PageManager.unregisterNamespace(id),
    };
};

const prefixSlotSource = (scope: string, source: ConsumerPageSlotSource): ConsumerPageSlotSource => {
    if (source === null) return null;
    if (typeof source === "function") {
        return ((context) => prefixSlotSource(scope, source(context))) as ConsumerPageSlotSource;
    }
    const binding = typeof source === "string" ? {id: source} : source;
    return {...binding, id: prefixConsumerId(scope, "controllers", binding.id)};
};
