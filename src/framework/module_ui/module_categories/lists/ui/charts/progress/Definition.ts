import type {TCategoryComponentDefinition} from "@/ui_categories";
import type {TObservableValue} from "@/core_observable";
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentProgressLinear} from "../../../../../module_components/lists/componentProgressLinear/ComponentProgressLinear";
import {Definition as ComponentProgressLinearDefinition} from "../../../../../module_components/lists/componentProgressLinear/Definition";
import type {PropsConfigType as ComponentProgressLinearPropsConfigType} from "../../../../../module_components/lists/componentProgressLinear/Props";
import type {MethodsConfigType as ComponentProgressLinearMethodsConfigType} from "../../../../../module_components/lists/componentProgressLinear/Methods";
import {CreateCategoryComponent} from "../../../../basic/methods";
import {Keys} from "../../../../languages";

export const ProgressLinear = CreateCategoryComponent<
    ComponentProgressLinear,
    Omit<ComponentStructurePropsType, "prop_show"> & {prop_show: TObservableValue<boolean>} & ComponentProgressLinearPropsConfigType,
    ComponentProgressLinearMethodsConfigType<any>
>(ComponentProgressLinearDefinition, ComponentProgressLinear);

export const Definition: TCategoryComponentDefinition = {
    id: "progress",
    name: Keys.category.components.charts.progress.name,
    description: Keys.category.components.charts.progress.description,
    components: [ProgressLinear],
};
