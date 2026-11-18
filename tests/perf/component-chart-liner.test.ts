// @vitest-environment jsdom
import {describe, expect, it, vi} from "vitest";
import * as CoreObservable from "@/core_observable";
import * as UiCategory from "@/ui_categories";
import {buildChartLinerModel} from "../../src/framework/module_ui/module_components/lists/componentChartLiner/Model";
import {ChartLinerAnimation, ChartLinerDirection, type ChartLinerSeries} from "../../src/framework/module_ui/module_components/lists/componentChartLiner/Props";

const axis = [{id: "first", value: "First"}, {id: "second", value: "Second"}, {id: "third", value: "Third"}];
const series: ChartLinerSeries[] = [
    {id: "baseline", title: "Baseline", color: "#198754", description: "Reference", value: [{x: "third", y: "high"}, {x: "first", y: "low"}, {x: "second", y: "medium"}]},
    {id: "current", title: "Current", color: "#0d6efd", description: "Current run", value: [{x: "first", y: "medium"}, {x: "second", y: "high"}]},
];

describe("line chart model", () => {
    it("uses prop_axis order and derives the other categorical axis from results", () => {
        const model = buildChartLinerModel(axis, series, ChartLinerDirection.VERTICAL);
        expect(model.primaryAxis.map((item) => item.id)).toEqual(["first", "second", "third"]);
        expect(model.secondaryAxis.map((item) => item.id)).toEqual(["high", "low", "medium"]);
        expect(model.series[0].points.map((point) => [point.xId, point.yId])).toEqual([["first", "low"], ["second", "medium"], ["third", "high"]]);
        expect(model.series[0].points.map((point) => point.x)).toEqual([0, 1, 2]);
    });

    it("uses the configured axis on Y in horizontal direction and keeps x/y identities", () => {
        const horizontalSeries: ChartLinerSeries[] = [{id: "horizontal", title: "Horizontal", color: "#0d6efd", description: "Horizontal run", value: [{x: "low", y: "third"}, {x: "medium", y: "first"}, {x: "high", y: "second"}]}];
        const model = buildChartLinerModel(axis, horizontalSeries, ChartLinerDirection.HORIZONTAL);
        expect(model.primaryIsX).toBe(false);
        expect(model.series[0].points.map((point) => [point.xId, point.yId])).toEqual([["medium", "first"], ["high", "second"], ["low", "third"]]);
        expect(model.series[0].points.map((point) => point.y)).toEqual([0, 1, 2]);
    });
});

