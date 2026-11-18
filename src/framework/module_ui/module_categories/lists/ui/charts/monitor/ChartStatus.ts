import type {TObservableValue} from "@/core_observable";
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentChartStatus} from "../../../../../module_components/lists/componentChartStatus/ComponentChartStatus";
import {Definition as ComponentChartStatusDefinition} from "../../../../../module_components/lists/componentChartStatus/Definition";
import type {PropsConfigType as ComponentChartStatusPropsConfigType} from "../../../../../module_components/lists/componentChartStatus/Props";
import type {MethodsConfigType as ComponentChartStatusMethodsConfigType} from "../../../../../module_components/lists/componentChartStatus/Methods";
import {CreateCategoryComponent} from "../../../../basic/methods";

export const ChartStatus = CreateCategoryComponent<
    ComponentChartStatus,
    Omit<ComponentStructurePropsType, "prop_show"> & {prop_show: TObservableValue<boolean>} & ComponentChartStatusPropsConfigType,
    ComponentChartStatusMethodsConfigType<any>
>(ComponentChartStatusDefinition, ComponentChartStatus);
