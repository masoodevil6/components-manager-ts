/** Prefixes a consumer-local id and rejects fully-qualified ids from another section. */
export const prefixConsumerId = (appId: string, section: string, value: string): string => {
    const id = String(value ?? "").trim();
    if (!id) throw new Error(`[Framework.Consumer] ${section} id cannot be empty.`);

    const appPrefix = `${appId}.`;
    const sectionPrefix = `${appId}.${section}.`;
    if (id.startsWith(appPrefix)) {
        if (id.startsWith(sectionPrefix) && id.length > sectionPrefix.length) return id;
        throw new Error(`[Framework.Consumer] Fully-qualified ${section} ids must start with '${sectionPrefix}'.`);
    }

    return `${sectionPrefix}${id}`;
};
