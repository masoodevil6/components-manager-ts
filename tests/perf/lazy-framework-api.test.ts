// @vitest-environment jsdom
import {describe, expect, it} from "vitest";
import {Framework, lazyCategoryPaths} from "../../src/generated/lazy/framework";
import {loadComponent} from "../../src/generated/lazy";

describe("lazy Framework category API", () => {
    it("generates category paths for all registered components without importing eager category barrels", () => {
        const slugs = new Set(lazyCategoryPaths.map(({slug}) => slug));
        expect(slugs.size).toBe(75);
        expect(Framework.UI.Category.UI.Contents.Table.info).toEqual({
            id: "component_table",
            name: "componentTable",
            version: "v1.0.0",
            slug: "table",
            component: "Table",
            categoryPath: ["UI", "Contents", "Table"],
        });
        expect(Framework.UI.Category.UI.Charts.Monitor.Gauge.info.slug).toBe("chart-metric-gauge");
    });

    it("shares one pending load, returns a typed factory, and constructs a Table instance", async () => {
        const tableCategory = Framework.UI.Category.UI.Contents.Table;
        const firstLoad = tableCategory.load();
        const secondLoad = tableCategory.load();

        expect(secondLoad).toBe(firstLoad);
        expect(loadComponent("table")).toBe(firstLoad);

        const TableFactory = await firstLoad;
        expect(TableFactory.info.id).toBe("component_table");
        const table = TableFactory({
            prop_header: [{id: "name", content: "Name"}],
            prop_order: ["name"],
            prop_data: [{name: "Ready"}],
        });

        try {
            const element = table.getElement();
            expect(element).toBeInstanceOf(HTMLElement);
            expect(element.textContent).toContain("Ready");
        } finally {
            table.dispose();
        }
    });

    it("rejects unknown runtime slugs with a useful error", async () => {
        await expect(loadComponent("not-a-component" as never)).rejects.toThrow("Unknown component slug: not-a-component");
    });
});
