import {CreateCategoryComponent} from "../../../../basic/methods";
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentInputJson} from "../../../../../module_components/lists/componentInputJson/ComponentInputJson";
import {Definition as ComponentInputJsonDefinition} from "../../../../../module_components/lists/componentInputJson/Definition";
import type {PropsType as ComponentInputJsonPropsType} from "../../../../../module_components/lists/componentInputJson/Props";
import type {MethodsConfigType as ComponentInputJsonMethodsConfigType} from "../../../../../module_components/lists/componentInputJson/Methods";

export const InputJson = CreateCategoryComponent<
    ComponentInputJson,
    ComponentStructurePropsType & ComponentInputJsonPropsType,
    ComponentInputJsonMethodsConfigType<any>
>(ComponentInputJsonDefinition, ComponentInputJson);
