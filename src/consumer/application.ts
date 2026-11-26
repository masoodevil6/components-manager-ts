import {ClRouter} from "../framework/module_core/module_route/class/ClRouter";
import type {TControllerRouteRenderer, TRouterOptions} from "../framework/module_core/module_route/types/TRouteData";
import type {TRouter} from "../framework/module_core/module_route/types/TRouter";
import {createConsumerControllers, type ConsumerControllers} from "./controllers";
import {createConsumerConfig} from "./config/create";
import type {ConsumerConfig} from "./config";
import {createConsumerLanguage, type ConsumerLanguage} from "./language";
import {createConsumerPages, type ConsumerPages} from "./pages";
import {createConsumerEvents} from "./event/create";
import type {ConsumerEvents} from "./event";
import {createConsumerErrors, type ConsumerErrors} from "./errors";

export type ConsumerMountOptions = {
    root: HTMLElement | string;
    /** Additional routes to merge with pages registered through this application. */
    routes?: TRouter;
    controllerRenderer: TControllerRouteRenderer;
    routerOptions?: TRouterOptions;
};

export type ConsumerApplicationOptions = {
    id: string;
};

export interface ConsumerApplication {
    readonly id: string;
    readonly config: ConsumerConfig;
    readonly language: ConsumerLanguage;
    readonly controllers: ConsumerControllers;
    readonly pages: ConsumerPages;
    readonly events: ConsumerEvents;
    readonly errors: ConsumerErrors;
    mount(options: ConsumerMountOptions): ClRouter;
    navigate(path: string): void;
    dispose(): void;
}

type TConsumerApplicationRegistry = {
    version: 1;
    activeIds: Set<string>;
};

const CONSUMER_APPLICATION_REGISTRY_KEY = Symbol.for("component-manager.consumer.application-registry.v1");

const getConsumerApplicationRegistry = (): TConsumerApplicationRegistry => {
    const globalRegistry = globalThis as typeof globalThis & Record<PropertyKey, unknown>;
    const existing = globalRegistry[CONSUMER_APPLICATION_REGISTRY_KEY] as TConsumerApplicationRegistry | undefined;
    if (existing) {
        if (existing.version !== 1 || !(existing.activeIds instanceof Set)) {
            throw new Error("[Framework.Consumer] An incompatible shared application registry is already installed.");
        }
        return existing;
    }

    const registry: TConsumerApplicationRegistry = {version: 1, activeIds: new Set()};
    Object.defineProperty(globalRegistry, CONSUMER_APPLICATION_REGISTRY_KEY, {
        configurable: false,
        enumerable: false,
        writable: false,
        value: registry,
    });
    return registry;
};

const activeConsumerIds = getConsumerApplicationRegistry().activeIds;

const hasOverlappingApplicationScope = (candidate: string, existing: string): boolean =>
    candidate === existing
    || candidate.startsWith(`${existing}.`)
    || existing.startsWith(`${candidate}.`);

const assertAppId = (value: unknown): string => {
    const id = typeof value === "string" ? value.trim() : "";
    if (!/^[A-Za-z][A-Za-z0-9._-]*$/.test(id)) {
        throw new Error("[Framework.Consumer] id must start with a letter and use letters, digits, dot, underscore, or hyphen.");
    }
    return id;
};

/** Creates an isolated consumer facade over the framework's shared registries. */
export const create = (options: ConsumerApplicationOptions): ConsumerApplication => {
    const id = assertAppId(options?.id);
    const conflictingId = [...activeConsumerIds].find((activeId) => hasOverlappingApplicationScope(id, activeId));
    if (conflictingId) {
        throw new Error(`[Framework.Consumer] Application id '${id}' overlaps the active application scope '${conflictingId}'. Use non-overlapping ids.`);
    }
    activeConsumerIds.add(id);
    let disposed = false;
    let mountedRouter: ClRouter | null = null;

    const assertActive = () => {
        if (disposed) throw new Error(`[Framework.Consumer] Application '${id}' has been disposed.`);
    };
    const events = createConsumerEvents(assertActive);
    const errors = createConsumerErrors({id, assertActive});
    const config = createConsumerConfig({id, assertActive});
    const language = createConsumerLanguage({id, assertActive});
    const controllers = createConsumerControllers({id, assertActive, events: events.api, captureError: errors.capture});
    const pages = createConsumerPages({id, assertActive, events: events.api});

    const app: ConsumerApplication = {
        id,
        config: config.api,
        language: language.api,
        controllers: controllers.api,
        pages: pages.api,
        events: events.api,
        errors: errors.api,
        mount: (mountOptions) => {
            assertActive();
            const root = typeof mountOptions.root === "string"
                ? document.querySelector<HTMLElement>(mountOptions.root)
                : mountOptions.root;
            if (!root) throw new Error(`[Framework.Consumer] mount root '${String(mountOptions.root)}' was not found.`);
            if (typeof mountOptions.controllerRenderer !== "function") {
                throw new Error("[Framework.Consumer] mount requires a controllerRenderer, usually Ui.Fetch.Widget.");
            }
            // Build first so route conflicts or invalid route maps leave the current router alive.
            const routes = pages.api.createRoutes(mountOptions.routes ?? {});
            const renderController: TControllerRouteRenderer = (route, query) =>
                events.api.run(() => mountOptions.controllerRenderer(route, query));
            const nextRouter = new ClRouter(root, routes, renderController, mountOptions.routerOptions);
            mountedRouter?.destroy();
            mountedRouter = nextRouter;
            mountedRouter.resolve();
            return mountedRouter;
        },
        navigate: (path) => {
            assertActive();
            if (!mountedRouter) throw new Error(`[Framework.Consumer] Application '${id}' must be mounted before navigating.`);
            mountedRouter.navigate(path);
        },
        dispose: () => {
            if (disposed) return;
            mountedRouter?.destroy();
            mountedRouter = null;
            pages.dispose();
            controllers.dispose();
            config.dispose();
            language.dispose();
            errors.dispose();
            events.dispose();
            disposed = true;
            activeConsumerIds.delete(id);
        },
    };

    return app;
};
