import {ControllerManager} from "../../framework/module_ui/module_controller/registry/ControllerManager";
import type {
    ControllerCategoryDefinition,
    ControllerCategoryReference,
    ControllerFactoryContext,
    ControllerDefinition,
    ControllerRegistryEntry,
} from "../../framework/module_ui/module_controller/registry/Types";
import type {ConsumerControllerDefinition, ConsumerControllers} from "./types";
import type {ConsumerEvents} from "../event";
import {prefixConsumerId} from "../ids";
import type {FrameworkErrorSource} from "../../framework/module_core/module_errors";

type CreateConsumerControllersOptions = {
    id: string;
    assertActive: () => void;
    events: ConsumerEvents;
    captureError: (error: unknown, source?: FrameworkErrorSource) => Error;
};

/** Creates controller and category registry access scoped to one consumer application. */
export const createConsumerControllers = ({id, assertActive, events, captureError}: CreateConsumerControllersOptions) => {
    const controllerNamespace = `${id}.controllers`;
    const categoryNamespaces = new Set<string>();
    const registeredControllerIds = new Set<string>();
    const controllerId = (value: string) => prefixConsumerId(id, "controllers", value);

    const api: ConsumerControllers = {
        registerCategories: ({namespace, categories}) => {
            assertActive();
            const localNamespace = String(namespace ?? "").trim();
            if (!localNamespace) throw new Error("[Framework.Consumer] controller category namespace cannot be empty.");
            const fullNamespace = `${controllerNamespace}.${localNamespace}`;
            const registration = ControllerManager.registerCategories({namespace: fullNamespace, categories});
            categoryNamespaces.add(fullNamespace);
            return registration;
        },
        register: <TParams>(definition: Omit<ConsumerControllerDefinition<TParams>, "id"> & {id: string}) => {
            assertActive();
            const entry = ControllerManager.register({
                ...definition,
                id: controllerId(definition.id),
                factory: (context: ControllerFactoryContext<TParams>) => events.run(() => definition.factory({...context, events})),
            } as ControllerDefinition<TParams>);
            registeredControllerIds.add(entry.id);
            return entry;
        },
        registerMany: (definitions) => {
            assertActive();
            const entries = ControllerManager.registerMany(definitions.map((definition) => ({
                ...definition,
                id: controllerId(definition.id),
                factory: (context: ControllerFactoryContext<any>) => events.run(() => definition.factory({...context, events})),
            } as ControllerDefinition)));
            entries.forEach((entry) => registeredControllerIds.add(entry.id));
            return entries;
        },
        get: (localId) => ControllerManager.get(controllerId(localId)),
        has: (localId) => ControllerManager.has(controllerId(localId)),
        list: () => ControllerManager.list().filter((entry) => entry.id.startsWith(`${controllerNamespace}.`)),
        listCategories: () => ControllerManager.listCategories().filter((category) => category.namespace.startsWith(`${controllerNamespace}.`)),
        listByCategory: (category, includeDescendants = true) => {
            assertActive();
            if (!category?.namespace?.startsWith(`${controllerNamespace}.`)) {
                throw new TypeError("[Framework.Consumer] Controller category does not belong to this consumer application.");
            }
            return ControllerManager.listByCategory(category, includeDescendants);
        },
        listWorkflowNodes: (localId) => ControllerManager.listWorkflowNodes(controllerId(localId)),
        create: (localId, params) => {
            assertActive();
            const fullId = controllerId(localId);
            const source = {kind: "controller", phase: "execute", controllerId: fullId};
            try {
                const result = ControllerManager.create(fullId, params);
                if (result && typeof (result as Promise<unknown>).then === "function") {
                    return Promise.resolve(result).catch((error) => {throw captureError(error, source);});
                }
                return result;
            } catch (error) {
                throw captureError(error, source);
            }
        },
    };

    return {
        api,
        dispose: () => {
            for (const registeredId of registeredControllerIds) ControllerManager.unregister(registeredId);
            for (const namespace of categoryNamespaces) ControllerManager.unregisterCategories(namespace);
        },
    };
};

