import type {TRouter} from "../../framework/module_core/module_route/types/TRouter";
import type {ConsumerPageDefinition, ConsumerPageLayoutDefinition, ConsumerPageRegistryEntry, ConsumerPageSlotSource} from "../../framework/module_ui/module_pages/registry/Types";
import {STANDARD_PAGE_LAYOUT} from "../../framework/module_ui/module_pages/registry/PageManager";

type ConsumerLayoutInput = Omit<ConsumerPageLayoutDefinition, "id" | "extends" | "slots"> & {
    id: string;
    extends?: string;
    slots?: Readonly<Record<string, ConsumerPageSlotSource>>;
};

type ConsumerPageInput = Omit<ConsumerPageDefinition, "id" | "layout" | "slots" | "controllers"> & {
    id: string;
    layout?: string;
    slots?: Readonly<Record<string, ConsumerPageSlotSource>>;
    controllers?: ConsumerPageDefinition["controllers"];
};

export interface ConsumerPages {
    readonly standardLayout: typeof STANDARD_PAGE_LAYOUT;
    registerLayout(definition: ConsumerLayoutInput): ConsumerPageLayoutDefinition;
    registerLayouts(definitions: readonly ConsumerLayoutInput[]): ConsumerPageLayoutDefinition[];
    register(definition: ConsumerPageInput): ConsumerPageRegistryEntry;
    registerMany(definitions: readonly ConsumerPageInput[]): ConsumerPageRegistryEntry[];
    get(id: string): ConsumerPageRegistryEntry | undefined;
    has(id: string): boolean;
    list(): ConsumerPageRegistryEntry[];
    createRoutes(baseRoutes?: TRouter): TRouter;
}
