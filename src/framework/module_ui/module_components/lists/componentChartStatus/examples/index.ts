import type {ComponentExample} from "@/core_components";
import * as CoreObservable from "@/core_observable";
import * as CoreReactive from "@/core_reactive";
import {Keys} from "../../../../module_categories/languages";
import {ComponentChartStatus} from "../ComponentChartStatus";

const k = Keys.category.components.charts.monitor.chartStatus;
const statuses = [
    {id: "good", title: "Good", color: "#198754", description: "Within the target range"},
    {id: "very-good", title: "Very good", color: "#0d6efd", description: "Better than the target"},
    {id: "excellent", title: "Excellent", color: "#6f42c1", description: "Well below the target"},
];

const goodProps = {prop_status: statuses, prop_value: "good"};
const veryGoodProps = {prop_status: statuses, prop_value: "very-good"};
const excellentProps = {prop_status: statuses, prop_value: "excellent"};
const emptyProps = {};

export const Examples = {
    GOOD: {id: "chart_status_good", name: k.goodExample, description: k.description, consumerProps: goodProps, render: () => new ComponentChartStatus(goodProps).getElement()},
    VERY_GOOD: {id: "chart_status_very_good", name: k.veryGoodExample, description: k.description, consumerProps: veryGoodProps, render: () => new ComponentChartStatus(veryGoodProps).getElement()},
    EXCELLENT: {id: "chart_status_excellent", name: k.excellentExample, description: k.description, consumerProps: excellentProps, render: () => new ComponentChartStatus(excellentProps).getElement()},
    EMPTY: {id: "chart_status_empty", name: k.emptyExample, description: k.description, consumerProps: emptyProps, render: () => new ComponentChartStatus(emptyProps).getElement()},
    REACTIVE: {
        id: "chart_status_reactive", name: k.reactiveExample, description: k.description,
        consumerProps: goodProps,
        render: () => {
            const selected = new CoreObservable.App<string | null>("good");
            const chart = new ComponentChartStatus({prop_status: statuses, prop_value: selected});
            const next = () => selected.set(selected.get() === "good" ? "very-good" : selected.get() === "very-good" ? "excellent" : "good");
            return CoreReactive.App.div({children: [chart.getElement(), CoreReactive.App.create("button", {attrs: {type: "button"}, className: ["btn", "btn-secondary", "mt-2"], children: ["Next status"], on: {click: next}})]}).getElement();
        },
    },
} satisfies Record<string, ComponentExample>;
