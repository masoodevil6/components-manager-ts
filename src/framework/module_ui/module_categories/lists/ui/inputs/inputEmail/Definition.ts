import {CreateCategoryComponent} from "../../../../basic/methods";
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentInputEmail} from "../../../../../module_components/lists/componentInputEmail/ComponentInputEmail";
import {Definition as ComponentInputEmailDefinition} from "../../../../../module_components/lists/componentInputEmail/Definition";
import type {PropsType as ComponentInputEmailPropsType} from "../../../../../module_components/lists/componentInputEmail/Props";
import type {MethodsConfigType as ComponentInputEmailMethodsConfigType} from "../../../../../module_components/lists/componentInputEmail/Methods";

export const InputEmail = CreateCategoryComponent<
    ComponentInputEmail,
    ComponentStructurePropsType & ComponentInputEmailPropsType,
    ComponentInputEmailMethodsConfigType<any>
>(ComponentInputEmailDefinition, ComponentInputEmail);
