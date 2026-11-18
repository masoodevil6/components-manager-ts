import {CreateCategoryComponent} from "../../../../basic/methods";
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentInputSimple} from "../../../../../module_components/lists/componentInputSimple/ComponentInputSimple";
import {Definition as ComponentInputSimpleDefinition} from "../../../../../module_components/lists/componentInputSimple/Definition";
import type {PropsType as ComponentInputSimplePropsType} from "../../../../../module_components/lists/componentInputSimple/Props";
import type {MethodsConfigType as ComponentInputSimpleMethodsConfigType} from "../../../../../module_components/lists/componentInputSimple/Methods";

export const InputSimple = CreateCategoryComponent<
    ComponentInputSimple,
    ComponentStructurePropsType & ComponentInputSimplePropsType,
    ComponentInputSimpleMethodsConfigType<any>
>(ComponentInputSimpleDefinition, ComponentInputSimple);
