import {CreateCategoryComponent} from "../../../../basic/methods";
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentInputSelectOption} from "../../../../../module_components/lists/componentInputSelectOption/ComponentInputSelectOption";
import {Definition as ComponentInputSelectOptionDefinition} from "../../../../../module_components/lists/componentInputSelectOption/Definition";
import type {PropsType as ComponentInputSelectOptionPropsType} from "../../../../../module_components/lists/componentInputSelectOption/Props";
import type {MethodsConfigType as ComponentInputSelectOptionMethodsConfigType} from "../../../../../module_components/lists/componentInputSelectOption/Methods";

export const InputSelectOption = CreateCategoryComponent<
    ComponentInputSelectOption,
    ComponentStructurePropsType & ComponentInputSelectOptionPropsType,
    ComponentInputSelectOptionMethodsConfigType<any>
>(ComponentInputSelectOptionDefinition, ComponentInputSelectOption);
