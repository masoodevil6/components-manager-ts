import {describe, expect, it} from "vitest";
import "./setup";
import {Definition as PublicDefinition} from "@/ui_categories/lists/ui/charts/Definition";
import {Definition, loadAllDefinition, loadDefinition} from "@/ui_categories/lists/ui/charts/RegistryLoader";

const componentIds = (definition: {components?: Array<{info?: {id?: string}}>}) =>
    (definition.components ?? []).map(({info}) => info?.id);

describe("Charts category registry loader", () => {
    it("returns only lightweight child metadata for the root category", async () => {
        const root = await loadDefinition();

        expect(Definition.children?.map(({id}) => id)).toEqual(["progress", "monitor", "charts"]);
        expect(root.children?.map(({id}) => id)).toEqual(["progress", "monitor", "charts"]);
        expect(root.children?.every(({components}) => components?.length === 0)).toBe(true);
    });

    it.each([
        ["progress", 1],
        ["monitor", 2],
        ["charts", 1],
    ])("loads only the requested %s branch", async (branch, expectedComponentCount) => {
        const root = await loadDefinition(`charts/${branch}`);
        const children = root.children ?? [];

        expect(children.map(({id}) => id)).toEqual([branch]);
        expect(children[0].components).toHaveLength(expectedComponentCount);
        expect(componentIds(children[0]).every((id) => typeof id === "string" && id.length > 0)).toBe(true);
    });

    it("keeps the full public category definition available and rejects unknown branches", async () => {
        const [loaded, publicDefinition] = await Promise.all([loadAllDefinition(), Promise.resolve(PublicDefinition)]);
        const summarize = (definition: typeof PublicDefinition) => definition.children?.map((child) => ({
            id: child.id,
            componentIds: componentIds(child),
        }));

        expect(summarize(loaded)).toEqual(summarize(publicDefinition));
        await expect(loadDefinition("charts/missing")).rejects.toThrow("Unknown charts category");
    });
});
