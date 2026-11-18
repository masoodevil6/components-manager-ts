import {CreateCategoryComponent} from "../../../../basic/methods";
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentInputPassword} from "../../../../../module_components/lists/componentInputPassword/ComponentInputPassword";
import {Definition as ComponentInputPasswordDefinition} from "../../../../../module_components/lists/componentInputPassword/Definition";
import type {PropsType as ComponentInputPasswordPropsType} from "../../../../../module_components/lists/componentInputPassword/Props";
import type {MethodsConfigType as ComponentInputPasswordMethodsConfigType} from "../../../../../module_components/lists/componentInputPassword/Methods";

export const InputPassword = CreateCategoryComponent<ComponentInputPassword, ComponentStructurePropsType & ComponentInputPasswordPropsType, ComponentInputPasswordMethodsConfigType<any>>(ComponentInputPasswordDefinition, ComponentInputPassword);
