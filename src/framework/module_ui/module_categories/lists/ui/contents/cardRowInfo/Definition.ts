import {CreateCategoryComponent} from "../../../../basic/methods";
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentCardRowInfo} from "../../../../../module_components/lists/componentCardRowInfo/ComponentCardRowInfo";
import {Definition as ComponentCardRowInfoDefinition} from "../../../../../module_components/lists/componentCardRowInfo/Definition";
import type {PropsType as ComponentCardRowInfoPropsType} from "../../../../../module_components/lists/componentCardRowInfo/Props";
import type {MethodsConfigType as ComponentCardRowInfoMethodsConfigType} from "../../../../../module_components/lists/componentCardRowInfo/Methods";

export const CardRowInfo = CreateCategoryComponent<
    ComponentCardRowInfo,
    ComponentStructurePropsType & ComponentCardRowInfoPropsType,
    ComponentCardRowInfoMethodsConfigType<ComponentCardRowInfo>
>(ComponentCardRowInfoDefinition, ComponentCardRowInfo);
