// @vitest-environment jsdom
import {describe, expect, it} from "vitest";
import {Framework, lazyCategoryPaths} from "../../src/consumer/framework";
import {loadComponent} from "../../src/consumer/ui";

describe("lazy Framework category API", () => {
    it("generates category paths for all registered components without importing eager category barrels", () => {
        const slugs = new Set(lazyCategoryPaths.map(({slug}) => slug));
        expect(slugs.size).toBe(94);
        for (const slug of ["title-bar", "selection-card", "message-position"]) expect(slugs.has(slug)).toBe(true);
        expect(Framework.UI.Category.UI.Fetch.Inputs.V1.InputIcon.info.slug).toBe("input-icon");
        expect(Framework.UI.Category.UI.Contents.Table.info).toEqual({
            id: "component_table",
            name: "componentTable",
            version: "v1.0.0",
            slug: "table",
            component: "Table",
            categoryPath: ["UI", "Contents", "Table"],
        });
        expect(Framework.UI.Category.UI.Charts.Monitor.Gauge.info.slug).toBe("chart-metric-gauge");
        expect(Framework.UI.Category.UI.Charts.Monitor.ChartStatus.info.categoryPath).toEqual(["UI", "Charts", "Monitor", "ChartStatus"]);
        expect(Framework.UI.Category.UI.Charts.Charts.ChartLiner.info.categoryPath).toEqual(["UI", "Charts", "Charts", "ChartLiner"]);
    });

    it("exposes on-demand icons through the same Framework facade", async () => {
        const icon = Framework.Icons.FileApplication;
        expect(icon.info.exportPath).toBe("component-manager/icons/fileApplication");
        expect(icon.info.categoryPath).toEqual(["FileApplication"]);

        const definition = await icon.load();
        expect(definition.viewBoxX).toBeGreaterThan(0);
        expect(typeof definition.render).toBe("function");
        expect(definition.ariaLabel).toBe("File Application");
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

    it("loads and constructs independent instances when factory arguments are provided", async () => {
        const tableCategory = Framework.UI.Category.UI.Contents.Table;
        const config = {
            prop_header: [{id: "name", content: "Name"}],
            prop_order: ["name"],
            prop_data: [{name: "Ready"}],
        };

        const [firstTable, secondTable] = await Promise.all([
            tableCategory.load(config),
            tableCategory.load(config),
        ]);

        try {
            expect(firstTable).not.toBe(secondTable);
            expect(firstTable.getElement().textContent).toContain("Ready");
            expect(secondTable.getElement().textContent).toContain("Ready");
        } finally {
            firstTable.dispose();
            secondTable.dispose();
        }
    });

    it("loads both new chart components through their public lazy category paths", async () => {
        const [status, line] = await Promise.all([
            Framework.UI.Category.UI.Charts.Monitor.ChartStatus.load({
                prop_status: [{id: "ready", title: "Ready", color: "#198754", description: "All checks passed"}],
                prop_value: "ready",
            }),
            Framework.UI.Category.UI.Charts.Charts.ChartLiner.load({
                prop_axis: [{id: "first", value: "First"}, {id: "second", value: "Second"}],
                prop_x_title: "Scenario",
                prop_y_title: "Outcome",
                prop_value: [{id: "run", title: "Run", color: "#0d6efd", description: "Example", value: [{x: "first", y: "low"}, {x: "second", y: "high"}]}],
            }),
        ]);
        try {
            expect(status.getElement().textContent).toContain("Ready");
            expect(line.getElement().querySelectorAll("path[data-series-id]")).toHaveLength(1);
        } finally {
            status.dispose();
            line.dispose();
        }
    });

    it("rejects unknown runtime slugs with a useful error", async () => {
        await expect(loadComponent("not-a-component" as never)).rejects.toThrow("Unknown component slug: not-a-component");
    });
});