describe("line chart component", () => {
    it("renders axes, legends, points, and updates when filter data changes", () => {
        const value = new CoreObservable.App<ChartLinerSeries[]>(series);
        const chart = UiCategory.UI.Charts.Charts.ChartLiner({prop_axis: axis, prop_x_title: "Scenario", prop_y_title: "Result", prop_value: value});
        try {
            const root = chart.getElement();
            expect(root.querySelector("svg[role='img']")?.getAttribute("aria-label")).toContain("Scenario");
            expect(root.querySelector("[data-chart-liner-filters]")).toBeNull();
            expect(root.querySelectorAll("text[data-axis='x']")).toHaveLength(3);
            expect(root.querySelectorAll("path[data-series-id]")).toHaveLength(2);
            expect(root.querySelectorAll("circle[data-series-id]")).toHaveLength(5);
            expect(root.querySelector("[data-chart-liner-legend]")?.textContent).toContain("Baseline");

            value.set([series[1]]);
            expect(root.querySelectorAll("path[data-series-id]")).toHaveLength(1);
            expect(root.querySelectorAll("circle[data-series-id]")).toHaveLength(2);
            expect(root.querySelectorAll("[data-chart-liner-legend] [data-series-id]")).toHaveLength(1);
        } finally {
            chart.dispose();
        }
    });

    it("derives and labels the opposite axis and supplies its missing title", () => {
        const vertical = UiCategory.UI.Charts.Charts.ChartLiner({prop_axis: axis, prop_value: series});
        const horizontalSeries = series.map((item) => ({...item, value: item.value.map((point) => ({x: point.y, y: point.x}))}));
        const horizontal = UiCategory.UI.Charts.Charts.ChartLiner({prop_axis: axis, prop_direction: ChartLinerDirection.HORIZONTAL, prop_value: horizontalSeries});
        try {
            const verticalSvg = vertical.getElement().querySelector("svg")!;
            const horizontalSvg = horizontal.getElement().querySelector("svg")!;
            expect(Array.from(verticalSvg.querySelectorAll("text[data-axis='y']")).map((item) => item.textContent)).toEqual(["high", "low", "medium"]);
            expect(verticalSvg.querySelector("text[data-axis-title='y']")?.textContent).toBe("Derived result");
            expect(horizontalSvg.querySelector("text[data-axis='x']")?.textContent).toBe("high");
            expect(horizontalSvg.querySelector("text[data-axis-title='x']")?.textContent).toBe("Derived result");
        } finally {
            vertical.dispose();
            horizontal.dispose();
        }
    });

    it("replays configured animation only when plotted data changes", () => {
        const original = Object.getOwnPropertyDescriptor(SVGElement.prototype, "animate");
        const cancel = vi.fn();
        const animate = vi.fn(() => ({cancel}) as unknown as Animation);
        Object.defineProperty(SVGElement.prototype, "animate", {configurable: true, value: animate});
        const value = new CoreObservable.App<ChartLinerSeries[]>(series);
        const chart = UiCategory.UI.Charts.Charts.ChartLiner({prop_axis: axis, prop_animation: ChartLinerAnimation.FADE, prop_value: value});
        try {
            expect(animate).toHaveBeenCalledTimes(1);
            value.set([{...series[0], title: "Renamed only"}, series[1]]);
            expect(animate).toHaveBeenCalledTimes(1);
            value.set([series[1]]);
            expect(animate).toHaveBeenCalledTimes(2);
            expect(cancel).toHaveBeenCalled();
        } finally {
            chart.dispose();
            if (original) Object.defineProperty(SVGElement.prototype, "animate", original);
            else delete (SVGElement.prototype as any).animate;
        }
    });

    it("derives ComponentTabs filters from the plotted series and animates filtering", async () => {
        const original = Object.getOwnPropertyDescriptor(SVGElement.prototype, "animate");
        const animate = vi.fn(() => ({cancel: vi.fn()}) as unknown as Animation);
        Object.defineProperty(SVGElement.prototype, "animate", {configurable: true, value: animate});
        const value = new CoreObservable.App<ChartLinerSeries[]>(series);
        const chart = UiCategory.UI.Charts.Charts.ChartLiner({prop_axis: axis, prop_animation: ChartLinerAnimation.FADE, prop_tabsShow: true, prop_value: value});
        try {
            const root = chart.getElement();
            await vi.waitFor(() => expect(root.querySelector("[data-chart-liner-filters]")).not.toBeNull());
            const filters = root.querySelector("[data-chart-liner-filters]");
            const svg = root.querySelector("svg[data-chart-liner]");
            expect(filters).not.toBeNull();
            expect(Array.from(filters!.querySelectorAll("b")).map((item) => item.textContent?.trim())).toEqual(["All", "Baseline", "Current"]);
            expect(svg?.querySelectorAll("path[data-series-id]")).toHaveLength(2);
            expect(animate).toHaveBeenCalledTimes(1);

            const currentTab = Array.from(filters!.querySelectorAll("b")).find((item) => item.textContent?.trim() === "Current");
            expect(currentTab).toBeDefined();
            currentTab!.click();

            expect(svg?.querySelectorAll("path[data-series-id]")).toHaveLength(1);
            expect(svg?.querySelector("path[data-series-id]")?.getAttribute("data-series-id")).toBe("current");
            expect(svg?.querySelectorAll("circle[data-series-id]")).toHaveLength(2);
            expect(animate).toHaveBeenCalledTimes(2);

            const allTab = Array.from(filters!.querySelectorAll("b")).find((item) => item.textContent?.trim() === "All");
            allTab!.click();
            expect(svg?.querySelectorAll("path[data-series-id]")).toHaveLength(2);
            expect(animate).toHaveBeenCalledTimes(3);

            value.set([...series, {id: "release", title: "Release", color: "#6f42c1", description: "Release run", value: [{x: "first", y: "high"}]}]);
            await vi.waitFor(() => expect(Array.from(filters!.querySelectorAll("b")).map((item) => item.textContent?.trim())).toContain("Release"));
        } finally {
            chart.dispose();
            if (original) Object.defineProperty(SVGElement.prototype, "animate", original);
            else delete (SVGElement.prototype as any).animate;
        }
    });

    it("uses a translated empty state when the required primary axis is missing", () => {
        const chart = UiCategory.UI.Charts.Charts.ChartLiner({prop_value: series});
        try {
            expect(chart.getElement().textContent).toContain("Set the primary axis categories");
            expect(chart.getElement().querySelectorAll("path[data-series-id]")).toHaveLength(0);
        } finally {
            chart.dispose();
        }
    });
});
