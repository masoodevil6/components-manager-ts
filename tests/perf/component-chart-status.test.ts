// @vitest-environment jsdom
import {describe, expect, it, vi} from "vitest";
import * as CoreObservable from "@/core_observable";
import * as CoreConfig from "@/core_configs";
import * as UtilConst from "@/util_consts";
import * as UtilStyle from "@/util_styles";
import * as UiCategory from "@/ui_categories";

const statuses = [
    {id: "good", title: "Good", color: "#198754", description: "On target"},
    {id: "excellent", title: "Excellent", color: "#6f42c1", description: "Better than target"},
];

describe("chart status", () => {
    it("builds a ComponentBorder cell per status and fills through the selected level", async () => {
        const chart = UiCategory.UI.Charts.Monitor.ChartStatus({prop_status: statuses, prop_value: "excellent"});
        try {
            const root = chart.getElement();
            await vi.waitFor(() => expect(root.querySelectorAll("[data-chart-status-cell]")).toHaveLength(statuses.length));
            const cells = Array.from(root.querySelectorAll<HTMLElement>("[data-chart-status-cell]"));
            const sizeName = CoreConfig.Settings.SizeName.observable().get();
            const padding = UtilStyle.Css_Padding(sizeName);
            const expectedDimension = UtilStyle.Css_SizeCalc(padding as any, UtilConst.Operation.ADD, UtilStyle.Css_Height(sizeName) as any, UtilConst.Operation.ADD, padding as any);
            const expectedRadius = UtilStyle.Css_BorderRadius(sizeName);
            const expectedBorderWidth = UtilStyle.Css_BorderWidth(sizeName);
            expect(cells.every((cell) => cell.querySelector('[data-part-name="part-border"]'))).toBe(true);
            expect(root.querySelector<HTMLElement>("[data-chart-status-scale]")?.style.gap).toBe("0px");
            expect(cells.map((cell) => [cell.style.width, cell.style.height])).toEqual([[expectedDimension, expectedDimension], [expectedDimension, expectedDimension]]);
            expect(cells.map((cell) => {
                const part = cell.querySelector<HTMLElement>('[data-part-name="part-border"]')!;
                return [part.style.width, part.style.height];
            })).toEqual([[expectedDimension, expectedDimension], [expectedDimension, expectedDimension]]);
            expect(cells.map((cell) => cell.querySelector<HTMLElement>('[data-part-name="part-border"]')!.style.borderRadius))
                .toEqual([expectedRadius, expectedRadius]);
            expect(cells.map((cell) => {
                const part = cell.querySelector<HTMLElement>('[data-part-name="part-border"]')!;
                return [part.style.borderTopWidth, part.style.borderRightWidth, part.style.borderBottomWidth, part.style.borderLeftWidth];
            })).toEqual([Array(4).fill(expectedBorderWidth), Array(4).fill(expectedBorderWidth)]);
            const direction = CoreConfig.Settings.DirectionRtl.observable();
            const previousDirection = direction.get();
            const margin = UtilStyle.Css_Margin(sizeName);
            try {
                for (const rtl of [true, false]) {
                    direction.set(rtl);
                    await vi.waitFor(() => {
                        expect(cells[0].style.marginLeft).toBe(rtl ? margin : "0px");
                        expect(cells[0].style.marginRight).toBe(rtl ? "0px" : margin);
                    });
                }
            } finally {
                direction.set(previousDirection);
            }
            const sizeSetting = CoreConfig.Settings.SizeName;
            const previousSize = sizeSetting.get();
            const nextSize = previousSize === UtilConst.Sizes.L ? UtilConst.Sizes.M : UtilConst.Sizes.L;
            try {
                sizeSetting.set(nextSize);
                const nextRadius = UtilStyle.Css_BorderRadius(nextSize);
                const nextBorderWidth = UtilStyle.Css_BorderWidth(nextSize);
                await vi.waitFor(() => {
                    expect(cells[0].querySelector<HTMLElement>('[data-part-name="part-border"]')?.style.borderRadius).toBe(nextRadius);
                    expect(cells[0].querySelector<HTMLElement>('[data-part-name="part-border"]')?.style.borderTopWidth).toBe(nextBorderWidth);
                });
            } finally {
                sizeSetting.set(previousSize);
            }
            expect(cells.map((cell) => cell.dataset.active)).toEqual(["true", "true"]);
            expect(root.querySelector('[role="meter"]')?.getAttribute("aria-valuenow")).toBe("2");
            expect(cells[0].dataset.statusId).toBe("good");
            expect(cells[1].dataset.statusId).toBe("excellent");
            const title = root.querySelector<HTMLElement>("b[data-chart-status-title]");
            expect(title?.textContent).toBe("Excellent");
            expect(title?.dataset.statusId).toBe("excellent");
            expect(title?.style.color).toBe("rgb(111, 66, 193)");
            expect(root.querySelector<HTMLElement>("[data-chart-status-description]")?.textContent).toBe("Better than target");
        } finally {
            chart.dispose();
        }
    });

    it("updates active borders and selected summary reactively, including unknown ids", async () => {
        const selected = new CoreObservable.App<string | null>("good");
        const chart = UiCategory.UI.Charts.Monitor.ChartStatus({prop_status: statuses, prop_value: selected});
        try {
            const root = chart.getElement();
            await vi.waitFor(() => expect(root.querySelectorAll("[data-chart-status-cell]")).toHaveLength(statuses.length));
            const cells = Array.from(root.querySelectorAll<HTMLElement>("[data-chart-status-cell]"));
            expect(cells.map((cell) => cell.dataset.active)).toEqual(["true", "false"]);
            const borderParts = cells.map((cell) => cell.querySelector<HTMLElement>('[data-part-name="part-border"]')!);
            expect(borderParts[0].style.backgroundColor).toBe("rgb(25, 135, 84)");
            expect(borderParts[1].style.backgroundColor).toBe("transparent");
            expect(borderParts[1].style.borderColor).toBe("rgb(25, 135, 84)");
            expect(root.querySelector<HTMLElement>("b[data-chart-status-title]")?.textContent).toBe("Good");

            selected.set("excellent");
            expect(cells.map((cell) => cell.dataset.active)).toEqual(["true", "true"]);
            expect(root.querySelector<HTMLElement>("b[data-chart-status-title]")?.textContent).toBe("Excellent");

            selected.set("missing");
            expect(cells.map((cell) => cell.dataset.active)).toEqual(["false", "false"]);
            expect(root.querySelector<HTMLElement>("b[data-chart-status-title]")?.hidden).toBe(true);
        } finally {
            chart.dispose();
        }
    });

    it("shows the empty state when no statuses were supplied", () => {
        const chart = UiCategory.UI.Charts.Monitor.ChartStatus();
        try {
            expect(chart.getElement().textContent).toContain("No statuses to display");
        } finally {
            chart.dispose();
        }
    });
});
