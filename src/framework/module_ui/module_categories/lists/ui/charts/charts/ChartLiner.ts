import type {TObservableValue} from "@/core_observable";
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentChartLiner} from "../../../../../module_components/lists/componentChartLiner/ComponentChartLiner";
import {Definition as ComponentChartLinerDefinition} from "../../../../../module_components/lists/componentChartLiner/Definition";
import type {PropsConfigType as ComponentChartLinerPropsConfigType} from "../../../../../module_components/lists/componentChartLiner/Props";
import type {MethodsConfigType as ComponentChartLinerMethodsConfigType} from "../../../../../module_components/lists/componentChartLiner/Methods";
import {CreateCategoryComponent} from "../../../../basic/methods";

export const ChartLiner = CreateCategoryComponent<
    ComponentChartLiner,
    Omit<ComponentStructurePropsType, "prop_show"> & {prop_show: TObservableValue<boolean>} & ComponentChartLinerPropsConfigType,
    ComponentChartLinerMethodsConfigType<any>
>(ComponentChartLinerDefinition, ComponentChartLiner);
