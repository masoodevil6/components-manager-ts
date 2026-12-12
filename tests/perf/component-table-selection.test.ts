// @vitest-environment jsdom
import {afterEach, describe, expect, it, vi} from "vitest";
import {ComponentTable} from "../../src/framework/module_ui/module_components/lists/componentTable/ComponentTable";
import {TableSelectedType} from "../../src/framework/module_ui/module_components/lists/componentTable/Props";
import * as CoreConfig from "@/core_configs";

const mounted: ComponentTable[] = [];
function create(config: ConstructorParameters<typeof ComponentTable>[0] = {}, methods = {}) {
    const table = new ComponentTable({
        prop_hasColNumber: false,
        prop_hasColSelector: false,
        prop_header: [{id: "name"}, {id: "score"}],
        prop_data: [{name: "Ava", score: 7}, {name: "Noah", score: 9}],
        prop_valueType: TableSelectedType.BOTH,
        ...config,
    }, methods);
    mounted.push(table);
    document.body.append(table.getElement());
    return table;
}
function rows(table: ComponentTable) {
    return [...table.getElement().querySelectorAll<HTMLTableRowElement>("tbody tr")];
}
function cell(table: ComponentTable, row: number, col: number) {
    return rows(table)[row].cells[col].firstElementChild as HTMLElement;
}
function expectSameRows(table: ComponentTable, before: HTMLTableRowElement[]) {
    const current = rows(table);
    expect(current).toHaveLength(before.length);
    current.forEach((row, index) => expect(row).toBe(before[index]));
}

afterEach(() => {
    mounted.splice(0).forEach((table) => table.dispose());
    document.body.replaceChildren();
    vi.restoreAllMocks();
});

