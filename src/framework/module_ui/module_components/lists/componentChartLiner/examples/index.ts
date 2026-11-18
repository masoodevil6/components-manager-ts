import type {ComponentExample} from "@/core_components";
import {Keys} from "../../../../module_categories/languages";
import {ComponentChartLiner} from "../ComponentChartLiner";
import {ChartLinerAnimation, ChartLinerDirection, type ChartLinerSeries} from "../Props";

const k = Keys.category.components.charts.chartLiner;
const axis = [{id: "setup", value: "Setup"}, {id: "measure", value: "Measure"}, {id: "render", value: "Render"}, {id: "dispose", value: "Dispose"}];
const series: ChartLinerSeries[] = [
    {id: "current", title: "Current", color: "#0d6efd", description: "Current run", value: [{x: "setup", y: "low"}, {x: "measure", y: "medium"}, {x: "render", y: "high"}, {x: "dispose", y: "low"}]},
    {id: "baseline", title: "Baseline", color: "#198754", description: "Reference run", value: [{x: "setup", y: "medium"}, {x: "measure", y: "high"}, {x: "render", y: "high"}, {x: "dispose", y: "medium"}]},
];

const defaultProps = {prop_axis: axis, prop_x_title: "Scenario", prop_y_title: "Relative result", prop_value: series};
const horizontalProps = {...defaultProps, prop_direction: ChartLinerDirection.HORIZONTAL};
const animationProps = {...defaultProps, prop_animation: ChartLinerAnimation.DRAW};
const filterProps = {...defaultProps, prop_animation: ChartLinerAnimation.FADE, prop_tabsShow: true};

export const Examples = {
    DEFAULT: {id: "chart_liner_default", name: k.defaultExample, description: k.description, consumerProps: defaultProps, render: () => new ComponentChartLiner(defaultProps).getElement()},
    HORIZONTAL: {id: "chart_liner_horizontal", name: k.horizontalExample, description: k.description, consumerProps: horizontalProps, render: () => new ComponentChartLiner(horizontalProps).getElement()},
    ANIMATION: {id: "chart_liner_animation", name: k.animationExample, description: k.description, consumerProps: animationProps, render: () => new ComponentChartLiner(animationProps).getElement()},
    FILTER_REACTIVE: {
        id: "chart_liner_filter_reactive", name: k.filterExample, description: k.description,
        consumerProps: filterProps,
        render: () => new ComponentChartLiner(filterProps).getElement(),
    },
} satisfies Record<string, ComponentExample>;
