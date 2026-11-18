type TConfigRuntimeListener = (name: string, value: unknown) => void;

type TConfigRuntime = {
    version: 1;
    values: Map<string, unknown>;
    listeners: Set<TConfigRuntimeListener>;
};

const CONFIG_RUNTIME_KEY = Symbol.for("component-manager.config.runtime.v1");

/** A small shared bridge so separately bundled framework entry points use the same config values. */
export const getClConfigRuntime = (): TConfigRuntime => {
    const globalRegistry = globalThis as typeof globalThis & Record<PropertyKey, unknown>;
    const existing = globalRegistry[CONFIG_RUNTIME_KEY] as TConfigRuntime | undefined;
    if (existing) {
        if (existing.version !== 1 || !(existing.values instanceof Map) || !(existing.listeners instanceof Set)) {
            throw new Error("[Framework.Config] An incompatible shared config runtime is already installed.");
        }
        return existing;
    }

    const runtime: TConfigRuntime = {
        version: 1,
        values: new Map(),
        listeners: new Set(),
    };
    Object.defineProperty(globalRegistry, CONFIG_RUNTIME_KEY, {
        configurable: false,
        enumerable: false,
        writable: false,
        value: runtime,
    });
    return runtime;
};
