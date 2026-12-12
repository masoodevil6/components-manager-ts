// @vitest-environment jsdom
import {describe, expect, it, vi} from "vitest";
import * as CoreObservable from "@/core_observable";
import {ComponentTable} from "../../src/framework/module_ui/module_components/lists/componentTable/ComponentTable";
import {TableSelectedType} from "../../src/framework/module_ui/module_components/lists/componentTable/Props";

describe("ComponentTable batched selection", () => {
    it("computes a shared selection once per click and completes rendering before SELECT_COL", () => {
        const callback = vi.fn(function(this: ComponentTable) {
            expect(this.get("prop_valueRow")).toBe(1);
            expect(this.get("prop_valueCol")).toBe(1);
            expect(this.getElement().querySelectorAll(".selected_table_col")).toHaveLength(1);
        });
        const table = new ComponentTable({
            prop_hasColNumber: false, prop_hasColSelector: false,
            prop_header: [{id: "name"}, {id: "score"}],
            prop_data: [{name: "Ava", score: 7}, {name: "Noah", score: 9}],
            prop_valueType: TableSelectedType.BOTH, prop_valueRow: 0, prop_valueCol: 0,
        }, {SELECT_COL: callback});
        try {
            document.body.append(table.getElement());
            const calculate = vi.fn((row, col) => `${row}:${col}`);
            const selection = CoreObservable.App.computed(calculate,
                [table.getObservable("prop_valueRow"), table.getObservable("prop_valueCol")], table.getScope());
            calculate.mockClear();
            (table.getElement().querySelectorAll("tbody tr")[1].querySelectorAll("td")[1].firstElementChild as HTMLElement).click();
            expect(selection.get()).toBe("1:1");
            expect(calculate).toHaveBeenCalledTimes(1);
            expect(callback).toHaveBeenCalledOnce();
        } finally { table.dispose(); table.getElement().remove(); }
    });
});
