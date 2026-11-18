import {CreateCategoryComponent} from "../../../../basic/methods";
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentInput} from "../../../../../module_components/lists/componentInput/ComponentInput";
import {Definition as ComponentInputDefinition} from "../../../../../module_components/lists/componentInput/Definition";
import type {PropsType as ComponentInputPropsType} from "../../../../../module_components/lists/componentInput/Props";
import type {MethodsConfigType as ComponentInputMethodsConfigType} from "../../../../../module_components/lists/componentInput/Methods";

export const Input = CreateCategoryComponent<
    ComponentInput,
    ComponentStructurePropsType & ComponentInputPropsType,
    ComponentInputMethodsConfigType<any>
>(ComponentInputDefinition, ComponentInput);
