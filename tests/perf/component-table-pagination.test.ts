// @vitest-environment jsdom
import {afterEach, describe, expect, it, vi} from "vitest";
import {ComponentTable} from "../../src/framework/module_ui/module_components/lists/componentTable/ComponentTable";
import {TableSelectedType} from "../../src/framework/module_ui/module_components/lists/componentTable/Props";
import * as CoreConfig from "@/core_configs";

const mounted: ComponentTable[] = [];
function create(config: ConstructorParameters<typeof ComponentTable>[0] = {}, methods = {}) {
    const table = new ComponentTable({
        prop_hasColSelector: false,
        prop_header: [{id: "name"}],
        prop_data: Array.from({length: 103}, (_, i) => ({name: `Row ${i}`})),
        prop_pageSize: 10,
        prop_valueType: TableSelectedType.BOTH,
        ...config,
    }, methods);
    mounted.push(table);
    document.body.append(table.getElement());
    return table;
}
const rows = (table: ComponentTable) => [...table.getElement().querySelectorAll<HTMLTableRowElement>("tbody tr")];
const cell = (row: HTMLTableRowElement) => row.cells[1].firstElementChild as HTMLElement;
const resources = (table: ComponentTable) => ({
    color: (table.getObservable("prop_valueCol_backgroundColor") as any)._subscribers.size,
    size: (table.getObservable("prop_size") as any)._subscribers.size,
    language: (CoreConfig.Settings.Language.observable() as any)._subscribers.size,
    cleanup: (table.getScope() as any).disposables.length,
});
afterEach(() => {
    mounted.splice(0).forEach(table => table.dispose());
    document.body.replaceChildren();
});

describe("ComponentTable optional pagination", () => {
    it("builds only the requested page with global renderCell indices and row numbers", () => {
        const renderCell = vi.fn((row) => Object.assign(document.createElement("span"), {textContent: row.name}));
        const table = create({prop_data: Array.from({length: 10000}, (_, i) => ({name: `Row ${i}`})), prop_pageSelected: 500, prop_header: [{id: "name", renderCell}]});
        expect(rows(table)).toHaveLength(10);
        expect(renderCell).toHaveBeenCalledTimes(10);
        expect(renderCell.mock.calls[0][1]).toBe(4990);
        expect(rows(table)[0].cells[0].textContent).toBe("4991");
        expect(cell(rows(table)[0]).textContent).toBe("Row 4990");
    });

    it("keeps selection and action callbacks global across pages and restores off-page selection", () => {
        const select = vi.fn(), action = vi.fn();
        const table = create({prop_pageSelected: 2, prop_rowOptions: [{id: "open", title: "Open", action: "open", valueKey: "name"}]}, {SELECT_COL: select, CLICK_OPTION_CARD: action});
        const before = rows(table);
        cell(before[1]).click();
        expect(select.mock.calls[0][1]).toEqual({key: "name", colIndex: 0, rowIndex: 11, value: "Row 11"});
        expect(rows(table)[1]).toBe(before[1]);
        const button = before[1].querySelector<HTMLElement>('[aria-label="Open"]')!;
        button.dispatchEvent(new KeyboardEvent("keydown", {key: "Enter", bubbles: true}));
        expect(action.mock.calls[0][1]).toMatchObject({rowIndex: 11, value: "Row 11"});
        table.set("prop_pageSelected", 1);
        expect(table.getElement().querySelector(".selected_table_col")).toBeNull();
        expect(table.get("prop_valueRow")).toBe(11);
        table.set("prop_pageSelected", 2);
        expect(table.getElement().querySelector(".selected_table_col")!.textContent).toBe("Row 11");
    });

    it("clamps display without mutating requested page and handles shrinking, empty and resized data", () => {
        const table = create({prop_pageSelected: 999});
        expect(rows(table)).toHaveLength(3);
        expect(cell(rows(table)[0]).textContent).toBe("Row 100");
        expect(table.get("prop_pageSelected")).toBe(999);
        table.set("prop_data", [{name: "Only"}]);
        expect(rows(table)).toHaveLength(1);
        expect(cell(rows(table)[0]).textContent).toBe("Only");
        table.set("prop_data", []);
        expect(rows(table)).toHaveLength(0);
        table.set("prop_data", Array.from({length: 23}, (_, i) => ({name: `Row ${i}`})));
        table.set("prop_pageSize", 5);
        expect(rows(table)).toHaveLength(3);
        expect(cell(rows(table)[0]).textContent).toBe("Row 20");
        table.set("prop_pageSelected", -3);
        expect(cell(rows(table)[0]).textContent).toBe("Row 0");
        table.set("prop_pageSelected", Infinity);
        expect(cell(rows(table)[0]).textContent).toBe("Row 0");
    });

    it.each([null, 0, -1, NaN, Infinity, 0.5])("retains unpaged rendering for size %s", size => {
        const table = create({prop_pageSize: size, prop_pageSelected: 3});
        expect(rows(table)).toHaveLength(103);
        table.set("prop_pageSize", 10.9);
        expect(rows(table)).toHaveLength(10);
        expect(cell(rows(table)[0]).textContent).toBe("Row 20");
    });

    it("bounds resources over 200 page changes and stops computations of old pages", () => {
        const table = create({prop_pageSize: 5});
        const before = resources(table);
        const old = cell(rows(table)[0]);
        for (let i = 0; i < 200; i++) table.set("prop_pageSelected", i % 2 + 1);
        expect(resources(table)).toEqual(before);
        expect(rows(table)).toHaveLength(5);
        const observer = new MutationObserver(() => {});
        observer.observe(old, {attributes: true});
        table.set("prop_valueCol_backgroundColor", "red");
        expect(observer.takeRecords()).toHaveLength(0);
        observer.disconnect();
        table.dispose();
        expect(resources(table).color).toBe(0);
        expect(resources(table).cleanup).toBe(0);
    });

    it("preserves editor focus on selection within a page and supports RTL and varying content", () => {
        const direction = CoreConfig.Settings.DirectionRtl.get();
        try {
            CoreConfig.Settings.DirectionRtl.set(true);
            const table = create({prop_pageSelected: 2, prop_header: [{id: "name", renderCell: row => Object.assign(document.createElement("input"), {value: row.name})}]});
            const before = rows(table);
            const input = cell(before[0]).firstElementChild as HTMLInputElement;
            input.focus();
            input.setSelectionRange(1, 3);
            cell(before[1]).click();
            expect(document.activeElement).toBe(input);
            expect(input.selectionStart).toBe(1);
            expect(rows(table)[0]).toBe(before[0]);
            expect(before[0].cells[0].textContent).toBe("11");
        } finally {
            CoreConfig.Settings.DirectionRtl.set(direction);
        }
    });
});
