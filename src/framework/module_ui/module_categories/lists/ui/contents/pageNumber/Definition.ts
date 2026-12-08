import {CreateCategoryComponent} from "../../../../basic/methods";
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentPageNumber} from "../../../../../module_components/lists/componentPageNumber/ComponentPageNumber";
import {Definition as ComponentPageNumberDefinition} from "../../../../../module_components/lists/componentPageNumber/Definition";
import type {PropsType as ComponentPageNumberPropsType} from "../../../../../module_components/lists/componentPageNumber/Props";
import type {MethodsConfigType as ComponentPageNumberMethodsConfigType} from "../../../../../module_components/lists/componentPageNumber/Methods";

export const PageNumber = CreateCategoryComponent<
    ComponentPageNumber,
    ComponentStructurePropsType & ComponentPageNumberPropsType,
    ComponentPageNumberMethodsConfigType<ComponentPageNumber>
>(ComponentPageNumberDefinition, ComponentPageNumber);
