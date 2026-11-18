import {CreateCategoryComponent} from "../../../../basic/methods";
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentInputSize} from "../../../../../module_components/lists/componentInputSize/ComponentInputSize";
import {Definition as ComponentInputSizeDefinition} from "../../../../../module_components/lists/componentInputSize/Definition";
import type {PropsType as ComponentInputSizePropsType} from "../../../../../module_components/lists/componentInputSize/Props";
import type {MethodsConfigType as ComponentInputSizeMethodsConfigType} from "../../../../../module_components/lists/componentInputSize/Methods";

export const InputSize = CreateCategoryComponent<
    ComponentInputSize,
    ComponentStructurePropsType & ComponentInputSizePropsType,
    ComponentInputSizeMethodsConfigType<any>
>(ComponentInputSizeDefinition, ComponentInputSize);
