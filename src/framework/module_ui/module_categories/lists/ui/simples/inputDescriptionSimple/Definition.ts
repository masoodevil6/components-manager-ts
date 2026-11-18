import {CreateCategoryComponent} from "../../../../basic/methods";
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentInputDescriptionSimple} from "../../../../../module_components/lists/componentInputDescriptionSimple/ComponentInputDescriptionSimple";
import {Definition as ComponentInputDescriptionSimpleDefinition} from "../../../../../module_components/lists/componentInputDescriptionSimple/Definition";
import type {PropsType as ComponentInputDescriptionSimplePropsType} from "../../../../../module_components/lists/componentInputDescriptionSimple/Props";
import type {MethodsConfigType as ComponentInputDescriptionSimpleMethodsConfigType} from "../../../../../module_components/lists/componentInputDescriptionSimple/Methods";

export const InputDescriptionSimple = CreateCategoryComponent<
    ComponentInputDescriptionSimple,
    ComponentStructurePropsType & ComponentInputDescriptionSimplePropsType,
    ComponentInputDescriptionSimpleMethodsConfigType<any>
>(ComponentInputDescriptionSimpleDefinition, ComponentInputDescriptionSimple);
