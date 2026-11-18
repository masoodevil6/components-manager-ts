import type {TCategoryComponentDefinition} from "@/ui_categories";
import {Keys} from "../../../../languages";
import {CreateCategoryComponent} from "../../../../basic/methods";
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentChartMetricGauge} from "../../../../../module_components/lists/componentChartMetricGauge/ComponentChartMetricGauge";
import {Definition as ComponentChartMetricGaugeDefinition} from "../../../../../module_components/lists/componentChartMetricGauge/Definition";
import type {PropsConfigType as ComponentChartMetricGaugePropsConfigType} from "../../../../../module_components/lists/componentChartMetricGauge/Props";
import type {MethodsConfigType as ComponentChartMetricGaugeMethodsConfigType} from "../../../../../module_components/lists/componentChartMetricGauge/Methods";
import {ChartStatus} from "./ChartStatus";

export const Gauge = CreateCategoryComponent<
    ComponentChartMetricGauge,
    ComponentStructurePropsType & ComponentChartMetricGaugePropsConfigType,
    ComponentChartMetricGaugeMethodsConfigType<any>
>(ComponentChartMetricGaugeDefinition, ComponentChartMetricGauge);

export const Definition: TCategoryComponentDefinition = {
    id: "monitor",
    name: Keys.category.components.charts.monitor.name,
    description: Keys.category.components.charts.monitor.description,
    components: [Gauge, ChartStatus],
};
