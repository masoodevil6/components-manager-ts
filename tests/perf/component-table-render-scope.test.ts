// @vitest-environment jsdom
import {afterEach, describe, expect, it} from "vitest";
import {ComponentTable} from "../../src/framework/module_ui/module_components/lists/componentTable/ComponentTable";
import {TableSelectedType} from "../../src/framework/module_ui/module_components/lists/componentTable/Props";
import * as CoreConfig from "@/core_configs";

const mounted: ComponentTable[] = [];
function create() {
    const table = new ComponentTable({
        prop_hasColSelector: false,
        prop_hasColNumber: true,
        prop_header: [{id: "name"}],
        prop_data: [{name: "Ava"}, {name: "Noah"}],
        prop_valueType: TableSelectedType.BOTH,
        prop_valueRow: 0,
        prop_valueCol: 0,
        prop_rowOptions: [{id: "inspect", title: "Inspect", action: "inspect", valueKey: "name"}],
    });
    mounted.push(table);
    document.body.append(table.getElement());
    return table;
}
function resources(table: ComponentTable) {
    return {
        colorSubscribers: (table.getObservable("prop_valueCol_backgroundColor") as any)._subscribers.size,
        sizeSubscribers: (table.getObservable("prop_size") as any)._subscribers.size,
        languageSubscribers: (CoreConfig.Settings.Language.observable() as any)._subscribers.size,
        scopeDisposables: (table.getScope() as any).disposables.length,
        scopeChildren: (table.getScope() as any).children.length,
    };
}
afterEach(() => {
    mounted.splice(0).forEach((table) => table.dispose());
    document.body.replaceChildren();
});

describe("ComponentTable body render scope", () => {
    it("keeps subscription and parent scope counts bounded over 200 data replacements", () => {
        const table = create();
        const before = resources(table);
        for (let i = 0; i < 200; i++) {
            table.set("prop_data", [{name: `Ava ${i}`}, {name: `Noah ${i}`}]);
        }
        const after = resources(table);
        console.log("[Table render resources]", JSON.stringify({before, after}));
        expect(after).toEqual(before);
        expect(table.getElement().querySelector("tbody")!.textContent).toContain("Noah 199");
        expect(table.getElement().querySelector(".selected_table_col")!.textContent).toBe("Ava 199");
    });

    it("stops detached cell computations while keeping new cells reactive", () => {
        const table = create();
        table.set("prop_tableItemBodyHoverStyles", {backgroundColor: "yellow"});
        const previous = table.getElement().querySelector<HTMLElement>(".selected_table_col")!;
        const previousRow = previous.closest("tr")!;
        const observer = new MutationObserver(() => {});
        table.set("prop_data", [{name: "Mia"}, {name: "Leo"}]);
        observer.observe(previous, {attributes: true});
        table.set("prop_valueCol_backgroundColor", "red");
        previousRow.dispatchEvent(new MouseEvent("mouseenter"));
        expect(observer.takeRecords()).toHaveLength(0);
        observer.disconnect();
        const current = table.getElement().querySelector<HTMLElement>(".selected_table_col")!;
        expect(current).not.toBe(previous);
        expect(current.style.backgroundColor).toBe("red");
        const row = current.closest("tr")!;
        row.dispatchEvent(new MouseEvent("mouseenter"));
        expect(row.querySelector('[aria-label="Inspect"]')).not.toBeNull();
    });

    it("releases cell subscriptions for empty data and releases body resources on disposal", () => {
        const globalBefore = (CoreConfig.Settings.Language.observable() as any)._subscribers.size;
        const table = create();
        expect(resources(table).colorSubscribers).toBe(2);
        table.set("prop_data", []);
        expect(resources(table).colorSubscribers).toBe(0);
        expect((CoreConfig.Settings.Language.observable() as any)._subscribers.size).toBe(globalBefore);
        table.set("prop_data", [{name: "Mia"}]);
        expect(resources(table).colorSubscribers).toBe(1);
        table.dispose();
        expect(resources(table).colorSubscribers).toBe(0);
        expect(resources(table).scopeDisposables).toBe(0);
        expect(resources(table).scopeChildren).toBe(0);
        expect((CoreConfig.Settings.Language.observable() as any)._subscribers.size).toBe(globalBefore);
    });
});
