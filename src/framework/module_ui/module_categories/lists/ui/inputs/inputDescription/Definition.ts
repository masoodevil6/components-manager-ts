import {CreateCategoryComponent} from "../../../../basic/methods";
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentInputDescription} from "../../../../../module_components/lists/componentInputDescription/ComponentInputDescription";
import {Definition as ComponentInputDescriptionDefinition} from "../../../../../module_components/lists/componentInputDescription/Definition";
import type {PropsType as ComponentInputDescriptionPropsType} from "../../../../../module_components/lists/componentInputDescription/Props";
import type {MethodsConfigType as ComponentInputDescriptionMethodsConfigType} from "../../../../../module_components/lists/componentInputDescription/Methods";

export const InputDescription = CreateCategoryComponent<
    ComponentInputDescription,
    ComponentStructurePropsType & ComponentInputDescriptionPropsType,
    ComponentInputDescriptionMethodsConfigType<any>
>(ComponentInputDescriptionDefinition, ComponentInputDescription);
