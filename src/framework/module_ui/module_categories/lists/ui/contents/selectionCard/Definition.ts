import {CreateCategoryComponent} from "../../../../basic/methods";
import type {PropsType as StructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentSelectionCard} from "../../../../../module_components/lists/componentSelectionCard/ComponentSelectionCard";
import {Definition} from "../../../../../module_components/lists/componentSelectionCard/Definition";
import type {PropsType} from "../../../../../module_components/lists/componentSelectionCard/Props";
import type {MethodsConfigType} from "../../../../../module_components/lists/componentSelectionCard/Methods";

export const SelectionCard = CreateCategoryComponent<ComponentSelectionCard, StructurePropsType & PropsType, MethodsConfigType<ComponentSelectionCard>>(Definition, ComponentSelectionCard);
