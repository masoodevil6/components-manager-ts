export function createLazyIconLoader<TKey extends string, TValue>(
    loaders: Readonly<Record<TKey, () => Promise<TValue>>>,
) {
    const cache = new Map<string, Promise<TValue>>();

    return (key: TKey): Promise<TValue> => {
        const loader = (loaders as Readonly<Record<string, (() => Promise<TValue>) | undefined>>)[key];
        if (!loader) return Promise.reject(new Error(`Unknown icon: ${String(key)}`));

        const cached = cache.get(key);
        if (cached) return cached;

        const pending = Promise.resolve().then(loader);
        cache.set(key, pending);
        void pending.catch(() => {
            if (cache.get(key) === pending) cache.delete(key);
        });
        return pending;
    };
}
