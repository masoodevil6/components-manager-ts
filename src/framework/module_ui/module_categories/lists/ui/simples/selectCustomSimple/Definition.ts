import {CreateCategoryComponent} from "../../../../basic/methods";
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentSelectCustomSimple} from "../../../../../module_components/lists/componentSelectCustomSimple/ComponentSelectCustomSimple";
import {Definition as ComponentSelectCustomSimpleDefinition} from "../../../../../module_components/lists/componentSelectCustomSimple/Definition";
import type {PropsType as ComponentSelectCustomSimplePropsType} from "../../../../../module_components/lists/componentSelectCustomSimple/Props";
import type {MethodsConfigType as ComponentSelectCustomSimpleMethodsConfigType} from "../../../../../module_components/lists/componentSelectCustomSimple/Methods";

export const SelectCustomSimple = CreateCategoryComponent<
    ComponentSelectCustomSimple,
    ComponentStructurePropsType & ComponentSelectCustomSimplePropsType,
    ComponentSelectCustomSimpleMethodsConfigType<any>
>(ComponentSelectCustomSimpleDefinition, ComponentSelectCustomSimple);
