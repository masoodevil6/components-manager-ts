import {CreateCategoryComponent} from "../../../../basic/methods";
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentPageData} from "../../../../../module_components/lists/componentPageData/ComponentPageData";
import {Definition as ComponentPageDataDefinition} from "../../../../../module_components/lists/componentPageData/Definition";
import type {PropsType as ComponentPageDataPropsType} from "../../../../../module_components/lists/componentPageData/Props";
import type {MethodsConfigType as ComponentPageDataMethodsConfigType} from "../../../../../module_components/lists/componentPageData/Methods";

export const PageData = CreateCategoryComponent<
    ComponentPageData,
    ComponentStructurePropsType & ComponentPageDataPropsType,
    ComponentPageDataMethodsConfigType<ComponentPageData>
>(ComponentPageDataDefinition, ComponentPageData);