describe("ComponentTable selection rendering", () => {
    it("preserves rows, editors, focus and callback data when clicking a different cell", () => {
        const select = vi.fn();
        const renderCell = vi.fn((row) => {
            const input = document.createElement("input");
            input.value = row.name;
            return input;
        });
        const table = create({prop_header: [{id: "name", renderCell}, {id: "score"}]}, {SELECT_COL: select});
        const before = rows(table);
        const input = cell(table, 0, 0).firstElementChild as HTMLInputElement;
        input.focus();
        input.setSelectionRange(1, 2);
        cell(table, 1, 1).click();
        expectSameRows(table, before);
        expect(renderCell).toHaveBeenCalledTimes(2);
        expect(document.activeElement).toBe(input);
        expect(input.selectionStart).toBe(1);
        expect(input.selectionEnd).toBe(2);
        expect(before[1].classList.contains("selected_table_row")).toBe(true);
        expect(cell(table, 1, 1).classList.contains("selected_table_col")).toBe(true);
        expect(select).toHaveBeenCalledOnce();
        expect(select.mock.calls[0][1]).toEqual({key: "score", colIndex: 1, rowIndex: 1, value: "9"});
        cell(table, 0, 0).click();
        expect(before[1].classList.contains("selected_table_row")).toBe(false);
        expect(cell(table, 1, 1).classList.contains("selected_table_col")).toBe(false);
    });

    it.each([
        [TableSelectedType.NONE, 0, 0],
        [TableSelectedType.ROW, 1, 0],
        [TableSelectedType.COL, 0, 1],
        [TableSelectedType.BOTH, 1, 1],
    ])("supports initial and live selection mode %s without replacing rows", (mode, rowCount, cellCount) => {
        const table = create({prop_valueType: mode, prop_valueRow: 1, prop_valueCol: 0});
        const before = rows(table);
        expect(table.getElement().querySelectorAll(".selected_table_row")).toHaveLength(rowCount);
        expect(table.getElement().querySelectorAll(".selected_table_col")).toHaveLength(cellCount);
        table.set("prop_valueType", TableSelectedType.BOTH);
        expect(before[1].classList.contains("selected_table_row")).toBe(true);
        expect(cell(table, 1, 0).classList.contains("selected_table_col")).toBe(true);
        table.set("prop_valueType", mode);
        expectSameRows(table, before);
        expect(table.getElement().querySelectorAll(".selected_table_row")).toHaveLength(rowCount);
        expect(table.getElement().querySelectorAll(".selected_table_col")).toHaveLength(cellCount);
    });

    it("updates selection colors in place and restores base and hover styles on deselection", () => {
        const table = create({
            prop_valueRow: 0, prop_valueCol: 0,
            prop_tableItemBodyStyles: {backgroundColor: "white", color: "black", borderRadius: "2px"},
            prop_tableItemBodyHoverStyles: {backgroundColor: "yellow", color: "green", borderRadius: "3px"},
            prop_valueCol_backgroundColor: "red", prop_valueCol_textColor: "blue",
        });
        const before = rows(table);
        const selected = cell(table, 0, 0);
        expect(selected.style.backgroundColor).toBe("red");
        expect(selected.style.color).toBe("blue");
        table.set("prop_valueCol_backgroundColor", "purple");
        table.set("prop_valueCol_textColor", "orange");
        expect(selected.style.backgroundColor).toBe("purple");
        expect(selected.style.color).toBe("orange");
        before[0].dispatchEvent(new MouseEvent("mouseenter"));
        table.set("prop_valueCol", 1);
        expect(selected.style.backgroundColor).toBe("yellow");
        expect(selected.style.color).toBe("green");
        expect(selected.style.borderRadius).toBe("3px");
        before[0].dispatchEvent(new MouseEvent("mouseleave"));
        expect(selected.style.backgroundColor).toBe("white");
        expect(selected.style.color).toBe("black");
        expect(selected.style.borderRadius).toBe("2px");
        table.set("prop_valueCol_backgroundColor", "");
        table.set("prop_valueCol_textColor", "");
        expect(cell(table, 0, 1).style.backgroundColor).toBe("white");
        expect(cell(table, 0, 1).style.color).toBe("black");
        expectSameRows(table, before);
    });

    it("clears selection styles when there are no custom base styles", () => {
        const table = create({prop_valueRow: 0, prop_valueCol: 0, prop_valueCol_backgroundColor: "red", prop_valueCol_textColor: "blue"});
        const previous = cell(table, 0, 0);
        table.set("prop_valueRow", null);
        expect(previous.style.backgroundColor).toBe("");
        expect(previous.style.color).toBe("");
        expect(previous.style.borderRadius).toBe("");
        expect(table.getElement().querySelector(".selected_table_col")).toBeNull();
        table.set("prop_valueRow", 99);
        expect(table.getElement().querySelector(".selected_table_row")).toBeNull();
    });

    it("respects ordered column indices, missing cells and the number column", () => {
        const table = create({
            prop_hasColNumber: true,
            prop_order: ["score", "name"],
            prop_data: [{name: "Ava"}, {name: "Noah", score: 9}],
            prop_valueRow: 1, prop_valueCol: 0,
        });
        expect(cell(table, 1, 1).classList.contains("selected_table_col")).toBe(true);
        expect(cell(table, 1, 0).classList.contains("selected_table_col")).toBe(false);
        table.set("prop_valueRow", 0);
        expect(table.getElement().querySelector(".selected_table_col")).toBeNull();
        expect(rows(table)[0].classList.contains("selected_table_row")).toBe(true);
        table.set("prop_valueCol", 1);
        expect(cell(table, 0, 1).classList.contains("selected_table_col")).toBe(true);
    });

    it("restores selection after replacing data, reordering headers and changing RTL", () => {
        const initialDirection = CoreConfig.Settings.DirectionRtl.get();
        const table = create({prop_valueRow: 1, prop_valueCol: 0});
        try {
            table.set("prop_data", [{name: "Mia", score: 1}, {name: "Leo", score: 2}]);
            expect(cell(table, 1, 0).textContent).toBe("Leo");
            expect(cell(table, 1, 0).classList.contains("selected_table_col")).toBe(true);
            table.set("prop_order", ["score", "name"]);
            expect(cell(table, 1, 0).textContent).toBe("2");
            expect(cell(table, 1, 0).classList.contains("selected_table_col")).toBe(true);
            CoreConfig.Settings.DirectionRtl.set(!initialDirection);
            expect(rows(table)[1].classList.contains("selected_table_row")).toBe(true);
            expect(cell(table, 1, 0).classList.contains("selected_table_col")).toBe(true);
            table.set("prop_data", []);
            expect(rows(table)).toHaveLength(0);
        } finally {
            CoreConfig.Settings.DirectionRtl.set(initialDirection);
        }
    });

    it("does not rebuild cells or mutate child lists over 200 selection cycles", () => {
        const renderCell = vi.fn(() => document.createElement("input"));
        const table = create({
            prop_header: [{id: "name", renderCell}],
            prop_data: Array.from({length: 100}, (_, i) => ({name: String(i)})),
        });
        const before = rows(table);
        const observer = new MutationObserver(() => {});
        observer.observe(table.getElement(), {childList: true, subtree: true});
        for (let i = 0; i < 200; i++) {
            table.set("prop_valueRow", i % 100);
            table.set("prop_valueCol", 0);
        }
        expect(observer.takeRecords()).toHaveLength(0);
        observer.disconnect();
        expectSameRows(table, before);
        expect(renderCell).toHaveBeenCalledTimes(100);
    });

    it("stops selection subscriptions on disposal and tolerates repeated disposal", () => {
        const table = create({prop_valueRow: 0, prop_valueCol: 0});
        const selected = cell(table, 0, 0);
        table.dispose();
        table.dispose();
        table.set("prop_valueRow", 1);
        expect(selected.classList.contains("selected_table_col")).toBe(true);
        expect(cell(table, 1, 0).classList.contains("selected_table_col")).toBe(false);
    });
});
