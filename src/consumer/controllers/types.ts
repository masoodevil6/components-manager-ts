import {ControllerManager} from "../../framework/module_ui/module_controller/registry/ControllerManager";
import type {
    ControllerCategoryDefinition,
    ControllerCategoryReference,
    ControllerCategoryRegistration,
    ControllerDefinition,
    ControllerRegistryEntry,
} from "../../framework/module_ui/module_controller/registry/Types";
import type {ConsumerEvents} from "../event";

export type ConsumerControllerFactoryContext<TParams = unknown> = {
    readonly params: TParams | undefined;
    readonly workflowNodeNames: Readonly<Record<string, string>>;
    readonly events: ConsumerEvents;
};

export type ConsumerControllerDefinition<TParams = unknown> = Omit<ControllerDefinition<TParams>, "factory"> & {
    factory: (context: ConsumerControllerFactoryContext<TParams>) => ReturnType<ControllerDefinition<TParams>["factory"]>;
};

export interface ConsumerControllers {
    registerCategories(definition: {namespace: string; categories: readonly ControllerCategoryDefinition[]}): ControllerCategoryRegistration;
    register<TParams = unknown>(definition: Omit<ConsumerControllerDefinition<TParams>, "id"> & {id: string}): ControllerRegistryEntry<TParams>;
    registerMany(definitions: readonly (Omit<ConsumerControllerDefinition<any>, "id"> & {id: string})[]): ControllerRegistryEntry[];
    get(id: string): ControllerRegistryEntry | undefined;
    has(id: string): boolean;
    list(): ControllerRegistryEntry[];
    listCategories(): ControllerCategoryReference[];
    listByCategory(category: ControllerCategoryReference, includeDescendants?: boolean): ControllerRegistryEntry[];
    listWorkflowNodes(id: string): ReturnType<typeof ControllerManager.listWorkflowNodes>;
    create(id: string, params?: unknown): ReturnType<typeof ControllerManager.create>;
}
