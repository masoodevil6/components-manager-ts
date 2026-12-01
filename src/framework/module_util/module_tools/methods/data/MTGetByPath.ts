/** Reads a nested value using a dot-separated property path.
 * An empty path returns the original value.
 */
export function MTGetByPath<T = unknown>(source: unknown, path: string): T | undefined {
    if (path.trim() === "") return source as T;

    const segments = path.split(".").filter(Boolean);
    let current: unknown = source;

    for (const segment of segments) {
        if (segment === "__proto__" || segment === "prototype" || segment === "constructor") return undefined;
        if (current === null || (typeof current !== "object" && typeof current !== "function")) return undefined;
        if (!Object.prototype.hasOwnProperty.call(current, segment)) return undefined;
        current = (current as Record<string, unknown>)[segment];
    }

    return current as T;
}
