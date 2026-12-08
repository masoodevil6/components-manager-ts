/// <reference types="vite/client" />
import type {IconDefinition} from "../../../module_icons/basic/interface";

const modules = import.meta.glob<{Definition: IconDefinition}>("../../../module_icons/src/*/Definition.ts");
export const InputIconCatalog = Object.entries(modules).map(([path, load]) => ({
    id: path.split("/").slice(-2)[0], load,
})).sort((a, b) => a.id.localeCompare(b.id));
const definitions = new Map<string, Promise<IconDefinition>>();
export function loadInputIcon(id: string): Promise<IconDefinition | null> {
    const entry = InputIconCatalog.find((item) => item.id === id);
    if (!entry) return Promise.resolve(null);
    let promise = definitions.get(id);
    if (!promise) {
        promise = entry.load().then(({Definition}) => Definition).catch((error) => { definitions.delete(id); throw error; });
        definitions.set(id, promise);
    }
    return promise;
}
